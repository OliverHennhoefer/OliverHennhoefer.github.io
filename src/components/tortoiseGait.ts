export const strideFrames = 192;
const glanceFrames = 64;
const planted = [64, 160]; // All four feet are down at these two poses.
const ramp = .25; // Spend a quarter of a stride building or shedding momentum.

// Integrate a smoothstep velocity at either end of a walk. This lets the feet
// slow to a complete stop exactly on a planted pose, at any refresh rate.
function distanceAt(time: number, strides: number) {
  const duration = strides + ramp;
  const edge = Math.min(time, duration - time);
  const t = edge / ramp;
  const distance = t < 1 ? edge * t * t * (1 - t / 2) : edge - ramp / 2;
  return time < duration / 2 ? distance : strides - distance;
}

// Choose whole half-strides so each rest still begins with four feet down.
function halfStridesToNextRest() {
  const roll = Math.random();
  if (roll < .15) return 2; // Sometimes stop again after a single stride.
  if (roll < .90) return 5 + Math.floor(Math.random() * 6);
  return 15 + Math.floor(Math.random() * 8); // Occasionally walk much farther.
}

export function createGait() {
  let foot = Math.random() < .5 ? 0 : 1;
  // Walk fully into view before the first rest.
  let start = 0, strides = 5 + Math.floor(Math.random() * 2) + planted[foot] / strideFrames;
  let time = 0, travelled = 0, strideMs = 3300;
  let rest = 0, remaining = 0;

  return (elapsed: number, pace: number) => {
    if (remaining > 0) {
      remaining = Math.max(0, remaining - elapsed);
      const frame = planted[foot];
      const glance = foot * glanceFrames + Math.round((1 - remaining / rest) * (glanceFrames - 1));
      if (!remaining) {
        const halfStrides = halfStridesToNextRest();
        start = frame / strideFrames;
        foot = (foot + halfStrides) % 2;
        strides = halfStrides / 2;
        strideMs = 3120 + Math.random() * 420;
        time = travelled = 0;
      }
      return { advance: 0, frame, glance };
    }

    // One forefoot takes a little more weight. Let both the animation and
    // the distance on the page follow the same, slightly uneven rhythm.
    const beat = 2 * Math.PI * (start + travelled - .37);
    const rhythm = 1 - .075 * Math.cos(2 * beat) - .025 * Math.cos(beat);
    time = Math.min(strides + ramp, time + elapsed * pace * rhythm / strideMs);
    const next = distanceAt(time, strides);
    const advance = next - travelled;
    travelled = next;
    if (time >= strides + ramp) {
      rest = remaining = 1300 + Math.random() * 1350;
      return { advance, frame: planted[foot], glance: -1 };
    }
    return { advance, frame: ((start + travelled) % 1) * strideFrames, glance: -1 };
  };
}

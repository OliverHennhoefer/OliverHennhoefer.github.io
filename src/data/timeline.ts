import { stations } from "./career";

// Funded research projects, each with its topic. A project starts showing once the site is built after its start.
const researchRole = stations.flatMap((station) => station.roles).find((role) => role.lane === "Research" && !role.end)!;

export const timelineProjects = [
  {
    title: "BiFlex-Industrie",
    topic: "Predictive Maintenance",
    start: researchRole.start,
    period: "Sep 2023 – Dec 2026",
    url: "https://www.biflexindustrie.de/" as string | undefined,
    startDate: "2023-09",
    endDate: "2026-12" as string | undefined,
  },
  {
    title: "SimpleAgriData",
    topic: "Livestock Monitoring",
    start: 2027,
    period: "since Jan 2027",
    url: undefined,
    startDate: "2027-01",
    endDate: undefined,
  },
].filter((project) => project.start <= new Date().getUTCFullYear() + new Date().getUTCMonth() / 12 + 0.08);

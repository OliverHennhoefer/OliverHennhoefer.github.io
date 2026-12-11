// Prints the built /cv/ page to dist/cv/oliver-hennhoefer-cv.pdf, the file its Download button links to.
// Run after `astro build`. It uses a Chrome that is already installed (GitHub's runners have one):
// CHROME_PATH if set, otherwise Chrome, otherwise Edge.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright-core';

const root = resolve('dist');
const output = join(root, 'cv', 'oliver-hennhoefer-cv.pdf');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

// A static server for dist, so the page loads its fonts and styles from the same absolute paths as online.
const server = createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = resolve(root, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`);
  try {
    if (file !== root && !file.startsWith(`${root}/`) && !file.startsWith(`${root}\\`)) throw new Error('outside dist');
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));

async function launch() {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH });
  const failures = [];
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel }); } catch (error) { failures.push(`${channel}: ${String(error.message).split('\n')[0]}`); }
  }
  throw new Error(`No browser to print the CV with. Install Chrome or set CHROME_PATH.\n${failures.join('\n')}`);
}

const browser = await launch();
try {
  const page = await browser.newPage();
  const reply = await page.goto(`http://127.0.0.1:${server.address().port}/cv/`, { waitUntil: 'networkidle' });
  if (!reply?.ok()) throw new Error('dist/cv/index.html is missing: run `astro build` first');
  await page.evaluate(() => document.fonts.ready);
  // Page size, margins and the footer line all come from the page's own print styles (src/styles/cv.css).
  const pdf = await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  console.log(`CV printed to ${output} (${pages} pages, ${Math.round(pdf.length / 1024)} KB)`);
} finally {
  await browser.close();
  server.close();
}

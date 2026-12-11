import { execSync } from "node:child_process";

/**
 * When the site's content last changed: the date of the last commit, not the build. Search engines trust a
 * sitemap lastmod and a page's dateModified only while they match real changes. Falls back to the build time
 * outside a git checkout.
 */
export const lastModified = (() => {
  try {
    return new Date(execSync("git log -1 --format=%cI", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()).toISOString();
  } catch {
    return new Date().toISOString();
  }
})();

import type { APIRoute } from "astro";
import { projects } from "../data/projects";
import { publications } from "../data/publications";
import { timelineProjects } from "../data/timeline";
import { lastModified } from "../lastmod";
import { site } from "../site";

// A plain-text profile for AI assistants and answer engines (https://llmstxt.org).
// Generated from the same data as the pages, so it never drifts from the site.
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.author}`,
    "",
    `> ${site.author} (also written ${site.alternateNames[0]}) is a PhD candidate and research associate at ${site.affiliation} (${site.affiliationShort}) in ${site.location}. Research focus: unsupervised learning and uncertainty quantification, in particular conformal anomaly detection with statistical error control.`,
    "",
    `- PhD working title: "${site.thesis}"`,
    `- Research group: ${site.researchGroup}, ${site.affiliation}`,
    ...timelineProjects.map((project) => `- Funded research project: ${project.url ? `[${project.title}](${project.url})` : project.title} (${project.topic}, ${project.period})`),
    `- Teaching: lecturer 2023–2026 for Unsupervised Learning and Data Science (M.Sc.) and Software Engineering and Environmental Monitoring (B.Sc.); earlier student research assistant teaching statistics with R (2018–2021)`,
    `- Research topics: ${site.knowsAbout.join(", ")}`,
    `- Previously: machine learning software engineer at INIT Group (passenger demand prediction for public transport)`,
    `- Education: M.Sc. Geomatics and B.Sc. Spatial Information Management, ${site.affiliation}`,
    `- Contact: ${site.email}`,
    "",
    "## Pages",
    "",
    `- [Home](${site.url}/): a folded index of research, software, career and skills`,
    `- [Research](${site.url}/#research): PhD thesis, funded projects and papers`,
    `- [Software](${site.url}/#software): research software and web apps`,
    `- [Career](${site.url}/#career): every role and degree, newest first`,
    `- [Skills](${site.url}/#skills): methods and tools`,
    `- [CV](${site.url}/cv/): experience, teaching, education, talks, software and publications`,
    "",
    "## Profiles",
    "",
    `- [Google Scholar](${site.socials.scholar})`,
    `- [alphaXiv](${site.socials.alphaxiv})`,
    `- [GitHub](${site.socials.github})`,
    `- [LinkedIn](${site.socials.linkedin})`,
    `- [X](${site.socials.x})`,
    ...site.identities.map((href) => `- [${new URL(href).hostname}](${href})`),
    "",
    "## Software",
    "",
    ...projects.map((project) => {
      const home = project.kind === "web app" ? project.links.find(({ label }) => label === "Website")?.href : undefined;
      return `- [${project.name}](${home ?? project.links[0].href}): ${project.kind === "web app" ? "Web app" : "Research software"}. ${project.description} Role: ${project.role}.`;
    }),
    "",
    "## Publications",
    "",
    ...publications.map((publication) =>
      `- [${publication.title}](${publication.url}): ${publication.authors}. ${publication.venue}, ${publication.year}.`),
    "",
    `Last updated: ${lastModified.slice(0, 10)}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};

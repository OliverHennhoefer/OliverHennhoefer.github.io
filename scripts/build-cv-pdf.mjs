// Compiles cv/cv.typ into dist/cv/oliver-hennhoefer-cv.pdf (and -photo.pdf) using data from src/data/*,
// so the PDF CV never drifts from the website. Run after `astro build` (or standalone).
import { execFileSync } from 'node:child_process';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { organisations, stations } from '../src/data/career.ts';
import { projects } from '../src/data/projects.ts';
import { publications } from '../src/data/publications.ts';
import { skills } from '../src/data/skills.ts';
import { theses } from '../src/data/theses.ts';
import { lastModified } from '../src/lastmod.ts';
import { site } from '../src/site.ts';

const root = resolve('.');
const outDir = resolve('dist', 'cv');
const output = join(outDir, 'oliver-hennhoefer-cv.pdf');
const photoOutput = join(outDir, 'oliver-hennhoefer-cv-photo.pdf');
const dataPath = resolve('cv', '.cv-data.json');

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const linkLabel = (url) => {
  const host = new URL(url).hostname;
  if (host.includes('arxiv')) return 'arXiv';
  if (host.includes('aclanthology')) return 'ACL';
  if (host.includes('mlr.press')) return 'PMLR';
  return 'DOI';
};

// Print-tight wording overrides to eliminate 1–2 word widow lines without changing site copy or facts.
const cvRoleOverrides = {
  'Research Associate': {
    lines: [
      'Research on conformal inference, uncertainty quantification, and statistical error control for streaming anomaly detection.',
      'Lead developer of aberration.app within the funded BiFlex-Industrie project: technical direction, core implementation, and student supervision for an agent-first real-time anomaly detection platform.',
      'Author and maintainer of the open-source Python packages nonconform and aberrant (published on PyPI).',
    ],
  },
  'Software Engineer (Machine Learning)': {
    lines: [
      'Built a cloud-based, real-time public transport application and owned its end-to-end passenger demand ML pipeline.',
    ],
  },
  Lecturer: {
    place: 'Faculty of Computer Science & Business Information Systems, HKA',
    courses: [
      {
        title: 'Unsupervised Learning (M.Sc.)',
        content: 'Clustering, dimensionality reduction, density estimation, and anomaly detection.',
      },
      {
        title: 'Data Science (M.Sc.)',
        content: 'Exploratory analysis, statistical modeling, feature engineering, ML pipelines, and evaluation.',
      },
      {
        title: 'Software Engineering (B.Sc.)',
        content: 'Software architecture, version control, automated testing, CI/CD, and agile team workflows.',
      },
      {
        title: 'Environmental Monitoring (B.Sc.)',
        content: 'Sensor data processing, spatial and time-series analysis, quality control, and reporting.',
      },
    ],
  },
  'Student Research Assistant: Statistics with R': {
    title: 'Student Research Assistant: Statistics with R',
    lines: [],
  },
};

const cvSoftwareDetails = {
  'aberration.app': {
    stack: 'Lead Developer · Python, TypeScript, FastAPI, React, TimescaleDB',
    bullets: [
      'Agent-first anomaly detection platform for streaming telemetry (MQTT, HTTP, OTLP), built within BiFlex-Industrie.',
      'Integrates sensor ingestion, streaming detection pipelines, foundation-model forecasting, and evidence inspection UI.',
      'Ships as a Docker Compose multi-container appliance with automated daily backups, CI/CD, and published GHCR images.',
    ],
  },
  nonconform: {
    stack: 'Author · Python, PyPI',
    bullets: [
      'Conformal anomaly detection library wrapping scikit-learn, PyOD, and custom detectors with target FDR/FPR control.',
      'Implements score calibration, sequential change-point monitoring, reproducible benchmarks, and full API documentation.',
      'Accompanying peer-reviewed paper published at COPA 2026 (PMLR 329), with automated test coverage for Python 3.11+.',
    ],
  },
  aberrant: {
    stack: 'Author · Python, PyPI',
    bullets: [
      'Online, label-free anomaly detection library where models score and adapt one event at a time without a fit step.',
      'Composes streaming detectors, incremental transformers, adaptive thresholds, drift detectors, and prequential evaluation.',
      'Lightweight core depending solely on NumPy, backed by automated testing, benchmarks, and modular documentation.',
    ],
  },
  'mietkartei.de': {
    stack: 'Author · Python, TypeScript, Svelte, Docker, Cloudflare Workers',
    bullets: [
      'Open-source property management platform (AGPL-3.0) for tenant ledgers, bank matching, utility billing, and tax exports.',
      'Includes a native MCP server enabling direct natural-language bookkeeping and reporting through Claude and ChatGPT.',
      'Deployed both as a Cloudflare Workers service and a self-hosted Docker image with automated migration-safety checks.',
    ],
  },
};

const cvSkillOverrides = {
  'AI Engineering': ['Agent Evaluation', 'LoRA Fine-Tuning', 'Time-Series Foundation Models', 'MCP', 'PyTorch', 'Hugging\u00a0Face'],
  'Data Engineering': ['ML Pipelines', 'Stream Processing', 'Event-Driven Systems', 'Time-Series DBs', 'PostgreSQL', 'FastAPI', 'MQTT'],
};

const roles = stations
  .flatMap((station) =>
    station.roles.map((role) => {
      const override = cvRoleOverrides[role.title];
      return {
        title: override?.title ?? role.cvTitle ?? role.title,
        lane: role.lane,
        start: role.start,
        dates: role.dates,
        place: override?.place ?? [role.note, organisations[station.org]].filter(Boolean).join(', '),
        lines: override?.lines ?? role.cv ?? role.points ?? [],
        courses: override?.courses ?? [],
      };
    }),
  )
  .sort((a, b) => b.start - a.start);

const byLane = (...lanes) => roles.filter((role) => lanes.includes(role.lane));

const education = byLane('Education').map((role) => {
  const thesis = theses.find((item) => item.degree === role.title);
  return {
    title: role.title,
    place: role.place,
    dates: role.dates.replace(/\b[A-Z][a-z]{2}\s+/g, ''),
    thesis: thesis
      ? { label: 'Thesis', title: thesis.title }
      : { label: 'Working title', title: site.thesis },
  };
});

const updated = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
  new Date(lastModified),
);

const cvData = {
  author: site.author,
  headline: 'Machine Learning Researcher & Engineer',
  location: site.location,
  updated,
  keywords: site.knowsAbout,
  summary:
    'Machine learning researcher and software engineer building data-driven systems end to end across anomaly detection, time-series and streaming data, production ML pipelines, open-source Python tooling, and real-time cloud platforms.',
  contactRow1: [
    { icon: 'email', text: site.email, href: `mailto:${site.email}` },
    { icon: 'web', text: bare(site.url), href: `${site.url}/` },
    { icon: 'github', text: bare(site.socials.github), href: site.socials.github },
  ],
  contactRow2: [
    { icon: 'linkedin', text: bare(site.socials.linkedin), href: site.socials.linkedin },
    { icon: 'orcid', text: bare(site.socials.orcid), href: site.socials.orcid },
    { icon: 'scholar', text: 'Google Scholar', href: site.socials.scholar },
  ],
  education,
  experience: byLane('Research', 'Industry').map(({ title, place, dates, lines }) => ({ title, place, dates, lines })),
  teaching: byLane('Teaching').map(({ title, place, dates, lines, courses }) => ({ title, place, dates, lines, courses })),
  publications: publications.map((pub) => ({
    title: pub.title,
    url: pub.url,
    authors: pub.authors,
    venue: pub.venue,
    talk: pub.talk ?? null,
    year: pub.year,
    linkLabel: linkLabel(pub.url),
  })),
  software: projects.map((project) => {
    const details = cvSoftwareDetails[project.name];
    return {
      name: project.name,
      url: project.links[0].href,
      stack: details?.stack ?? project.role,
      bullets: details?.bullets ?? [project.description],
      links: project.links.filter(({ label }) => ['Website', 'Code', 'PyPI', 'Documentation', 'Paper'].includes(label)).slice(0, 4),
    };
  }),
  skills: skills.flatMap((skill) => {
    const items = cvSkillOverrides[skill.area] ?? [...skill.methods, ...skill.tools];
    if (skill.spoken) {
      return [
        { area: 'Programming', items },
        { area: 'Languages', items: skill.spoken.map((entry) => entry.replace(/ · (.+)$/, ' ($1)')) },
      ];
    }
    return [{ area: skill.area, items }];
  }),
};

const typstBin = process.env.TYPST_PATH || 'typst';

const compileVariant = (outFile, photo) => {
  execFileSync(
    typstBin,
    ['compile', '--root', root, '--input', 'data=.cv-data.json', '--input', `photo=${photo}`, 'cv/cv.typ', outFile],
    { stdio: 'inherit' },
  );
};

await mkdir(outDir, { recursive: true });
await writeFile(dataPath, JSON.stringify(cvData, null, 2));
try {
  compileVariant(output, false);
  compileVariant(photoOutput, true);
} catch (error) {
  if (error?.code === 'ENOENT') {
    throw new Error('Typst CLI not found on PATH. Install Typst (https://typst.app) or set TYPST_PATH.');
  }
  throw error;
} finally {
  await rm(dataPath, { force: true });
}

const sizeKb = Math.round((await stat(output)).size / 1024);
const photoSizeKb = Math.round((await stat(photoOutput)).size / 1024);
console.log(`CV compiled with Typst: ${output} (${sizeKb} KB), ${photoOutput} (${photoSizeKb} KB)`);

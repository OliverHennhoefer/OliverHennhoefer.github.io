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
      'Funded BiFlex-Industrie project: predictive maintenance on real-time data from electric vehicle charging infrastructure.',
      'Created and maintain aberration.app for it, an agent-first anomaly detection platform, and supervise the student team.',
      'Author and maintainer of the PyPI packages nonconform (flagship, conformal anomaly detection), aberrant, and online-fdr.',
    ],
  },

  'Software Engineer (Machine Learning)': {
    lines: [
      'Part of the team building a real-time public transport application, run as containerized services on Kubernetes.',
      'Sole owner of passenger demand forecasting for Ingolstadt: LightGBM, preprocessing, automated retraining, model storage.',
    ],
  },
  Lecturer: {
    title: 'Adjunct Lecturer',
    place: 'Faculty of Computer Science & Business Information Systems, HKA',
    courses: [
      {
        title: 'Unsupervised Learning (M.Sc.)',
        content: 'Clustering, dimensionality reduction, density estimation, and anomaly detection.',
      },
      {
        title: 'Data Science (M.Sc., 2×)',
        content: 'Exploratory analysis, statistical modeling, feature engineering, ML pipelines, and evaluation.',
      },
      {
        title: 'Software Engineering (B.Sc.)',
        content: 'Software architecture, version control, automated testing, CI/CD, and agile team workflows.',
      },
      {
        title: 'Environmental Monitoring (B.Sc., 3×)',
        content: 'Sensor data processing, spatial and time-series analysis, live dashboards, forecasts.',
      },
    ],
  },
  'Student Research Assistant: Statistics with R': {
    title: 'Student Research Assistant',
    courses: [
      {
        title: 'Statistics with R',
        content: 'Taught R programming and the fundamentals of statistics, data analysis, and visualization.',
      },
    ],
  },
};

const cvSoftwareDetails = {
  'mietkartei.de': {
    year: 2026,
    stack: 'TypeScript, Svelte, MCP, Cloudflare Workers, Docker',
    bullets: [
      'AI-native property management platform (AGPL-3.0) with an in-app assistant and OAuth/API-key HTTP MCP server.',
      'Implements scoped agent permissions, human-in-the-loop write approvals, audit logs, and live statutory-law grounding.',
      'Runs on Cloudflare Workers and self-hosted Docker with BYOK LLM routing (Anthropic, OpenAI, Google) and migration CI.',
    ],
  },
  'aberration.app': {
    year: 2025,
    stack: 'Python, TypeScript, FastAPI, React, TimescaleDB',
    bullets: [
      'Agent-first real-time anomaly detection platform for MQTT, HTTP, and OTLP telemetry streams, built in BiFlex-Industrie.',
      'Connects live sensor ingestion, streaming detection pipelines, foundation-model forecasting, and an evidence review UI.',
      'Shipped as a 4-container Docker Compose appliance (TimescaleDB, FastAPI, supervised workers, React) with daily backups.',
    ],
  },
  aberrant: {
    year: 2025,
    stack: 'Python, Rust (in progress), PyPI',
    bullets: [
      'Fit-free online anomaly detection library built for unbounded streams where models score and adapt per incoming event.',
      'Composable architecture combining detectors, incremental transformers, adaptive thresholds, drift monitors, and evaluation.',
      'Lightweight NumPy-only core with automated CI tests, reproducible streaming benchmarks, and full documentation.',
    ],
  },
  nonconform: {
    year: 2024,
    stack: 'Python, PyPI',
    bullets: [
      'Conformal anomaly detection library wrapping scikit-learn, PyOD, and custom models with provable FDR/FPR error control.',
      'Implements score calibration, sequential change-point monitoring, reproducible evaluation benchmarks, and full API docs.',
      'Peer-reviewed companion paper at COPA 2026 (PMLR 329); published on PyPI with automated CI across Python 3.11+.',
    ],
  },
};

// The PDF groups skills by area, methods first, so the closing block reads as a profile rather than a
// keyword list. Tools the projects above already name (Docker, FastAPI, PostgreSQL, ...) are left out.
const spoken = skills.flatMap((skill) => skill.spoken ?? []).map((entry) => entry.replace(/ · (.+)$/, ' ($1)'));
const cvSkills = [
  { area: 'Statistics & Uncertainty', items: ['Conformal Inference', 'Uncertainty Quantification', 'Hypothesis Testing', 'Econometrics'] },
  { area: 'Machine Learning', items: ['Anomaly & Change-Point Detection', 'Continual Learning', 'Time-Series Forecasting & Foundation Models'] },
  { area: 'AI Engineering', items: ['LLM Agent Evaluation', 'Fine-Tuning/LoRA', 'MCP', 'Tool Permissions/Agentic Workflows', 'PyTorch', 'Hugging\u00a0Face'] },
  { area: 'Data & Platform Engineering', items: ['Stream Processing', 'Event-Driven Architecture', 'Time-Series DBs', 'CI/CD', 'IaC', 'Observability'] },
  { area: 'Geospatial Analysis', items: ['GIS', 'Remote Sensing & Satellite Imagery', 'Geostatistics', 'Spatial Econometrics'] },
  { area: 'Programming', items: ['Python', 'R', 'SQL', 'TypeScript', 'Java'] },
  { area: 'Languages', items: spoken },
];

// Print-only title abbreviations so a publication title fits on one line; the website keeps the full title.
const cvPublicationTitles = {
  'Interdisciplinary Harmonies: A Story-Driven Course on AI and Music to Increase Interest in Computer Science':
    'Interdisciplinary Harmonies: A Story-Driven Course on AI and Music to Increase Interest in Comp. Science',
};

// Print-only venue shortening: "Proc." for proceedings, plus per-venue trims so the reference line fits.
const cvVenueOverrides = {
  'Proceedings of the 6th European Conference on Software Engineering Education (ECSEE), 145–153':
    'Proc. 6th European Conf. on Software Eng. Education, 145–153',
};
const cvVenue = (venue) => cvVenueOverrides[venue] ?? venue.replace(/^Proceedings of the /, 'Proc. ');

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
        grade: role.grade ?? null,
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
    grade: role.grade,
    thesis: thesis
      ? { label: 'Thesis', title: thesis.title, grade: thesis.grade ?? null }
      : { label: 'Working title', title: site.thesis, grade: null },
  };
});

const updated = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
  new Date(lastModified),
);

const cvData = {
  author: site.author,
  headline: 'AI/ML Engineer & Applied Researcher',
  location: site.location,
  updated,
  keywords: site.knowsAbout,
  summary:
    'Engineers, secures, and validates intelligent systems where failure has real consequences—from ML research and model design to production deployment and maintenance, focusing on uncertainty, anomaly detection, time series, and streaming data.',
  contact: [
    { icon: 'email', text: site.email, href: `mailto:${site.email}` },
    { icon: 'web', text: bare(site.domain), href: `${site.domain}/` },
  ],
  education,
  experience: byLane('Research', 'Industry').map(({ title, place, dates, lines }) => ({ title, place, dates, lines })),
  teaching: byLane('Teaching').map(({ title, place, dates, lines, courses }) => ({ title, place, dates, lines, courses })),
  publications: publications.map((pub) => ({
    title: cvPublicationTitles[pub.title] ?? pub.title,
    url: pub.url,
    authors: pub.authors,
    venue: cvVenue(pub.venue),
    talk: pub.talk ?? null,
    year: pub.year,
    linkLabel: linkLabel(pub.url),
  })),
  software: projects
    .map((project) => {
      const details = cvSoftwareDetails[project.name];
      return {
        name: project.name,
        url: project.links[0].href,
        year: details?.year ?? null,
        stack: details?.stack ?? project.role,
        bullets: details?.bullets ?? [project.description],
      };
    })
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
  skills: cvSkills,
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

export type Project = {
  name: string;
  /** Former or repository name, for structured data only. */
  alias?: string;
  /** One short line, shown in grey beside the name on the home page. */
  summary: string;
  description: string;
  role: string;
  links: { label: string; href: string }[];
  /** For structured data and llms.txt only (not shown): what it is, its languages and licence. */
  kind: "research software" | "web app";
  languages: string[];
  /** Link to the licence text, when the licence is stated on the site. */
  license?: string;
};

export const projects: Project[] = [
  {
    name: "aberration.app",
    alias: "off-key",
    summary: "Agent-first, real-time anomaly detection platform for industrial telemetry.",
    description: "A platform for online anomaly detection, connecting sensor data, conformal inference, and monitoring interfaces. Developed within BiFlex-Industrie for charging infrastructure, with broader applications in mind.",
    role: "Lead developer · Platform",
    kind: "research software",
    languages: ["Python", "TypeScript"],
    links: [
      { label: "Website", href: "https://aberration.app" },
      { label: "Code", href: "https://github.com/DataDrivenSustainabilitySolutions/off-key" },
      { label: "Documentation", href: "https://datadrivensustainabilitysolutions.github.io/off-key/" },
      { label: "BiFlex-Industrie", href: "https://www.biflexindustrie.de/" },
    ],
  },
  {
    name: "nonconform",
    summary: "Conformal anomaly detection with false discovery rate control.",
    description: "Conformal anomaly detection in Python: score calibration, false discovery rate control, and sequential change monitoring. Integrates with scikit-learn, PyOD, and custom detectors.",
    role: "Python · Conformal inference",
    kind: "research software",
    languages: ["Python"],
    links: [
      { label: "Code", href: "https://github.com/OliverHennhoefer/nonconform" },
      { label: "Documentation", href: "https://oliverhennhoefer.github.io/nonconform/" },
      { label: "PyPI", href: "https://pypi.org/project/nonconform/" },
      { label: "Paper", href: "https://proceedings.mlr.press/v329/hennhofer26a.html" },
    ],
  },
  {
    name: "aberrant",
    summary: "Streaming anomaly detection with 30+ online detectors.",
    description: "Online anomaly detection for streaming data. Python methods and tooling for identifying unusual observations as a stream unfolds.",
    role: "Python · Streaming",
    kind: "research software",
    languages: ["Python"],
    links: [
      { label: "Code", href: "https://github.com/OliverHennhoefer/aberrant" },
      { label: "Documentation", href: "https://oliverhennhoefer.github.io/aberrant/" },
      { label: "PyPI", href: "https://pypi.org/project/aberrant/" },
    ],
  },
  {
    name: "mietkartei.de",
    summary: "Open-source property management.",
    description: "Property management for private landlords in Germany: tenant ledgers, bank statement matching, utility cost statements and tax summaries. Self-hosted with Docker or as a hosted service, with an MCP server for Claude and ChatGPT. AGPL-3.0.",
    role: "Author · Web",
    kind: "web app",
    languages: ["TypeScript"],
    license: "https://www.gnu.org/licenses/agpl-3.0.html",
    links: [
      { label: "Website", href: "https://mietkartei.de" },
      { label: "Code", href: "https://github.com/OliverHennhoefer/mietkartei.de" },
    ],
  },
];

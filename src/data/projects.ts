export type Project = {
  name: string;
  /** One or two sentences, shown in grey beside the name on the home page. */
  summary: string;
  description: string;
  role: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "off-key",
    summary: "Online anomaly detection for connected systems: streaming pipelines over MQTT telemetry and an interface to review the evidence behind every alarm.",
    description: "A platform for online anomaly detection, connecting sensor data, conformal inference, and monitoring interfaces. Developed within BiFlex-Industrie for charging infrastructure, with broader applications in mind.",
    role: "Lead developer · Platform",
    links: [
      { label: "Code", href: "https://github.com/DataDrivenSustainabilitySolutions/off-key" },
      { label: "Documentation", href: "https://datadrivensustainabilitysolutions.github.io/off-key/" },
      { label: "BiFlex-Industrie", href: "https://www.biflexindustrie.de/" },
    ],
  },
  {
    name: "nonconform",
    summary: "Conformal anomaly detection in Python. Turns anomaly scores into calibrated p-values with false discovery rate control.",
    description: "Conformal anomaly detection in Python: score calibration, false discovery rate control, and sequential change monitoring. Integrates with scikit-learn, PyOD, and custom detectors.",
    role: "Python · Conformal inference",
    links: [
      { label: "Code", href: "https://github.com/OliverHennhoefer/nonconform" },
      { label: "Documentation", href: "https://oliverhennhoefer.github.io/nonconform/" },
      { label: "PyPI", href: "https://pypi.org/project/nonconform/" },
      { label: "Paper", href: "https://proceedings.mlr.press/v329/hennhofer26a.html" },
    ],
  },
  {
    name: "aberrant",
    summary: "Streaming anomaly detection behind one online interface, with 30+ detectors, drift detection and prequential evaluation.",
    description: "Online anomaly detection for streaming data. Python methods and tooling for identifying unusual observations as a stream unfolds.",
    role: "Python · Streaming",
    links: [
      { label: "Code", href: "https://github.com/OliverHennhoefer/aberrant" },
      { label: "Documentation", href: "https://oliverhennhoefer.github.io/aberrant/" },
      { label: "PyPI", href: "https://pypi.org/project/aberrant/" },
    ],
  },
  {
    name: "mietkartei.de",
    summary: "Open-source property management for private landlords: tenant ledgers, bank matching and utility cost statements, with an MCP server for Claude and ChatGPT.",
    description: "Property management for private landlords in Germany: tenant ledgers, bank statement matching, utility cost statements and tax summaries. Self-hosted with Docker or as a hosted service, with an MCP server for Claude and ChatGPT. AGPL-3.0.",
    role: "Author · Web",
    links: [
      { label: "Code", href: "https://github.com/OliverHennhoefer/mietkartei.de" },
      { label: "Website", href: "https://mietkartei.de" },
    ],
  },
];

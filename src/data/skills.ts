import type { IconName } from "./icons";

export type Pill = { name: string; icon?: IconName };
/** spoken: natural languages as "Name · level", shown on their own line after the methods. */
export type Skill = { area: string; methods: string[]; tools: Pill[]; spoken?: string[] };

export const skills: Skill[] = [
  {
    area: "Statistics & Uncertainty",
    methods: ["Uncertainty Quantification", "Conformal Inference", "Hypothesis Testing", "Econometrics"],
    tools: [],
  },
  {
    area: "Machine Learning",
    methods: ["Anomaly Detection", "Change-Point Detection", "Continual Learning", "Time Series Analysis & Forecasting"],
    tools: [],
  },
  {
    area: "AI Engineering",
    methods: ["LLM Agent Evaluation", "Fine-Tuning / LoRA", "Time Series Foundation Models", "MCP Servers"],
    tools: [{ name: "PyTorch", icon: "pytorch" }, { name: "Hugging Face", icon: "huggingface" }],
  },
  {
    area: "Data Engineering",
    methods: ["Data & ML Pipelines", "Stream Processing", "Event-Driven Architecture", "Time-Series Databases"],
    tools: [{ name: "PostgreSQL", icon: "postgresql" }, { name: "FastAPI", icon: "fastapi" }, { name: "MQTT", icon: "mqtt" }],
  },
  {
    area: "Software & Platform Engineering",
    methods: ["CI/CD", "Infrastructure as Code", "Observability", "Package Development"],
    tools: [{ name: "Ansible", icon: "ansible" }, { name: "Docker", icon: "docker" }, { name: "Tailscale", icon: "tailscale" }, { name: "Cloudflare", icon: "cloudflare" }, { name: "GitHub Actions", icon: "githubactions" }, { name: "Git", icon: "git" }, { name: "Playwright" }, { name: "pytest", icon: "pytest" }],
  },
  {
    area: "Geospatial Analysis",
    methods: ["GIS", "Geostatistics", "Spatial Econometrics"],
    tools: [{ name: "ArcGIS", icon: "arcgis" }],
  },
  {
    area: "Languages",
    methods: ["Python", "R", "TypeScript", "SQL"],
    tools: [],
    spoken: ["German · native", "English · C2", "Chinese · basic"],
  },
];

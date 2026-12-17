import type { IconName } from "./icons";

export type Pill = { name: string; icon?: IconName };
export type Skill = { area: string; methods: string[]; tools: Pill[] };

export const skills: Skill[] = [
  {
    area: "Statistics & Uncertainty",
    methods: ["Uncertainty Quantification", "Conformal Prediction", "Sequential Testing", "Multiple Testing"],
    tools: [],
  },
  {
    area: "Machine Learning",
    methods: ["Anomaly Detection", "Change-Point Detection", "Continual Learning", "Time Series Analysis & Forecasting"],
    tools: [],
  },
  {
    area: "AI Engineering",
    methods: ["LLM Agent Evaluation", "Fine-Tuning / LoRA", "MCP Servers"],
    tools: [{ name: "PyTorch", icon: "pytorch" }, { name: "Hugging Face", icon: "huggingface" }],
  },
  {
    area: "Geospatial Analysis",
    methods: ["GIS", "Geostatistics", "Spatial Econometrics"],
    tools: [{ name: "ArcGIS", icon: "arcgis" }],
  },
  {
    area: "Programming",
    methods: [],
    tools: [{ name: "Python", icon: "python" }, { name: "R", icon: "r" }, { name: "TypeScript", icon: "typescript" }, { name: "SQL", icon: "database" }],
  },
  {
    area: "Data & Web",
    methods: ["Event-Driven Architecture", "Stream Processing", "Time-Series Databases"],
    tools: [{ name: "PostgreSQL", icon: "postgresql" }, { name: "MQTT", icon: "mqtt" }, { name: "FastAPI", icon: "fastapi" }, { name: "React", icon: "react" }, { name: "SvelteKit", icon: "svelte" }, { name: "Astro", icon: "astro" }],
  },
  {
    area: "Software & Platform Engineering",
    methods: ["CI/CD", "Package Development", "Infrastructure as Code", "Observability"],
    tools: [{ name: "Git", icon: "git" }, { name: "GitHub Actions", icon: "githubactions" }, { name: "pytest", icon: "pytest" }, { name: "Playwright" }, { name: "Docker", icon: "docker" }, { name: "Ansible", icon: "ansible" }, { name: "Cloudflare", icon: "cloudflare" }, { name: "Tailscale", icon: "tailscale" }],
  },
  {
    area: "Languages",
    methods: ["German · native", "English · C2", "Chinese · basic"],
    tools: [],
  },
];

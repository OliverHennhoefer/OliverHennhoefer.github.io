/** spoken: natural languages as "Name · level", shown on their own line after the methods. */
export type Skill = { area: string; methods: string[]; tools: string[]; spoken?: string[] };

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
    tools: ["PyTorch", "Hugging Face"],
  },
  {
    area: "Data Engineering",
    methods: ["Data & ML Pipelines", "Stream Processing", "Event-Driven Architecture", "Time-Series Databases"],
    tools: ["PostgreSQL", "FastAPI", "MQTT"],
  },
  {
    area: "Software & Platform Engineering",
    methods: ["CI/CD", "Infrastructure as Code", "Observability", "Package Development"],
    tools: ["Ansible", "Docker", "Tailscale", "Cloudflare", "GitHub Actions", "Git", "Playwright"],
  },
  {
    area: "Geospatial Analysis",
    methods: ["GIS", "Remote Sensing & Satellite Imagery", "Geostatistics", "Spatial Econometrics"],
    tools: ["ArcGIS"],
  },
  {
    area: "Languages",
    methods: ["Python", "R", "SQL", "Java", "TypeScript"],
    tools: [],
    spoken: ["German · native", "English · C2", "Chinese · basic"],
  },
];

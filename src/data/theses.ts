/** Degree theses, listed in Research by year beside the papers. The PhD thesis lives in site.ts. */
export type DegreeThesis = {
  id: string;
  title: string;
  /** The original title, when the thesis isn't in English: shown in the detail, with its language. */
  original?: { title: string; lang: string };
  level: "Master" | "Bachelor";
  degree: string;
  year: number;
  summary?: string;
  /** Where it was written, when that wasn't the university. */
  host?: string;
  /** Final grade on the German scale (1.0 best). */
  grade?: string;
};

export const theses: DegreeThesis[] = [
  {
    id: "msc-thesis",
    title: "Anomaly Detection in Precision Farming with R",
    level: "Master",
    degree: "M.Sc. Geomatics",
    year: 2020,
    summary: "Geostatistics, spatial econometrics, and satellite remote sensing for anomaly detection in agricultural data.",
    host: "Disy Informationssysteme",
    grade: "1.0",
  },
  {
    id: "bsc-thesis",
    title: "Statistics and Geoanalysis with R in Higher Education",
    original: { title: "Statistik und Geoanalyse mit R im hochschulischen Kontext", lang: "de" },
    level: "Bachelor",
    degree: "B.Sc. Spatial Information Management",
    year: 2017,
    grade: "1.7",
  },
];

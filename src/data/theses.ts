/** Degree theses, listed in Research by year beside the papers. The PhD thesis lives in site.ts. */
export type DegreeThesis = {
  id: string;
  title: string;
  /** Language of the title, when it isn't English. */
  lang?: string;
  /** English gloss of a title in another language. */
  gloss?: string;
  level: "Master" | "Bachelor";
  degree: string;
  year: number;
  summary?: string;
  /** Where it was written, when that wasn't the university. */
  host?: string;
};

export const theses: DegreeThesis[] = [
  {
    id: "msc-thesis",
    title: "Anomaly Detection in Precision Farming with R",
    level: "Master",
    degree: "M.Sc. Geomatics",
    year: 2020,
    summary: "Geostatistics and spatial econometrics for anomaly detection in environmental data.",
    host: "Disy Informationssysteme",
  },
  {
    id: "bsc-thesis",
    title: "Statistik und Geoanalyse mit R im hochschulischen Kontext",
    lang: "de",
    gloss: "Statistics and geoanalysis with R in higher education.",
    level: "Bachelor",
    degree: "B.Sc. Spatial Information Management",
    year: 2017,
  },
];

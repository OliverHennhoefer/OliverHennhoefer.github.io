// Dates are decimal years (month / 12). `end` omitted means ongoing.
export type OrgKey = "hka" | "init" | "disy" | "ionos" | "modus";
export type Lane = "Education" | "Industry" | "Research" | "Teaching";
/** CSS class suffix for each lane's colour. */
export const laneKey: Record<Lane, "edu" | "ind" | "res" | "tea"> = { Education: "edu", Industry: "ind", Research: "res", Teaching: "tea" };

export const organisations: Record<OrgKey, string> = {
  hka: "Karlsruhe University of Applied Sciences",
  init: "INIT Group",
  disy: "Disy Informationssysteme",
  ionos: "1&1 IONOS",
  modus: "Modus Consult Gericke",
};

/** Short names for the linked note beside a role on the home page. */
export const organisationShort: Partial<Record<OrgKey, string>> = { hka: "HKA" };

/** Websites linked from the grey note beside a role on the home page. */
export const organisationSites: Partial<Record<OrgKey, string>> = {
  hka: "https://www.h-ka.de/",
  init: "https://www.initse.com/dede/home/",
  disy: "https://www.disy.net/",
  ionos: "https://www.ionos.de/",
  modus: "https://www.modusconsult.net/",
};

export type Role = {
  title: string;
  lane: Lane;
  start: number;
  end?: number;
  period: string;
  /** Exact range as on the CV, for the home page detail. */
  dates: string;
  /** A quiet grey note beside the title on the home page, linked when noteHref is set. */
  note?: string;
  noteHref?: string;
  /** Bullet points, shown in the home page detail and on the CV. */
  points?: string[];
  /** Wording for the CV alone, where it should differ from the home page detail. */
  cv?: string[];
  /** A shorter title for the CV, where the full one would push the grey note onto its own line. */
  cvTitle?: string;
  /** Leave out of the timeline when another bar already covers the period. */
  hideBar?: boolean;
};

export type Station = { org: OrgKey; period: string; roles: Role[] };

/** Anchor id of a role in the stations list, so timeline bars can link to it. */
export const roleId = (org: OrgKey, role: Pick<Role, "title">) =>
  `role-${org}-${role.title.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

// Newest first.
export const stations: Station[] = [
  {
    org: "hka",
    period: "2023 – now",
    roles: [
      { title: "PhD Candidate", note: "Intelligent Systems Research Group", noteHref: "https://www.h-ka.de/en/isrg", lane: "Education", start: 2023 + 8 / 12, period: "ongoing", dates: "Sep 2023 – present", hideBar: true,
        points: ["Working title: Conformal Anomaly Detection Beyond Idealized Conditions: Limits and Improvements in Detection Power."] },
      { title: "Lecturer", note: "Faculty of Computer Science and Business Information Systems", noteHref: "https://www.h-ka.de/iwi", lane: "Teaching", start: 2023 + 8 / 12, end: 2026 + 7 / 12, period: "2023 – 26", dates: "Sep 2023 – Jul 2026",
        points: ["Unsupervised Learning (M.Sc.)", "Data Science (M.Sc.)", "Software Engineering (B.Sc.)", "Environmental Monitoring (B.Sc.)"] },
      { title: "Research Associate", lane: "Research", start: 2023 + 8 / 12, period: "2023 – now", dates: "Sep 2023 – present",
        points: [
          "Research on uncertainty quantification for anomaly detection in data streams, with a focus on conformal inference and statistical error control.",
          "Lead developer of off-key within BiFlex-Industrie: set technical direction and priorities, write most of the code, and supervise student contributors.",
          "Author of the open-source Python packages nonconform and aberrant.",
        ],
        cv: [
          "Research on uncertainty quantification for anomaly detection in data streams: conformal inference and statistical error control.",
          "Lead developer of aberration.app, the agent-first, online anomaly detection platform of the funded BiFlex-Industrie project: technical direction, most of the code, and student supervision.",
          "Author of the open-source Python packages nonconform and aberrant.",
        ] },
    ],
  },
  {
    org: "init",
    period: "2021 – 2023",
    roles: [
      { title: "Software Engineer (Machine Learning)", lane: "Industry", start: 2022 + 4 / 12, end: 2023 + 8 / 12, period: "2022 – 23", dates: "May 2022 – Sep 2023",
        points: [
          "Built a cloud-based, real-time application for public transport.",
          "Sole responsibility for the machine-learning pipeline predicting passenger numbers.",
        ],
        cv: [
          "Built a cloud-based, real-time application for public transport.",
          "Sole owner of the machine-learning pipeline predicting passenger numbers.",
        ] },
      { title: "Business Analyst", lane: "Industry", start: 2021, end: 2022 + 4 / 12, period: "2021 – 22", dates: "Jan 2021 – May 2022" },
    ],
  },
  {
    org: "disy",
    period: "2020",
    roles: [
      { title: "Master’s Thesis Research", lane: "Research", start: 2020 + 2 / 12, end: 2020 + 8 / 12, period: "2020", dates: "Mar 2020 – Sep 2020",
        points: [
          "Applied geostatistics and spatial econometrics to anomaly detection in environmental data.",
          "Deployed the methods through an API and improved the project’s data preprocessing.",
        ],
        cv: ["Geostatistics and spatial econometrics for anomaly detection in environmental data, deployed through an API."] },
    ],
  },
  {
    org: "ionos",
    period: "2018 – 2020",
    roles: [
      { title: "Working Student: Data Analysis", lane: "Industry", start: 2019 + 5 / 12, end: 2020 + 1 / 12, period: "2019 – 20", dates: "Jun 2019 – Feb 2020" },
      { title: "Working Student: Quality Assurance", lane: "Industry", start: 2018 + 2 / 12, end: 2019 + 5 / 12, period: "2018 – 19", dates: "Mar 2018 – Jun 2019" },
    ],
  },
  {
    org: "hka",
    period: "2018 – 2021",
    roles: [
      { title: "Student Research Assistant: Statistics with R", lane: "Teaching", start: 2018 + 9 / 12, end: 2021, period: "2018 – 21", dates: "Oct 2018 – Jan 2021",
        cvTitle: "Student Research Assistant", cv: ["Statistics with R"] },
      { title: "M.Sc. Geomatics", lane: "Education", start: 2018, end: 2020 + 8 / 12, period: "2018 – 20", dates: "2018 – 2020",
        points: [
          "Thesis: Anomaly Detection in Precision Farming with R.",
          "Coursework in programming, software engineering, spatial databases, geostatistics, web services and open-source GIS.",
        ] },
    ],
  },
  {
    org: "modus",
    period: "2015 – 2016",
    roles: [{ title: "Internship: Traffic Statistics", lane: "Industry", start: 2015 + 9 / 12, end: 2016 + 2 / 12, period: "2015 – 16", dates: "Oct 2015 – Mar 2016" }],
  },
  {
    org: "hka",
    period: "2013 – 2017",
    roles: [
      { title: "B.Sc. Spatial Information Management", lane: "Education", start: 2013 + 9 / 12, end: 2017, period: "2013 – 17", dates: "2013 – 2017",
        points: ["Thesis: Statistik und Geoanalyse mit R im hochschulischen Kontext."] },
    ],
  },
];

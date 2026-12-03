export const site = {
  title: "Oliver Hennhöfer",
  /** Home page <title> (browser tab and search result headline). */
  homeTitle: "Oliver Hennhöfer",
  description:
    "Oliver Hennhöfer (Hennhoefer) is a PhD candidate at HKA Karlsruhe working on conformal anomaly detection, unsupervised learning and uncertainty quantification.",
  url: "https://oliverhennhoefer.github.io",
  author: "Oliver Hennhöfer",
  givenName: "Oliver",
  familyName: "Hennhöfer",
  /** Spellings people and search engines use for the same name. */
  alternateNames: ["Oliver Hennhoefer", "Oliver Hennhofer", "O. Hennhöfer"],
  jobTitles: ["PhD Candidate", "Research Associate"],
  email: "oliver.hennhoefer@h-ka.de",
  affiliation: "Karlsruhe University of Applied Sciences",
  affiliationShort: "HKA",
  affiliationUrl: "https://www.h-ka.de/",
  researchGroup: "Intelligent Systems Research Group",
  location: "Karlsruhe, Germany",
  /**
   * Month of birth, used by the home page timeline for ages and the "Since birth" / "Since 18" ranges.
   * Leave null to hide them; the timeline then starts with the first CV entry.
   */
  birth: { year: 1995, month: 3 } as null | { year: number; month: number },
  thesis:
    "Operationalizing Conformal Anomaly Detection: Scoring, Calibration, Error Control, and Deployment Beyond Idealized Conditions",
  knowsAbout: [
    "Conformal inference",
    "Conformal anomaly detection",
    "Anomaly detection",
    "Unsupervised learning",
    "Uncertainty quantification",
    "False discovery rate control",
    "Online multiple testing",
    "Change-point detection",
    "Streaming data",
    "Machine learning",
    "Statistics",
  ],
  twitter: "@OHennhoefer",
  /** Square black-and-white portrait, used for search results and link previews. */
  portrait: { path: "/portrait.jpg", width: 1200, height: 1200 },
  impressum: {
    legalName: "Oliver Hennhöfer",
    addressLine1: "Lachnerstraße 18",
    postalCode: "76131",
    city: "Karlsruhe",
    country: "Germany",
    email: "oliver.hennhoefer@mail.de",
  },
  impressumPath: "/impressum/",
  socials: {
    github: "https://github.com/OliverHennhoefer",
    linkedin: "https://linkedin.com/in/oliver-hennhoefer",
    x: "https://x.com/OHennhoefer",
    scholar: "https://scholar.google.com/citations?user=Q6W4KREAAAAJ&hl=de",
    alphaxiv: "https://www.alphaxiv.org/@oliver-hennhofer",
  },
  /** Profiles only used for identity links (JSON-LD sameAs, rel="me"), not shown in the page. Add ORCID here once registered. */
  identities: [] as string[],
};

/** Main navigation, shared by the page header and the home page's hidden menu. */
export const navigation = [
  { href: "/career/", label: "Career" },
  { href: "/software/", label: "Software" },
  { href: "/publications/", label: "Publications" },
  { href: "/skills/", label: "Skills" },
  { href: "/cv/", label: "PDF" },
];

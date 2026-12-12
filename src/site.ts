export const site = {
  title: "Oliver Hennhöfer",
  /** Home page <title> (browser tab and search result headline). */
  homeTitle: "Oliver Hennhöfer",
  description:
    "Oliver Hennhöfer (Hennhoefer) is a PhD candidate at HKA Karlsruhe working on unsupervised learning and uncertainty quantification.",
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
    "Conformal Anomaly Detection Beyond Idealized Conditions: Limits and Improvements in Detection Power",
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
    kaggle: "https://www.kaggle.com/ifuurh",
    linkedin: "https://linkedin.com/in/oliver-hennhoefer",
    x: "https://x.com/OHennhoefer",
    scholar: "https://scholar.google.com/citations?user=Q6W4KREAAAAJ&hl=de",
    orcid: "https://orcid.org/0000-0001-9834-4685",
    alphaxiv: "https://www.alphaxiv.org/@oliver-hennhofer",
  },
  /**
   * Ownership tokens for Google Search Console and Bing Webmaster Tools (HTML tag method: the content value only).
   * Each renders as an invisible <meta> tag once set.
   */
  verification: { google: "", bing: "" },
  /** Profiles only used for identity links (JSON-LD sameAs, rel="me"), not shown in the page. */
  identities: [] as string[],
};

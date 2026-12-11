import { stations } from "./data/career";
import { projects } from "./data/projects";
import { publications } from "./data/publications";
import { theses } from "./data/theses";
import { site } from "./site";
import { timelineProjects } from "./data/timeline";

/** Stable identifiers so every page describes the same person, site and institution. */
export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  university: `${site.url}/#hka`,
  thesis: `${site.url}/#phd-thesis`,
  researchGroup: `${site.url}/#isrg`,
};

const slug = (text: string) => text.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const softwareId = (name: string) => `${site.url}/#software-${slug(name)}`;
const projectId = (title: string) => `${site.url}/#project-${slug(title)}`;

const homeUrl = `${site.url}/`;

/** Social profiles plus any identity-only links (e.g. ORCID). */
export const profileLinks = [...Object.values(site.socials), ...site.identities];

export const university = {
  "@type": "CollegeOrUniversity",
  "@id": ids.university,
  name: site.affiliation,
  alternateName: [site.affiliationShort, "Hochschule Karlsruhe", "Hochschule Karlsruhe – University of Applied Sciences"],
  url: site.affiliationUrl,
  address: { "@type": "PostalAddress", addressLocality: "Karlsruhe", addressCountry: "DE" },
};

const researchRole = stations.flatMap((station) => station.roles).find((role) => role.note === site.researchGroup);

export const researchGroup = {
  "@type": "ResearchOrganization",
  "@id": ids.researchGroup,
  name: site.researchGroup,
  url: researchRole?.noteHref,
  parentOrganization: { "@id": ids.university },
};

/** Funded research projects (timeline data), as ResearchProject nodes the person is a member of. */
const researchProjects = timelineProjects.map((project) => ({
  "@type": "ResearchProject",
  "@id": projectId(project.title),
  name: project.title,
  description: `Funded research project on ${project.topic.toLowerCase()}.`,
  ...(project.url && { url: project.url }),
  foundingDate: project.startDate,
  ...(project.endDate && { dissolutionDate: project.endDate }),
}));

/** Degrees from the CV, read from the HKA station: every Education role with a degree in its title. */
const degrees = stations.filter((station) => station.org === "hka").flatMap((station) => station.roles)
  .filter((role) => role.lane === "Education" && /^(B|M)\.Sc\./.test(role.title))
  .map((role) => ({
    "@type": "EducationalOccupationalCredential",
    name: role.title,
    credentialCategory: "degree",
    educationalLevel: role.title.startsWith("M") ? "Master" : "Bachelor",
    recognizedBy: { "@id": ids.university },
  }));

export const person = {
  "@type": "Person",
  "@id": ids.person,
  name: site.author,
  alternateName: site.alternateNames,
  givenName: site.givenName,
  familyName: site.familyName,
  url: homeUrl,
  email: `mailto:${site.email}`,
  description: site.description,
  image: {
    "@type": "ImageObject",
    url: new URL(site.portrait.path, site.url).toString(),
    width: site.portrait.width,
    height: site.portrait.height,
    caption: site.author,
  },
  jobTitle: site.jobTitles,
  worksFor: { "@id": ids.university },
  affiliation: [{ "@id": ids.university }, { "@id": ids.researchGroup }],
  memberOf: [{ "@id": ids.researchGroup }, ...researchProjects.map(({ "@id": id }) => ({ "@id": id }))],
  alumniOf: { "@id": ids.university },
  hasCredential: degrees,
  workLocation: { "@type": "Place", name: site.location },
  knowsAbout: site.knowsAbout,
  knowsLanguage: ["de", "en"],
  sameAs: profileLinks,
};

export const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: homeUrl,
  name: site.title,
  alternateName: site.alternateNames[0],
  description: site.description,
  inLanguage: "en",
  author: { "@id": ids.person },
  publisher: { "@id": ids.person },
};

const thesis = {
  "@type": "Thesis",
  "@id": ids.thesis,
  name: site.thesis,
  inSupportOf: "PhD",
  creativeWorkStatus: "In progress",
  author: { "@id": ids.person },
  sourceOrganization: { "@id": ids.university },
  about: ["Unsupervised learning", "Conformal inference", "Anomaly detection", "Uncertainty quantification"],
};

const degreeTheses = theses.map((item) => ({
  "@type": "Thesis",
  "@id": `${site.url}/#${item.id}`,
  name: item.title,
  ...(item.original && { alternateName: item.original.title, inLanguage: item.original.lang }),
  inSupportOf: item.degree,
  dateCreated: String(item.year),
  author: { "@id": ids.person },
  sourceOrganization: { "@id": ids.university },
}));

const isMe = (name: string) => name.trim().split(" ").slice(1).join(" ") === site.familyName;

// Persistent identifiers from the link itself: a DOI, or an arXiv ID with its DataCite DOI.
const identifiers = (url: string) => {
  const doi = url.match(/^https:\/\/doi\.org\/(.+)$/)?.[1];
  if (doi) return { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: doi } };
  const arxiv = url.match(/^https:\/\/arxiv\.org\/abs\/(.+)$/)?.[1];
  if (arxiv) return {
    identifier: [{ "@type": "PropertyValue", propertyID: "arXiv", value: arxiv },
      { "@type": "PropertyValue", propertyID: "DOI", value: `10.48550/arXiv.${arxiv}` }],
    sameAs: `https://doi.org/10.48550/arXiv.${arxiv}`,
  };
  return {};
};

// Software whose links name a paper, so paper and package point at each other.
const paperSoftware = (url: string) => projects.filter((project) => project.links.some(({ label, href }) => label === "Paper" && href === url));

const scholarlyArticles = publications.map((publication) => ({
  "@type": "ScholarlyArticle",
  "@id": publication.url,
  name: publication.title,
  headline: publication.title,
  url: publication.url,
  ...identifiers(publication.url),
  datePublished: String(publication.year),
  isPartOf: { "@type": "CreativeWork", name: publication.venue },
  author: publication.authors.split(",").map((name) =>
    isMe(name) ? { "@id": ids.person } : { "@type": "Person", name: name.trim() }),
  ...(paperSoftware(publication.url).length > 0 && { about: paperSoftware(publication.url).map(({ name }) => ({ "@id": softwareId(name) })) }),
}));

const software = projects.map((project) => {
  const link = (label: string) => project.links.find((item) => item.label === label)?.href;
  const code = link("Code");
  const paper = link("Paper");
  const fundedBy = timelineProjects.find(({ title }) => project.links.some(({ label }) => label === title));
  const common = {
    "@id": softwareId(project.name),
    name: project.name,
    ...(project.alias && { alternateName: project.alias }),
    description: project.description,
    author: { "@id": ids.person },
    ...(project.license && { license: project.license }),
    ...(paper && { subjectOf: { "@id": paper } }),
    ...(fundedBy && { isPartOf: { "@id": projectId(fundedBy.title) } }),
  };
  // A hosted app is described by its website; a library by its documentation and repository.
  if (project.kind === "web app") return {
    "@type": "WebApplication",
    ...common,
    url: link("Website") ?? code,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    sameAs: [code].filter(Boolean),
  };
  return {
    "@type": "SoftwareSourceCode",
    ...common,
    url: link("Website") ?? link("Documentation") ?? code,
    codeRepository: code,
    programmingLanguage: project.languages.length === 1 ? project.languages[0] : project.languages,
    sameAs: project.links.filter(({ label }) => label === "PyPI").map(({ href }) => href),
  };
});

/** Research output shown on the profile pages (home and CV). */
export const researchGraph = [thesis, ...degreeTheses, ...researchProjects, ...scholarlyArticles, ...software];

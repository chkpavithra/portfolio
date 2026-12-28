// Search and link-preview metadata, derived from portfolio.ts so it never drifts from the page.
import { certifications, coreSkills, education, profile, skillGroups } from "./portfolio";
import type { RolePage } from "./rolePages";

const site = `${profile.siteUrl}/`;

export const seoTitle = `${profile.name} (${profile.shortName}) | SharePoint & Power Platform Developer`;

/** Kept under 160 characters so search results show it whole. */
export const seoDescription = `${profile.shortName}, SharePoint and Power Platform developer, ${profile.yearsExperience} years. SPFx, Power Apps, Power Automate, Copilot agents. Claude Certified Architect.`;

/** Job titles recruiters search for. */
export const roles = [
  "SharePoint Developer",
  "Power Platform Developer",
  "Power Apps Developer",
  "Power Automate Developer",
  "SPFx Developer",
  "Microsoft 365 Developer",
  "Copilot Studio Developer",
  "AI Agent Developer",
];

export const alternateNames = [profile.shortName, "Chandrasekhar Pavithra"];

const person = { "@id": `${site}#person` };
const school = (name: string) => ({ "@type": "CollegeOrUniversity", name });

/** On every page: who this site is about. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site}#website`,
      url: site,
      name: profile.name,
      alternateName: alternateNames,
      inLanguage: "en",
      publisher: person,
    },
    {
      "@type": "Person",
      ...person,
      name: profile.name,
      givenName: "Pavithra",
      familyName: "Chandrasekhar",
      alternateName: alternateNames,
      url: site,
      email: `mailto:${profile.email}`,
      image: `${site}profile.jpg`,
      jobTitle: "SharePoint & Power Platform Developer",
      description: seoDescription,
      address: { "@type": "PostalAddress", addressLocality: "Newark", addressRegion: "DE", addressCountry: "US" },
      hasOccupation: roles.map((name) => ({ "@type": "Occupation", name })),
      knowsAbout: [...new Set([...coreSkills, ...skillGroups.flatMap((g) => g.skills)])],
      sameAs: [profile.linkedInUrl, profile.microsoftLearnUrl],
      alumniOf: education.filter((e) => !e.inProgress).map((e) => school(e.school)),
      affiliation: education.filter((e) => e.inProgress).map((e) => school(e.school)),
      // Expired certifications stay on the page, labelled, but are not claimed here.
      hasCredential: certifications
        .filter((c) => !c.expired)
        .map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          credentialCategory: "certification",
          url: c.verifyUrl,
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
    },
  ],
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site}#page`,
  url: site,
  name: seoTitle,
  description: seoDescription,
  isPartOf: { "@id": `${site}#website` },
  dateModified: profile.updated,
  mainEntity: person,
};

export const aboutSeo = {
  title: `About ${profile.name} (${profile.shortName}) | Microsoft 365 Developer`,
  description: `${profile.name}, also known as ${profile.shortName}, is a SharePoint and Power Platform developer in Newark, Delaware. Background, work history and education.`,
};

export const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${site}about/#page`,
  url: `${site}about/`,
  name: aboutSeo.title,
  description: aboutSeo.description,
  isPartOf: { "@id": `${site}#website` },
  dateModified: profile.updated,
  mainEntity: person,
};

export function rolePageJsonLd(role: RolePage) {
  const url = `${site}${role.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: role.metaTitle,
        description: role.description,
        isPartOf: { "@id": `${site}#website` },
        about: person,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: site },
          { "@type": "ListItem", position: 2, name: role.title, item: url },
        ],
      },
    ],
  };
}

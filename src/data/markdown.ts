import { about, certifications, courses, education, experience, languages, profile, skillGroups, type Credential } from "@/data/portfolio";
import { legal } from "@/data/legal";
import { rolePages, type RolePage } from "@/data/rolePages";
import { alternateNames, roles, seoDescription } from "@/data/seo";

/** The whole profile. Served as llms.txt and as the Markdown version of the home page. */
export function profileMarkdown() {
  const credential = (c: Credential) =>
    `- ${c.verifyUrl ? `[${c.name}](${c.verifyUrl})` : c.name}, ${c.issuer}. ${[c.issuedLabel, c.expiresLabel].filter(Boolean).join(", ")}.`;

  return `# ${profile.name}

> ${seoDescription} ${profile.openToWork}.

Also written: ${alternateNames.join(", ")}

Roles: ${roles.join(", ")}

## Contact

- Email: ${profile.email}
- Website: ${profile.siteUrl}/
- Resume (PDF): ${profile.siteUrl}${profile.resumePath}
- LinkedIn: ${profile.linkedInUrl}
- Location: ${profile.location}

## Pages

- [About](${profile.siteUrl}/about/): Background, work history and education.
- [Contact](${profile.siteUrl}/contact/): Email, LinkedIn and résumé.
- [${legal.title}](${profile.siteUrl}/legal/): ${legal.description}
${rolePages.map((r) => `- [${r.title}](${profile.siteUrl}/${r.slug}/): ${r.description}`).join("\n")}

## About

${about.join("\n\n")}

## Experience

${experience
  .flatMap((co) =>
    co.roles.map(
      (r) => `### ${r.title}, ${co.company}

${r.startLabel} to ${r.endLabel}. ${[co.employmentType.split(" · ")[0], co.location].filter(Boolean).join(", ")}.

${r.contributions.map((c) => `- ${c.heading ? `${c.heading}: ` : ""}${c.text}`).join("\n")}
- Technologies: ${r.technologies.join(", ")}`,
    ),
  )
  .join("\n\n")}

## Certifications

${certifications.map(credential).join("\n")}

## Courses and assessments

${courses.map(credential).join("\n")}

## Skills

${skillGroups.map((g) => `- ${g.name}: ${g.skills.join(", ")}`).join("\n")}
- Languages: ${languages.join(", ")}

## Education

${education.map((e) => `- ${e.degree}, ${e.school}, ${e.startLabel} to ${e.endLabel}`).join("\n")}
`;
}

const contactMarkdown = () => `# Contact ${profile.name}

${profile.openToWork}. Based in ${profile.location}.

- Email: ${profile.email}
- LinkedIn: ${profile.linkedInUrl}
- Resume (PDF): ${profile.siteUrl}${profile.resumePath}
`;

const aboutMarkdown = () => `# About ${profile.name}

Also known as ${profile.shortName}. Based in ${profile.location}.

${about.join("\n\n")}

## Work history

${experience.flatMap((co) => co.roles.map((r) => `- ${r.title}, ${co.company}, ${r.startLabel} to ${r.endLabel}`)).join("\n")}

## Education

${education.map((e) => `- ${e.degree}, ${e.school}, ${e.startLabel} to ${e.endLabel}`).join("\n")}

## Languages

${languages.join(", ")}
`;

const legalMarkdown = () => `# ${legal.title}

${legal.sections.map((s) => `## ${s.heading}\n\n${s.text}`).join("\n\n")}
`;

const roleMarkdown = (role: RolePage) => `# ${profile.name}, ${role.title}

${role.lead}

Related job titles: ${role.alsoCalled.join(", ")}

## Work

${role.work.map((w) => `- ${w.heading}: ${w.text} (${w.where})`).join("\n")}

## Tools

${role.tools.join(", ")}

Contact: ${profile.email} or ${profile.linkedInUrl}
`;

/** Markdown for every page, by path. "index" is the home page. */
export const markdownPages: Record<string, string> = {
  index: profileMarkdown(),
  about: aboutMarkdown(),
  contact: contactMarkdown(),
  legal: legalMarkdown(),
  ...Object.fromEntries(rolePages.map((r) => [r.slug, roleMarkdown(r)])),
};

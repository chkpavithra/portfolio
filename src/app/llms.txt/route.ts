import { about, certifications, courses, education, experience, languages, profile, skillGroups, type Credential } from "@/data/portfolio";
import { rolePages } from "@/data/rolePages";
import { alternateNames, roles, seoDescription } from "@/data/seo";

export const dynamic = "force-static";

// Plain-text profile for AI assistants and crawlers (https://llmstxt.org).
export function GET() {
  const credential = (c: Credential) =>
    `- ${c.verifyUrl ? `[${c.name}](${c.verifyUrl})` : c.name}, ${c.issuer}. ${[c.issuedLabel, c.expiresLabel].filter(Boolean).join(", ")}.`;

  const text = `# ${profile.name}

> ${seoDescription} ${profile.openToWork}.

Also written: ${alternateNames.join(", ")}

Roles: ${roles.join(", ")}

## Contact

- Email: ${profile.email}
- Website: ${profile.siteUrl}/
- Resume (PDF): ${profile.siteUrl}${profile.resumePath}
- LinkedIn: ${profile.linkedInUrl}
- About: ${profile.siteUrl}/about/
- Location: ${profile.location}

## Role pages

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
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

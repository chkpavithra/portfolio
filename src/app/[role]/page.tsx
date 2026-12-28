import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import DemoShowcase from "@/components/DemoShowcase";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import { credentials, profile } from "@/data/portfolio";
import { rolePages } from "@/data/rolePages";
import { rolePageJsonLd } from "@/data/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return rolePages.map((r) => ({ role: r.slug }));
}

type Props = { params: Promise<{ role: string }> };

const findRole = async (params: Props["params"]) => {
  const { role } = await params;
  return rolePages.find((r) => r.slug === role)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, metaTitle: title, description } = await findRole(params);
  const url = `/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url, types: { "text/markdown": `/md/${slug}.md` } },
    openGraph: {
      type: "website",
      url,
      siteName: profile.name,
      title,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, SharePoint & Power Platform Developer` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export default async function RolePageView({ params }: Props) {
  const role = await findRole(params);
  const proof = credentials.filter((c) => role.credentials.some((prefix) => c.name.startsWith(prefix)));

  return (
    <>
      <JsonLd data={rolePageJsonLd(role)} />
      <Nav />
      <main className="page" id="top">
        <section className="section role-top">
          <div className="section-inner">
            <p className="section-eyebrow">
              <a href="/">
                {profile.name} ({profile.shortName})
              </a>
            </p>
            <h1 className="role-title">{role.title}</h1>
            <p className="section-sub role-lead">{role.lead}</p>
            <p className="role-meta">
              <strong>{profile.yearsExperience}</strong> years of experience · {profile.location} · {profile.openToWork}
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="btn btn-outline btn-lg" href={profile.resumePath} download>
                Download résumé
              </a>
              <a className="btn btn-outline btn-lg" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="section-inner role-columns">
            <div>
              <h2>What I&apos;ve done</h2>
              {role.work.map((w) => (
                <article className="role-work" key={w.heading}>
                  <h3>{w.heading}</h3>
                  <p>{w.text}</p>
                  <p className="role-where">{w.where}</p>
                </article>
              ))}
            </div>
            <div>
              <h2>Certified in</h2>
              <ul className="role-certs">
                {proof.map((c) => (
                  <li key={c.name}>
                    {c.verifyUrl ? (
                      <a href={c.verifyUrl} target="_blank" rel="noreferrer">
                        {c.name}
                      </a>
                    ) : (
                      c.name
                    )}
                    <span>
                      {c.issuer} · {c.issuedLabel}
                    </span>
                  </li>
                ))}
              </ul>
              <h2>Tools</h2>
              <ul className="chip-row">
                {role.tools.map((t) => (
                  <li className="chip" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
              <h2>Related job titles</h2>
              <p>{role.alsoCalled.join(", ")}</p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner">
            <h2 className="section-title">{role.demos.length > 1 ? "Sample projects" : "Sample project"}</h2>
            <p className="section-sub">Client work is confidential, so names and numbers here are made up.</p>
            <DemoShowcase ids={role.demos} />
            <h2>More of my work</h2>
            <ul className="role-links">
              {rolePages
                .filter((r) => r.slug !== role.slug)
                .map((r) => (
                  <li key={r.slug}>
                    <a href={`/${r.slug}/`}>{r.title}</a>
                  </li>
                ))}
              <li>
                <a href="/#credentials">All experience and certifications</a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

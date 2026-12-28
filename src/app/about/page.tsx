import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import { about, education, experience, languages, profile } from "@/data/portfolio";
import { rolePages } from "@/data/rolePages";
import { aboutJsonLd, aboutSeo } from "@/data/seo";

const { title, description } = aboutSeo;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/", types: { "text/markdown": "/md/about.md" } },
  openGraph: {
    type: "profile",
    url: "/about/",
    siteName: profile.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd} />
      <Nav />
      <main className="page" id="top">
        <section className="section role-top">
          <div className="section-inner about-top">
            <div>
              <h1 className="role-title">About {profile.name}</h1>
              <p className="hero-alias">Also known as {profile.shortName}</p>
              {about.map((text) => (
                <p className="about-text" key={text}>
                  {text}
                </p>
              ))}
              <div className="hero-ctas">
                <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <a className="btn btn-outline btn-lg" href={profile.resumePath} download>
                  Download résumé
                </a>
              </div>
            </div>
            <img
              src="/profile.jpg"
              alt={`${profile.name} (${profile.shortName})`}
              width={480}
              height={480}
              className="about-photo"
            />
          </div>
        </section>

        <section className="section section-alt">
          <div className="section-inner role-columns">
            <div>
              <h2>Where I&apos;ve worked</h2>
              {experience.flatMap((co) =>
                co.roles.map((r) => (
                  <article className="role-work" key={co.company + r.title}>
                    <h3>{r.title}</h3>
                    <p>{co.company}</p>
                    <p className="role-where">
                      {r.startLabel} to {r.endLabel}
                    </p>
                  </article>
                )),
              )}
            </div>
            <div>
              <h2>Based in</h2>
              <p>{profile.location}</p>
              <h2>Education</h2>
              <ul className="role-certs">
                {education.map((e) => (
                  <li key={e.school}>
                    {e.degree}
                    <span>
                      {e.school} · {e.startLabel} to {e.endLabel}
                    </span>
                  </li>
                ))}
              </ul>
              <h2>Languages</h2>
              <p>{languages.join(", ")}</p>
              <h2>Find me on</h2>
              <ul className="role-certs">
                <li>
                  <a href={profile.linkedInUrl} target="_blank" rel="me noreferrer">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner">
            <h2>See my work</h2>
            <ul className="role-links">
              {rolePages.map((r) => (
                <li key={r.slug}>
                  <a href={`/${r.slug}/`}>{r.title}</a>
                </li>
              ))}
              <li>
                <a href="/#projects">Sample projects</a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

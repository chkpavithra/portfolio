import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import Nav from "@/components/Nav";
import { profile } from "@/data/portfolio";

const title = `Contact ${profile.name} | SharePoint & Power Platform Developer`;
const description = `Email or message ${profile.name} about SharePoint, Power Platform and Copilot Studio roles. Open to work in the United States and remote.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/", types: { "text/markdown": "/md/contact.md" } },
  openGraph: { type: "website", url: "/contact/", siteName: profile.name, title, description, images: ["/og.png"] },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="page" id="top">
        <section className="section role-top">
          <div className="section-inner">
            <h1 className="role-title">Contact {profile.name}</h1>
            <p className="section-sub role-lead">
              Have a SharePoint, Power Platform or Copilot Studio role or project? Send me an email or a LinkedIn message.
            </p>
            <p className="role-meta">
              {profile.location} · {profile.openToWork}
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="btn btn-outline btn-lg" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                Message on LinkedIn
              </a>
              <a className="btn btn-outline btn-lg" href={profile.resumePath} download>
                Download résumé
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

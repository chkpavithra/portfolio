import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import Nav from "@/components/Nav";
import { legal } from "@/data/legal";
import { profile } from "@/data/portfolio";

const { metaTitle: title, description } = legal;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/legal/", types: { "text/markdown": "/md/legal.md" } },
  openGraph: { type: "website", url: "/legal/", siteName: profile.name, title, description, images: ["/og.png"] },
};

export default function LegalPage() {
  return (
    <>
      <Nav />
      <main className="page" id="top">
        <section className="section role-top">
          <div className="section-inner legal-text">
            <h1 className="role-title">{legal.title}</h1>
            {legal.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.text}</p>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

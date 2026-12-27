import type { Metadata } from "next";
import "./globals.css";
import { coreSkills, profile } from "@/data/portfolio";

const title = `${profile.name} — SharePoint & Power Platform Developer`;
const description =
  "SharePoint and Power Platform developer with 8+ years of experience in SPFx, Power Apps, Power Automate, Dataverse, SharePoint migration, and Copilot agents. Open to work in the United States or remote.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "SharePoint & Power Platform Developer",
  url: profile.siteUrl,
  image: `${profile.siteUrl}/profile.jpg`,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedInUrl],
  knowsAbout: coreSkills,
};

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

// Runs before first paint: applies the persisted theme choice, or the
// visitor's system preference (prefers-color-scheme) when no choice has
// been saved, by setting data-theme on <html>. Keeps the page from ever
// flashing the wrong theme on load.
const themeInitScript = `(function () {
  try {
    var saved = window.localStorage.getItem("theme");
    var theme =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

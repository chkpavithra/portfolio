import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { jsonLd, seoDescription as description, seoTitle as title } from "@/data/seo";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.siteUrl }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

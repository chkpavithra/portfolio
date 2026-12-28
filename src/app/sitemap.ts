import type { MetadataRoute } from "next";
import { profile } from "@/data/portfolio";
import { rolePages } from "@/data/rolePages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${profile.siteUrl}/`, lastModified, images: [`${profile.siteUrl}/profile.jpg`] },
    { url: `${profile.siteUrl}/about/`, lastModified, images: [`${profile.siteUrl}/profile.jpg`] },
    { url: `${profile.siteUrl}/contact/`, lastModified },
    { url: `${profile.siteUrl}/legal/`, lastModified },
    ...rolePages.map((r) => ({ url: `${profile.siteUrl}/${r.slug}/`, lastModified })),
  ];
}

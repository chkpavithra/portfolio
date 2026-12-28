import { profile } from "@/data/portfolio";

export const dynamic = "force-static";

// Content signals (https://contentsignals.org): people and AI assistants may find and quote the
// site, which is the point of a portfolio, but it is not offered as training data.
export function GET() {
  return new Response(
    `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${profile.siteUrl}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}

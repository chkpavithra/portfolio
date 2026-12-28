import { profileMarkdown } from "@/data/markdown";

export const dynamic = "force-static";

// Plain-text profile for AI assistants and crawlers (https://llmstxt.org).
export function GET() {
  return new Response(profileMarkdown(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

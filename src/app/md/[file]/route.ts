import { markdownPages } from "@/data/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(markdownPages).map((name) => ({ file: `${name}.md` }));
}

// Markdown copy of each page. .htaccess serves these when a client asks for text/markdown,
// and mcp.php reads them to answer agents.
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(markdownPages[file.replace(/\.md$/, "")], {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

import { site } from "../site";
const docs = import.meta.glob("./*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
export async function GET({ site: base }: { site: URL }) {
  const intro = await (await import("./llms.txt")).GET({ site: base }).text();
  const body = Object.entries(docs).map(([f, t]) => `\n\n---\nSource: ${new URL(f.slice(1, -3), base).href}\n\n${t.replace(/^---[\s\S]*?---\n/, "")}`).join("");
  return new Response(`${intro}${body}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

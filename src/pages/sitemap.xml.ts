import { site } from "../site";
const pages = ["/", "/compare", "/support", "/privacy", "/terms", "/delete-account", "/llms.txt", "/llms-full.txt"];
export function GET({ site: base }: { site: URL }) {
  const urls = pages.map((p) => `<url><loc>${new URL(p, base).href}</loc><lastmod>${site.updated}</lastmod></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "Content-Type": "application/xml" } });
}

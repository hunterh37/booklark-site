import { site } from "../site";
import { posts } from "../data/posts";
import { listen } from "../data/listen";
import { guides } from "../data/guides";
import { tools } from "../data/tools";
const pages = ["/", "/compare", "/support", "/privacy", "/terms", "/delete-account", "/blog", "/listen", "/guides", "/tools", ...tools.map((t) => `/tools/${t.slug}`), ...guides.map((g) => `/${g.slug}`), ...posts.map((p) => `/blog/${p.slug}`), ...listen.map((l) => `/listen/${l.slug}`)];
export function GET({ site: base }: { site: URL }) {
  const urls = pages.map((p) => `<url><loc>${new URL(p, base).href}</loc><lastmod>${site.updated}</lastmod></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "Content-Type": "application/xml" } });
}

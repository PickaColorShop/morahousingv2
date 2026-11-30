import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { routes, routeMeta, resourcePath, type Lang } from '@/i18n/routes';
import { slugOf } from '@/lib/articles';

/** Sitemap with hreflang alternates (en, es, x-default) for every page and translated article. */
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const today = new Date().toISOString().slice(0, 10);
  type Entry = { alts: Partial<Record<Lang, string>>; priority: number; changefreq: string; lastmod: string };
  const entries: Entry[] = Object.entries(routes).map(([key, alts]) => ({ alts, ...routeMeta[key as keyof typeof routes], lastmod: today }));

  const articles = await getCollection('articles', (a) => !a.data.draft);
  const byKey = new Map<string, Entry>();
  for (const a of articles) {
    const e = byKey.get(a.data.translationKey) ?? { alts: {}, priority: 0.6, changefreq: 'monthly', lastmod: (a.data.updated ?? a.data.date).toISOString().slice(0, 10) };
    e.alts[a.data.lang] = resourcePath(a.data.lang, slugOf(a));
    byKey.set(a.data.translationKey, e);
  }
  entries.push(...byKey.values());

  const urls = entries.flatMap((e) => {
    const langs = Object.keys(e.alts) as Lang[];
    const links = langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(e.alts[l]!)}"/>`);
    if (e.alts.en) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(e.alts.en)}"/>`);
    return langs.map((l) => `  <url>\n    <loc>${abs(e.alts[l]!)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority.toFixed(1)}</priority>\n${langs.length > 1 ? links.join('\n') + '\n' : ''}  </url>`);
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

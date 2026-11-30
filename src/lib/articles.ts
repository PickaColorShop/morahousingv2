import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/routes';
import { resourcePath, routes } from '@/i18n/routes';

export type Article = CollectionEntry<'articles'>;
/** File name without the language folder = URL slug. */
export const slugOf = (a: Article) => a.id.split('/').pop()!;

export async function articlesFor(lang: Lang) {
  const all = await getCollection('articles', (a) => !a.data.draft && a.data.lang === lang);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Alternate URLs for an article; falls back to the other language's Resources index if no translation exists. */
export async function alternatesFor(a: Article): Promise<Record<Lang, string>> {
  const all = await getCollection('articles', (x) => !x.data.draft && x.data.translationKey === a.data.translationKey);
  const out = { en: routes.resources.en, es: routes.resources.es } as Record<Lang, string>;
  for (const x of all) out[x.data.lang] = resourcePath(x.data.lang, slugOf(x));
  return out;
}

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-PR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

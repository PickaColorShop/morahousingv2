export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/**
 * Single source of truth for every translated URL.
 * The language toggle, hreflang tags, canonical URLs and sitemap.xml are all generated from this map.
 * Adding a page = add one entry here + one thin file in src/pages (EN) and src/pages/es (ES).
 */
export const routes = {
  home: { en: '/', es: '/es/' },
  about: { en: '/about/', es: '/es/nosotros/' },
  services: { en: '/services/', es: '/es/servicios/' },
  certifications: { en: '/certifications/', es: '/es/certificaciones/' },
  residents: { en: '/residents/', es: '/es/residentes/' },
  contact: { en: '/contact/', es: '/es/contacto/' },
  faq: { en: '/faq/', es: '/es/preguntas-frecuentes/' },
  resources: { en: '/resources/', es: '/es/recursos/' },
  careers: { en: '/careers/', es: '/es/empleos/' },
  privacy: { en: '/privacy-policy/', es: '/es/politica-de-privacidad/' },
  fairHousing: { en: '/fair-housing/', es: '/es/vivienda-justa/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Sitemap priority / change frequency per page. */
export const routeMeta: Record<RouteKey, { priority: number; changefreq: 'weekly' | 'monthly' | 'yearly' }> = {
  home: { priority: 1.0, changefreq: 'monthly' },
  services: { priority: 0.9, changefreq: 'monthly' },
  contact: { priority: 0.9, changefreq: 'yearly' },
  about: { priority: 0.8, changefreq: 'yearly' },
  certifications: { priority: 0.8, changefreq: 'yearly' },
  residents: { priority: 0.8, changefreq: 'monthly' },
  faq: { priority: 0.7, changefreq: 'monthly' },
  resources: { priority: 0.7, changefreq: 'weekly' },
  careers: { priority: 0.5, changefreq: 'monthly' },
  privacy: { priority: 0.2, changefreq: 'yearly' },
  fairHousing: { priority: 0.4, changefreq: 'yearly' },
};

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');
export const resourcePath = (lang: Lang, slug: string) => `${routes.resources[lang]}${slug}/`;

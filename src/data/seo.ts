// Structured data (schema.org JSON-LD) shared by every page.
// Entities reference each other by @id so search engines and LLMs see one
// agency, one guide and one website instead of loose copies on each page.
import type { Excursion } from './excursions';
import { slugOf } from './excursions';
import { TRIPADVISOR } from './reviews';
import { ROUTES, SITE } from './site';
import type { Locale } from './ui';

type Json = Record<string, unknown>;

const abs = (path: string) => new URL(path, SITE.url).href;
const LANG = { es: 'es-AR', en: 'en' } as const;

export const IDS = {
  agency: abs('/#agency'),
  website: abs('/#website'),
  guide: abs('/sobre-josefina/#josefina'),
  cofounder: abs('/sobre-josefina/#maximiliano'),
};

const CONTEXT = 'https://schema.org';

// References carry type and name, not just the @id: a crawler that reads a single
// page can't follow an @id defined on another one.
export const REFS = {
  agency: { '@type': 'TravelAgency', '@id': IDS.agency, name: SITE.name, url: SITE.url },
  website: { '@type': 'WebSite', '@id': IDS.website, name: SITE.name, url: SITE.url },
  guide: { '@type': 'Person', '@id': IDS.guide, name: SITE.guide, url: abs(ROUTES.about.es) },
  cofounder: { '@type': 'Person', '@id': IDS.cofounder, name: 'Maximiliano Morales' },
};

export function agencyJsonLd(): Json {
  return {
    '@context': CONTEXT,
    '@type': 'TravelAgency',
    '@id': IDS.agency,
    name: SITE.name,
    url: SITE.url,
    logo: abs('/apple-touch-icon.png'),
    image: abs('/og-default.jpg'),
    email: SITE.email,
    telephone: `+${SITE.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    areaServed: [
      { '@type': 'Place', name: 'Caviahue, Neuquén, Argentina' },
      { '@type': 'Place', name: 'Copahue, Neuquén, Argentina' },
    ],
    knowsLanguage: ['es', 'en'],
    founder: [REFS.guide, REFS.cofounder],
    sameAs: [SITE.instagramUrl, SITE.agencyUrl, TRIPADVISOR.url],
  };
}

export function websiteJsonLd(locale: Locale): Json {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': IDS.website,
    name: SITE.name,
    url: SITE.url,
    inLanguage: ['es-AR', 'en'],
    publisher: REFS.agency,
    ...(locale === 'en' ? { alternateName: 'Trekking Caviahue · Guided hikes in Patagonia' } : {}),
  };
}

export function peopleJsonLd(locale: Locale): Json[] {
  const es = locale === 'es';
  return [
    {
      '@context': CONTEXT,
      '@type': 'Person',
      '@id': IDS.guide,
      name: SITE.guide,
      jobTitle: es ? 'Guía de montaña' : 'Mountain guide',
      worksFor: REFS.agency,
      homeLocation: { '@type': 'Place', name: 'Caviahue, Neuquén, Argentina' },
      sameAs: [SITE.instagramUrl],
    },
    {
      '@context': CONTEXT,
      '@type': 'Person',
      '@id': IDS.cofounder,
      name: 'Maximiliano Morales',
      jobTitle: es ? 'Cofundador' : 'Co-founder',
      worksFor: REFS.agency,
    },
  ];
}

export function destinationJsonLd(place: 'caviahue' | 'copahue', locale: Locale, description: string): Json {
  return {
    '@context': CONTEXT,
    '@type': 'TouristDestination',
    name: place === 'caviahue' ? 'Caviahue' : 'Copahue',
    description,
    url: abs(ROUTES[place][locale]),
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Neuquén, Argentina' },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function tripJsonLd(entry: Excursion, locale: Locale, imagePath?: string): Json {
  const url = abs(ROUTES.excursion(slugOf(entry))[locale]);
  const winter = entry.data.season.includes('invierno');
  return {
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    name: entry.data.title,
    description: entry.data.summary,
    url,
    ...(imagePath ? { image: abs(imagePath) } : {}),
    inLanguage: LANG[locale],
    touristType: winter
      ? locale === 'es' ? ['Turismo de invierno', 'Raquetas de nieve'] : ['Winter travellers', 'Snowshoeing']
      : locale === 'es' ? ['Trekking', 'Turismo de montaña'] : ['Trekkers', 'Mountain travellers'],
    provider: REFS.agency,
  };
}

export function excursionPageJsonLd(entry: Excursion, locale: Locale, imagePath: string): Json[] {
  const es = locale === 'es';
  return [
    { '@context': CONTEXT, ...tripJsonLd(entry, locale, imagePath) },
    breadcrumbJsonLd([
      { name: SITE.name, path: ROUTES.home[locale] },
      { name: es ? 'Excursiones' : 'Excursions', path: ROUTES.excursions[locale] },
      { name: entry.data.title, path: ROUTES.excursion(slugOf(entry))[locale] },
    ]),
  ];
}

export function tripListJsonLd(entries: Excursion[], locale: Locale, name: string): Json {
  return {
    '@context': CONTEXT,
    '@type': 'ItemList',
    name,
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: tripJsonLd(entry, locale),
    })),
  };
}

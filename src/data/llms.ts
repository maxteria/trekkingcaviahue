// Plain-text views of the site for LLMs (llms.txt convention: https://llmstxt.org).
// Built from the same content collections as the pages, so they never drift.
import { ABOUT } from './about';
import { CAVIAHUE } from './caviahue';
import { COPAHUE } from './copahue';
import { getExcursions, seasonKey, slugOf, type Excursion } from './excursions';
import { TRIPADVISOR } from './reviews';
import { GEOTOURISM, GEOTOURISM_VISIBLE } from './geotourism';
import { ROUTES, SITE } from './site';
import { t, type Locale } from './ui';

const abs = (path: string) => new URL(path, SITE.url).href;

function facts(entry: Excursion, locale: Locale): string {
  const ui = t(locale);
  const d = entry.data;
  const es = locale === 'es';
  const parts = [
    `${ui.season.label}: ${ui.season[seasonKey(d.season)]}`,
    `${ui.difficulty.label}: ${ui.difficulty[d.difficulty]}`,
    `${es ? 'Duración' : 'Duration'}: ${d.durationHours} h`,
  ];
  if (d.distanceKm) parts.push(`${es ? 'Distancia' : 'Distance'}: ${d.distanceKm} km`);
  if (d.elevationGainM) parts.push(`${es ? 'Desnivel' : 'Elevation gain'}: +${d.elevationGainM} m`);
  if (d.maxAltitudeM) parts.push(`${es ? 'Altura máxima' : 'Max altitude'}: ${d.maxAltitudeM} m`);
  return parts.join(' · ');
}

function contact(locale: Locale): string {
  const es = locale === 'es';
  return [
    `- WhatsApp: ${SITE.whatsappDisplay} (https://wa.me/${SITE.whatsapp})`,
    `- Email: ${SITE.email}`,
    `- Instagram: ${SITE.instagramUrl}`,
    `- TripAdvisor: ${TRIPADVISOR.rating},0 / 5 (${TRIPADVISOR.count} ${es ? 'opiniones' : 'reviews'}) ${TRIPADVISOR.url}`,
  ].join('\n');
}

export async function llmsIndex(): Promise<string> {
  const es = await getExcursions('es');
  const en = await getExcursions('en');
  const ui = t('es');
  const bySeason = (key: 'verano' | 'invierno' | 'todo') =>
    es
      .filter((entry) => seasonKey(entry.data.season) === key)
      .map((entry) => `- [${entry.data.title}](${abs(ROUTES.excursion(slugOf(entry)).es)}): ${entry.data.summary} (${facts(entry, 'es')})`)
      .join('\n');

  const sections = (['verano', 'invierno', 'todo'] as const)
    .map((key) => ({ key, list: bySeason(key) }))
    .filter((section) => section.list)
    .map((section) => `## Excursiones · ${ui.season[section.key]}\n\n${section.list}`);

  return `# ${SITE.name}

> ${ui.meta.home.description} Guía: ${SITE.guide}, guía de montaña que vive en Caviahue (Neuquén, Patagonia argentina) hace 24 años. Las consultas y reservas se hacen por WhatsApp; el precio se informa a pedido.

${ABOUT.es.intro.join('\n\n')}

## Contacto

${contact('es')}

${sections.join('\n\n')}

## Sobre nosotros

- [${ui.meta.about.title}](${abs(ROUTES.about.es)}): ${ui.meta.about.description}
- [Qué hacer en Caviahue](${abs(ROUTES.caviahue.es)}): ${CAVIAHUE.es.meta.description}
- [${COPAHUE.es.title}](${abs(ROUTES.copahue.es)}): ${COPAHUE.es.meta.description}
${GEOTOURISM_VISIBLE ? `- [${GEOTOURISM.es.title}](${abs(ROUTES.geotourism.es)}): ${GEOTOURISM.es.meta.description}\n` : ''}- [Catálogo completo](${abs(ROUTES.excursions.es)}): ${ui.meta.catalog.description}

## English

- [Home in English](${abs(ROUTES.home.en)}): ${t('en').meta.home.description}
${en.map((entry) => `- [${entry.data.title}](${abs(ROUTES.excursion(slugOf(entry)).en)})`).join('\n')}

## Optional

- [Todas las fichas completas en texto](${abs('/llms-full.txt')})
`;
}

export async function llmsFull(): Promise<string> {
  const blocks: string[] = [];
  for (const locale of ['es', 'en'] as const) {
    const ui = t(locale);
    const excursions = await getExcursions(locale);
    const about = ABOUT[locale];
    const place = CAVIAHUE[locale];
    const copahue = COPAHUE[locale];
    const es = locale === 'es';
    blocks.push(`# ${SITE.name} · ${es ? 'Español' : 'English'}

> ${ui.meta.home.description}

## ${ui.meta.about.title}

${abs(ROUTES.about[locale])}

${about.intro.join('\n\n')}

${about.sections.map((section) => `### ${section.title}\n\n${section.body}`).join('\n\n')}

### ${about.partner.name} · ${about.partner.role}

${about.partner.bio.join('\n\n')}

## ${place.title}

${abs(ROUTES.caviahue[locale])}

${[place.lead, ...place.intro].join('\n\n')}

${place.blocks.map((block) => `### ${block.title}\n\n${block.body.join('\n\n')}`).join('\n\n')}

### ${place.meaning.title}

${place.meaning.body}

## ${copahue.title}

${abs(ROUTES.copahue[locale])}

${[copahue.lead, ...copahue.intro].join('\n\n')}

### ${copahue.compare.title}

${[copahue.compare.body, ...copahue.compare.places.map((item) => `${item.name}: ${item.body}`)].join('\n\n')}

${copahue.blocks.map((block) => `### ${block.title}\n\n${block.body.join('\n\n')}`).join('\n\n')}

### ${copahue.tips.title}

${copahue.tips.items.map((item) => `- ${item.title}: ${item.body}`).join('\n')}

### ${copahue.meaning.title}

${copahue.meaning.body}

## ${es ? 'Contacto' : 'Contact'}

${contact(locale)}

${excursions
  .map((entry) => {
    const d = entry.data;
    const lines = [
      `## ${d.title}`,
      abs(ROUTES.excursion(slugOf(entry))[locale]),
      facts(entry, locale),
      d.summary,
    ];
    if (d.meetingPoint) lines.push(`${es ? 'Punto de encuentro' : 'Meeting point'}: ${d.meetingPoint}`);
    if (d.includes.length) lines.push(`${es ? 'Incluye' : 'Includes'}: ${d.includes.join('; ')}`);
    if (d.bring.length) lines.push(`${es ? 'Qué llevar' : 'What to bring'}: ${d.bring.join('; ')}`);
    if (entry.body?.trim()) lines.push(entry.body.trim());
    return lines.join('\n\n');
  })
  .join('\n\n')}`);
  }
  return blocks.join('\n\n---\n\n') + '\n';
}

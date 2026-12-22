// Page guests open after the trip, usually by scanning the QR code: /gracias/
// How to add a shop or a review link: docs/pagina-gracias.md
import type { ImageMetadata } from 'astro';
import valkiriasLogo from '../assets/partners/valkirias.png';
import { TRIPADVISOR } from './reviews';
import { SITE } from './site';
import type { Locale } from './ui';

type Localized = Record<Locale, string>;

/** Places where guests can leave a review. */
export const REVIEW_LINKS: { name: string; url: string }[] = [
  // From the Google business profile, "Pedir opiniones".
  { name: 'Google', url: 'https://g.page/r/CfF2gkrOLz9TEBM/review' },
  { name: 'TripAdvisor', url: TRIPADVISOR.url },
];

export interface Partner {
  name: string;
  /** Shown on a white tile, so logos with a white background work in dark mode. */
  logo?: ImageMetadata;
  discount: Localized;
  description: Localized;
  /** Conditions agreed with the shop: days, minimum spend, end date. */
  conditions?: Localized;
  /** Menu, Instagram, map or website of the shop. */
  link?: { url: string; label: Localized };
}

/**
 * Shops that offer a discount. It must never depend on leaving a review: Google and
 * TripAdvisor forbid rewarding them, and could penalise the profile.
 */
export const PARTNERS: Partner[] = [
  {
    name: 'Valkiria’s',
    logo: valkiriasLogo,
    discount: { es: '10% de descuento', en: '10% off' },
    description: {
      es: 'Hamburguesería en Caviahue, cofundada por Josefina y Maxi.',
      en: 'Burger joint in Caviahue, co-founded by Josefina and Maxi.',
    },
    link: {
      url: 'https://menu.fu.do/lasvalkirias/qr-menu',
      label: { es: 'Ver el menú', en: 'See the menu' },
    },
  },
];

export const THANKS = {
  es: {
    meta: {
      title: 'Gracias por venir',
      description: 'Dejá tu opinión sobre la excursión y mirá los descuentos en locales amigos de Caviahue.',
    },
    title: '¿Cómo estuvo la excursión?',
    lead: 'Gracias por caminar con Trekking Caviahue.',
    reviews: {
      title: 'Dejá tu opinión',
      body: 'Contá cómo la pasaste, con tus palabras. Ayuda a otras personas a elegir su salida.',
      cta: (name: string) => `Opinar en ${name}`,
      instagram: `Seguinos en Instagram: @${SITE.instagram}`,
    },
    partners: {
      title: 'Descuentos en locales amigos',
      body: 'Por haber hecho la excursión, mostrá esta pantalla en el local antes de pagar.',
    },
    share: {
      title: 'Compartila con tu grupo',
      body: 'Escaneá el código con la cámara del celular para abrir esta página.',
      qrLabel: 'Código QR que abre esta página',
    },
  },
  en: {
    meta: {
      title: 'Thank you for coming',
      description: 'Leave a review of your trip and see the discounts at partner shops in Caviahue.',
    },
    title: 'How was your trip?',
    lead: 'Thank you for hiking with Trekking Caviahue.',
    reviews: {
      title: 'Leave a review',
      body: 'Tell us how it went, in your own words. It helps other people choose their trip.',
      cta: (name: string) => `Review us on ${name}`,
      instagram: `Follow us on Instagram: @${SITE.instagram}`,
    },
    partners: {
      title: 'Discounts at partner shops',
      body: 'Because you joined a trip, show this screen at the shop before you pay.',
    },
    share: {
      title: 'Share it with your group',
      body: 'Scan the code with your phone camera to open this page.',
      qrLabel: 'QR code that opens this page',
    },
  },
} as const;

// Page guests open after the trip, usually by scanning the QR code: /gracias/
// Josefina speaks in the first person here; WhatsApp messages are written by the guest.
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
      es: 'La hamburguesería que fundé con Maxi en Caviahue.',
      en: 'The burger joint I founded with Maxi in Caviahue.',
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
      description: 'Dejame tu opinión sobre la excursión, mandame tus fotos y mirá los descuentos en locales amigos de Caviahue.',
    },
    title: '¿Cómo estuvo la excursión?',
    lead: 'Gracias por caminar conmigo.',
    portraitAlt: 'Josefina sonriendo a cámara, con una botella de agua en la mano, frente a unas formaciones de piedra clara',
    reviews: {
      title: 'Dejame tu opinión',
      body: 'Contá cómo la pasaste, con tus palabras. A mí me ayuda mucho, y a otras personas a elegir su salida.',
      cta: (name: string) => `Opinar en ${name}`,
      instagram: `Seguime en Instagram: @${SITE.instagram}`,
      improve: '¿Algo para mejorar? Contame',
      improveMessage: 'Hola Jose! Hice una excursión con vos y quería contarte algo para mejorar: ',
    },
    photos: {
      title: 'Mandame tus fotos',
      body: 'Si sacaste fotos, me gustaría verlas. El mensaje incluye tu permiso para publicarlas en mis redes y en este sitio. Si no querés, borrá esa parte.',
      cta: 'Mandar fotos por WhatsApp',
      message: 'Hola Jose! Te mando mis fotos de la excursión. Podés compartirlas en tus redes y en el sitio.',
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
      description: 'Leave me a review of your trip, send me your photos and see the discounts at partner shops in Caviahue.',
    },
    title: 'How was your trip?',
    lead: 'Thank you for hiking with me.',
    portraitAlt: 'Josefina smiling at the camera, holding a water bottle, in front of pale rock formations',
    reviews: {
      title: 'Leave me a review',
      body: 'Say how it went, in your own words. It helps me a lot, and it helps other people choose their trip.',
      cta: (name: string) => `Review on ${name}`,
      instagram: `Follow me on Instagram: @${SITE.instagram}`,
      improve: 'Anything I could do better? Tell me',
      improveMessage: 'Hi Jose! I joined one of your trips and wanted to tell you something you could improve: ',
    },
    photos: {
      title: 'Send me your photos',
      body: 'If you took photos, I would like to see them. The message includes your permission to post them on my social media and on this site. If you would rather not, delete that part.',
      cta: 'Send photos on WhatsApp',
      message: 'Hi Jose! Here are my photos of the trip. You can share them on your social media and on the site.',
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

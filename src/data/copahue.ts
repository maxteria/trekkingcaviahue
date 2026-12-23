// Destination page for Copahue. First-person lines are Josefina's own, from the old WordPress text.
// Keep yearly dates and prices of the thermal complex out: they change every season.
import type { ImageMetadata } from 'astro';
import type { Locale } from './ui';

import crater from '../assets/uploads/2021/11/trekking-crater-volcan-copahue-09.jpeg';
import steam from '../assets/uploads/2022/07/las-maquinas-raquetas-02.jpg';
import summit from '../assets/uploads/2021/12/cumbre-volcan-copahue.jpg';
import bath from '../assets/uploads/2022/07/las-maquinas-raquetas-01.jpg';

type Block = {
  id: string;
  title: string;
  body: string[];
  image: ImageMetadata;
  alt: string;
  /** Slugs of the excursions to link, in order. */
  excursions: string[];
};

type Copy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  intro: string[];
  heroAlt: string;
  compare: { title: string; body: string; places: { name: string; body: string }[]; link: string };
  linksTitle: string;
  blocks: Block[];
  tips: { title: string; items: { title: string; body: string }[]; volcanoLink: string };
  meaning: { title: string; body: string };
  closing: { title: string; body: string; cta: string; whatsapp: string; message: string };
};

export const COPAHUE_HERO = crater;
export const VOLCANO_STATUS_URL = 'https://oavv.segemar.gob.ar/';

export const COPAHUE: Record<Locale, Copy> = {
  es: {
    meta: {
      title: 'Termas de Copahue, volcán y qué hacer',
      description:
        'Qué hacer en Copahue, Neuquén: las termas, el trekking al cráter del volcán y Las Máquinas en invierno. Cómo es el lugar, cuándo ir y qué saber antes.',
    },
    eyebrow: 'El lugar',
    title: 'Copahue: termas, volcán y qué hacer',
    lead: 'Una villa termal a unos 2.000 metros de altura, al pie de un volcán activo.',
    intro: [
      'En Copahue la tierra emana vapor. Hay fumarolas, barro volcánico y lagunas de agua caliente, y por encima de todo, el volcán que le da el nombre.',
      'Está en el norte de Neuquén, en plena cordillera, a unos 18 kilómetros de Caviahue. Mucha gente viene por las termas. Otra, a caminar hasta el cráter. Lo lindo es que se pueden hacer las dos cosas.',
    ],
    heroAlt: 'Dos caminantes en el borde del cráter del Volcán Copahue, con una gran columna de vapor detrás',
    compare: {
      title: 'Caviahue y Copahue, ¿es lo mismo?',
      body: 'No. Son dos pueblos vecinos, separados por unos 18 kilómetros de ruta, y conviene conocer los dos.',
      places: [
        {
          name: 'Caviahue',
          body: 'El pueblo a orillas del lago, entre araucarias. Tiene vida todo el año y en invierno es un centro de esquí.',
        },
        {
          name: 'Copahue',
          body: 'La villa termal, más arriba y al lado del volcán. Se mueve en la temporada de verano; en invierno queda bajo la nieve.',
        },
      ],
      link: 'Qué hacer en Caviahue',
    },
    linksTitle: 'Para hacerlo con guía',
    blocks: [
      {
        id: 'termas',
        title: 'Las termas de Copahue',
        body: [
          'Las mejores termas del mundo. Por ahí exageré, pero te juro que sí.',
          'En el complejo termal se usan las aguas, los fangos, las algas y los vapores que salen de la propia montaña. También hay lagunas para bañarse, como la Laguna Verde y la Laguna del Chancho.',
          'Lo que realmente me fascina es bañarme a cielo abierto, en pleno invierno.',
        ],
        image: steam,
        alt: 'Vapor sobre el agua termal de Las Máquinas, con una casilla de madera y paredes de nieve alrededor',
        excursions: [],
      },
      {
        id: 'volcan',
        title: 'El Volcán Copahue',
        body: [
          'Es un volcán activo, en el límite con Chile. Se puede caminar hasta el borde del cráter, a 2.750 metros, entre ceniza, azufre y vapor, o seguir hasta la cumbre, a 2.958 metros, junto al hito fronterizo.',
          'Las dos son salidas de verano y exigentes: hay que estar acostumbrado a caminar largo. El traslado está incluido, tanto si te alojás en Copahue como en Caviahue.',
        ],
        image: summit,
        alt: 'El cráter del Volcán Copahue visto desde la cumbre, con un volcán nevado en el horizonte',
        excursions: ['trekking-volcan-copahue', 'ascenso-cumbre-volcan-copahue'],
      },
      {
        id: 'invierno',
        title: 'Copahue en invierno: Las Máquinas',
        body: [
          'En invierno la nieve suele cortar el acceso y la villa queda en silencio. Pero el agua caliente sigue ahí.',
          'A Las Máquinas llegamos con raquetas, después de varias horas por la montaña nevada. El premio es meterse en el agua termal con nieve alrededor. Es una salida exigente, para gente con buen estado físico.',
        ],
        image: bath,
        alt: 'Grupo sonriente con barro termal en la cara, bañándose en las termas de Las Máquinas con nieve alrededor',
        excursions: ['las-maquinas-en-invierno'],
      },
    ],
    tips: {
      title: 'Antes de ir a Copahue',
      items: [
        {
          title: 'Cuándo ir',
          body: 'La temporada termal suele arrancar entre fines de noviembre y principios de diciembre. Las fechas y tarifas cambian cada año: confirmalas con el complejo.',
        },
        {
          title: 'Consulta médica',
          body: 'Para usar las termas, el complejo suele pedir una consulta médica previa. Si tenés una condición de salud o estás embarazada, hablalo antes con tu médico.',
        },
        {
          title: 'Abrigo, también en verano',
          body: 'Estás a unos 2.000 metros, en plena cordillera. Llevá ropa en capas, campera y protector solar.',
        },
        {
          title: 'El volcán está activo',
          body: 'Su estado se monitorea en forma permanente y el acceso al cráter puede cambiar. Antes de subir, consultá el nivel de alerta oficial.',
        },
      ],
      volcanoLink: 'Observatorio Argentino de Vigilancia Volcánica',
    },
    meaning: {
      title: '¿Qué significa Copahue?',
      body: 'Viene del mapuche y hay muchas variantes de la traducción. A mí me gusta decir que es el «lugar de aguas calientes con azufre».',
    },
    closing: {
      title: '¿Vas a estar en Copahue?',
      body: 'Contale a Josefina qué días venís y cómo estás para caminar, y te dice qué salida te conviene.',
      cta: 'Ver todas las excursiones',
      whatsapp: 'Consultar por WhatsApp',
      message: 'Hola Josefina! Voy a estar en Copahue y quiero consultar por una excursión.',
    },
  },
  en: {
    meta: {
      title: 'Copahue, Argentina: hot springs and volcano',
      description:
        'What to do in Copahue, Patagonia: the hot springs, the hike to the volcano crater and Las Máquinas in winter. What it is like, when to go and what to know.',
    },
    eyebrow: 'The place',
    title: 'Copahue: hot springs, volcano and what to do',
    lead: 'A hot springs village at about 2,000 metres, at the foot of an active volcano.',
    intro: [
      'In Copahue the ground breathes steam. There are fumaroles, volcanic mud and warm lagoons, and above it all, the volcano that gives the place its name.',
      'It lies in the Andes of northern Neuquén, about 18 kilometres from Caviahue. Many people come for the hot springs. Others come to hike to the crater. The best part is that you can do both.',
    ],
    heroAlt: 'Two hikers on the rim of the Copahue Volcano crater, with a large column of steam behind them',
    compare: {
      title: 'Are Caviahue and Copahue the same place?',
      body: 'No. They are two neighbouring villages, about 18 kilometres apart by road, and both are worth a visit.',
      places: [
        {
          name: 'Caviahue',
          body: 'The village by the lake, among araucaria trees. It is lively all year round and becomes a ski resort in winter.',
        },
        {
          name: 'Copahue',
          body: 'The hot springs village, higher up and next to the volcano. It comes alive in the summer season; in winter it lies under the snow.',
        },
      ],
      link: 'What to do in Caviahue',
    },
    linksTitle: 'Do it with a guide',
    blocks: [
      {
        id: 'hot-springs',
        title: 'The Copahue hot springs',
        body: [
          'The best hot springs in the world. Maybe I am exaggerating, but I swear they are.',
          'The thermal complex uses the waters, mud, algae and steam that come from the mountain itself. There are also lagoons for bathing, such as Laguna Verde and Laguna del Chancho.',
          'What truly fascinates me is bathing in the open air in the middle of winter.',
        ],
        image: steam,
        alt: 'Steam over the thermal water at Las Máquinas, with a wooden hut and walls of snow around it',
        excursions: [],
      },
      {
        id: 'volcano',
        title: 'Copahue Volcano',
        body: [
          'It is an active volcano on the border with Chile. You can hike to the crater rim, at 2,750 metres, through ash, sulphur and steam, or continue to the summit, at 2,958 metres, next to the border marker.',
          'Both are demanding summer outings: you should be used to long walks. Transfers are included, whether you are staying in Copahue or in Caviahue.',
        ],
        image: summit,
        alt: 'The Copahue Volcano crater seen from the summit, with a snow-capped volcano on the horizon',
        excursions: ['trekking-volcan-copahue', 'ascenso-cumbre-volcan-copahue'],
      },
      {
        id: 'winter',
        title: 'Copahue in winter: Las Máquinas',
        body: [
          'In winter, snow usually cuts off the road and the village falls silent. But the hot water is still there.',
          'We reach Las Máquinas on snowshoes, after several hours across the snowy mountains. The reward is getting into the thermal water with snow all around. It is a demanding outing, for people in good physical shape.',
        ],
        image: bath,
        alt: 'Smiling group with thermal mud on their faces, bathing in the Las Máquinas hot springs surrounded by snow',
        excursions: ['las-maquinas-en-invierno'],
      },
    ],
    tips: {
      title: 'Before you go to Copahue',
      items: [
        {
          title: 'When to go',
          body: 'The hot springs season usually starts between late November and early December. Dates and prices change every year, so check them with the complex.',
        },
        {
          title: 'Medical check',
          body: 'The complex usually asks for a medical consultation before you use the hot springs. If you have a health condition or are pregnant, talk to your doctor first.',
        },
        {
          title: 'Warm clothes, even in summer',
          body: 'You will be at about 2,000 metres, high in the Andes. Bring layers, a jacket and sunscreen.',
        },
        {
          title: 'The volcano is active',
          body: 'It is monitored permanently and access to the crater can change. Check the official alert level before going up.',
        },
      ],
      volcanoLink: 'Argentine Volcano Observatory (in Spanish)',
    },
    meaning: {
      title: 'What does Copahue mean?',
      body: 'It comes from Mapuche, and there are many versions of the translation. I like to say it means “place of hot waters with sulphur”.',
    },
    closing: {
      title: 'Will you be in Copahue?',
      body: 'Tell Josefina which days you are coming and how used you are to walking, and she will suggest the right outing.',
      cta: 'See all excursions',
      whatsapp: 'Ask on WhatsApp',
      message: 'Hi Josefina! I will be in Copahue and would like to ask about an excursion.',
    },
  },
};

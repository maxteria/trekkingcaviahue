// Destination page recovered from the old WordPress /caviahue/ (Josefina's own text, tidied up).
import type { ImageMetadata } from 'astro';
import type { Locale } from './ui';

import salto from '../assets/uploads/2021/09/josefina-07.jpg';
import araucarias from '../assets/uploads/2022/07/laguna-escondida-raquetas-07.jpg';
import piramide from '../assets/uploads/2021/12/cerro-piramide-08.jpg';
import termas from '../assets/uploads/2022/07/las-maquinas-raquetas-01.jpg';
import otono from '../assets/uploads/2021/09/josefina-24.jpg';

type Block = {
  id: string;
  title: string;
  body: string[];
  image: ImageMetadata;
  alt: string;
  linksTitle: string;
  /** Slugs of the excursions to link, in order. */
  excursions: string[];
  /** Optional link to the Copahue page. */
  copahueLink?: string;
};

type Copy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  intro: string[];
  heroAlt: string;
  blocks: Block[];
  meaning: { title: string; body: string };
  favorites: { title: string; body: string[]; alt: string };
  cta: string;
};

const WINTER = [
  'cascadas-del-agrio-con-raquetas-de-nieve',
  'laguna-escondida-con-raquetas-de-nieve',
  'cascada-escondida-con-raquetas-de-nieve',
  'cascada-del-jara',
  'ski-de-fondo',
];
const SUMMER = [
  'trekking-volcan-copahue',
  'ascenso-cumbre-volcan-copahue',
  'trekking-al-cerro-piramide',
  'excursion-riscos-bayos',
  'puente-de-piedra',
];

export const CAVIAHUE_IMAGES = { hero: salto, favorites: otono };

export const CAVIAHUE: Record<Locale, Copy> = {
  es: {
    meta: {
      title: 'Caviahue, Neuquén: qué hacer en invierno y verano',
      description:
        'Qué hacer en Caviahue en invierno y en verano, contado por una guía que vive acá: nieve, trekking, el Volcán Copahue, araucarias y termas.',
    },
    eyebrow: 'El lugar',
    title: 'Caviahue: qué hacer en invierno y verano',
    lead: 'Un pueblo del norte neuquino, en la Cordillera de los Andes, al pie del Volcán Copahue.',
    intro: [
      'Caviahue está enmarcado por lagos, ríos, cascadas y bosques milenarios de araucarias, que le dan un aspecto jurásico en verano y antártico en invierno. El volcán sigue activo.',
      'Lo que hace bello y particular a este paisaje es su historia: millones de años de erupciones volcánicas y de glaciares que dibujaron la región.',
      'También es un lugar muy chico, donde se vive sin apuros. Su gente es cálida y buena compañera a la hora de compartir con quienes nos visitan.',
    ],
    heroAlt: 'Caminante con mochila frente al Salto del Agrio, con un arcoíris al pie de la cascada',
    blocks: [
      {
        id: 'invierno',
        title: '¿Qué hacer en Caviahue en invierno?',
        body: [
          'En invierno Caviahue es un pueblo de nieve, con un centro de esquí de los más visitados de Sudamérica.',
          'Podés deslizarte en esquí de fondo o subir en esquí de travesía, andar en trineo tirado por perros, caminar con raquetas de nieve, bajar en snowboard o recorrer la montaña en moto de nieve. Son actividades para deportistas extremos y también para disfrutar en familia.',
        ],
        image: araucarias,
        alt: 'Araucarias y arbustos cubiertos de nieve en el camino a la Laguna Escondida',
        linksTitle: 'Excursiones de invierno',
        excursions: WINTER,
      },
      {
        id: 'verano',
        title: '¿Qué hacer en Caviahue en verano?',
        body: [
          'En verano es un paraíso para el montañismo y el trekking. Las posibilidades parecen infinitas: acá el paisaje está marcado por la era glacial, la actividad volcánica y los bosques de araucarias.',
          'Entre los lugares más destacados están el Volcán Copahue, el lago Caviahue, el Cerro Pirámide, las Cascadas del Agrio, el Salto del Agrio, la Laguna Escondida, la Cascada Escondida, la laguna Hualcupén, la laguna de las Penas y el Cerro Negro. Y así podría seguir un rato largo.',
        ],
        image: piramide,
        alt: 'Caminante con mochila roja en un coironal frente al Cerro Pirámide y su bosque de araucarias',
        linksTitle: 'Excursiones de verano',
        excursions: SUMMER,
      },
      {
        id: 'termas',
        title: 'Las termas de Copahue',
        body: [
          'Las mejores termas del mundo. Por ahí exageré, pero te juro que sí.',
          'Tienen más de 34 variedades de algas y 14 aguas termales diferentes, con fumarolas y vapores. Se disfrutan en el complejo termal de Copahue y también a cielo abierto, en plena naturaleza.',
        ],
        image: termas,
        alt: 'Grupo sonriente con barro termal en la cara, bañándose en las termas de Las Máquinas con nieve alrededor',
        linksTitle: 'Para llegar a las termas caminando',
        excursions: ['las-maquinas-en-invierno'],
        copahueLink: 'Todo sobre Copahue: termas, volcán y cuándo ir',
      },
    ],
    meaning: {
      title: '¿Qué significan Caviahue y Copahue?',
      body: 'Hay muchas variantes de la traducción del mapuche. A mí me gusta decir que Caviahue significa «lugar festivo de encuentros» y Copahue, «lugar de aguas calientes con azufre».',
    },
    favorites: {
      title: 'Mis actividades favoritas',
      body: [
        'En invierno me encanta hacer esquí de fondo, pasear con raquetas de nieve y andar en trineos tirados por perros.',
        'En verano son casi cinco meses recorriendo las montañas: haciendo trekking, aprendiendo a escalar, andando en kayak o de camping.',
        'En las dos temporadas aprovecho las termas. Lo que realmente me fascina es bañarme a cielo abierto, en pleno invierno.',
      ],
      alt: 'Josefina cruzando un arroyo entre piedras, con los ñires en colores de otoño',
    },
    cta: 'Ver todas las excursiones en Caviahue',
  },
  en: {
    meta: {
      title: 'Caviahue, Patagonia: what to do in winter and summer',
      description:
        'What to do in Caviahue, Argentina, in winter and summer, told by a guide who lives here: snow, trekking, Copahue Volcano, araucaria forests and hot springs.',
    },
    eyebrow: 'The place',
    title: 'Caviahue: what to do in winter and summer',
    lead: 'A village in northern Neuquén, in the Andes, at the foot of Copahue Volcano.',
    intro: [
      'Caviahue is surrounded by lakes, rivers, waterfalls and ancient araucaria forests that make it look Jurassic in summer and Antarctic in winter. The volcano is still active.',
      'What makes this landscape so beautiful and unusual is its history: millions of years of volcanic eruptions and glaciers that shaped the region.',
      'It is also a very small place, where life is unhurried. People here are warm and good company for those who visit us.',
    ],
    heroAlt: 'Hiker with a backpack facing the Salto del Agrio waterfall, with a rainbow at its base',
    blocks: [
      {
        id: 'winter',
        title: 'What to do in Caviahue in winter',
        body: [
          'In winter Caviahue is a snow village, with one of the most visited ski resorts in South America.',
          'You can glide along on cross-country skis or climb on touring skis, ride a dog sled, walk on snowshoes, carve down on a snowboard or explore the mountain by snowmobile. There is something for extreme athletes and for the whole family to enjoy.',
        ],
        image: araucarias,
        alt: 'Araucaria trees and shrubs covered in snow on the way to Laguna Escondida',
        linksTitle: 'Winter excursions',
        excursions: WINTER,
      },
      {
        id: 'summer',
        title: 'What to do in Caviahue in summer',
        body: [
          'In summer it is a paradise for mountaineering and trekking. The options seem endless: this landscape was shaped by the ice age, volcanic activity and araucaria forests.',
          'Highlights include Copahue Volcano, Lake Caviahue, Cerro Pirámide, the Cascadas del Agrio, Salto del Agrio, Laguna Escondida, Cascada Escondida, Laguna Hualcupén, Laguna de las Penas and Cerro Negro. I could go on for quite a while.',
        ],
        image: piramide,
        alt: 'Hiker with a red backpack in a tussock field facing Cerro Pirámide and its araucaria forest',
        linksTitle: 'Summer excursions',
        excursions: SUMMER,
      },
      {
        id: 'hot-springs',
        title: 'The Copahue hot springs',
        body: [
          'The best hot springs in the world. Maybe I am exaggerating, but I swear they are.',
          'They have more than 34 varieties of algae and 14 different thermal waters, with fumaroles and steam. You can enjoy them at the Copahue thermal complex and also in the open air, out in nature.',
        ],
        image: termas,
        alt: 'Smiling group with thermal mud on their faces, bathing in the Las Máquinas hot springs surrounded by snow',
        linksTitle: 'Reach the hot springs on foot',
        excursions: ['las-maquinas-en-invierno'],
        copahueLink: 'All about Copahue: hot springs, volcano and when to go',
      },
    ],
    meaning: {
      title: 'What do Caviahue and Copahue mean?',
      body: 'There are many versions of the translation from Mapuche. I like to say that Caviahue means “festive meeting place” and Copahue, “place of hot waters with sulphur”.',
    },
    favorites: {
      title: 'My favorite things to do',
      body: [
        'In winter I love cross-country skiing, snowshoeing and dog sledding.',
        'In summer I spend almost five months in the mountains: trekking, learning to climb, kayaking or camping.',
        'In both seasons I make the most of the hot springs. What truly fascinates me is bathing in the open air in the middle of winter.',
      ],
      alt: 'Josefina crossing a stream over rocks, with the trees in autumn colors',
    },
    cta: 'See all excursions in Caviahue',
  },
};

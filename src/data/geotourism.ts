// Geotourism page. Every geological statement comes from SOURCES or from the excursion pages:
// before adding one, read docs/geoturismo.md
import type { ImageMetadata } from 'astro';
import type { Locale } from './ui';

import riscos from '../assets/uploads/2021/11/riscos-bayos-02.jpg';

/** Is the page on the live site? While false, it only exists in development: see docs/geoturismo.md */
const PUBLISHED = false;
export const GEOTOURISM_VISIBLE = PUBLISHED || import.meta.env.DEV;

export const GEOTOURISM_HERO: ImageMetadata = riscos;

type Place = {
  /** Slug of the excursion. Its cover illustrates the card, and its page shows this text too. */
  excursion: string;
  title: string;
  text: string;
};

type Copy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  intro: string[];
  heroAlt: string;
  origin: { title: string; steps: { title: string; text: string }[] };
  places: { title: string; body: string; items: Place[] };
  care: { title: string; items: string[] };
  sources: { title: string; body: string };
  closing: { title: string; body: string; whatsapp: string; message: string; cta: string };
  /** Block shown on the excursion pages. */
  note: { label: string; link: string };
  /** Text of the links from other pages. */
  linkLabel: string;
};

export const SOURCES = [
  {
    title: 'Geomorfología de la región del volcán Copahue y sus adyacencias. E. F. González Díaz, Revista de la Asociación Geológica Argentina, 2005',
    url: 'https://revista.geologica.org.ar/raga/article/download/1015/1005',
  },
  {
    title: 'Neuquén completó su primer inventario de geositios. NoticiasNQN, junio de 2025',
    url: 'https://www.noticiasnqn.com.ar/noticias/2025/06/15/315181-neuquen-completo-su-primer-inventario-de-geositios',
  },
  {
    title: 'Riscos Bayos, el paisaje volcánico que se encuentra en Neuquén. NoticiasNQN, diciembre de 2025',
    url: 'https://www.noticiasnqn.com.ar/noticias/2025/12/29/325778-riscos-bayos-el-paisaje-volcanico-unico-del-mundo-que-se-encuentra-en-neuquen',
  },
];

export const GEOTOURISM: Record<Locale, Copy> = {
  es: {
    meta: {
      title: 'Geoturismo en Caviahue y Copahue: cómo se formó',
      description:
        'Cómo el volcán, el hielo y el agua formaron Caviahue y Copahue, y seis excursiones guiadas para verlo de cerca.',
    },
    eyebrow: 'El origen del paisaje',
    title: 'Geoturismo en Caviahue y Copahue',
    lead: 'Un volcán, mucho hielo y un río hicieron este lugar. Caminándolo se entiende mejor.',
    intro: [
      'Hacer geoturismo es recorrer un lugar para interpretarlo, apreciarlo e intentar concluir cómo se formó. Mirás una roca o una cascada y podés acercarte a lo que pasó ahí.',
      'Esta zona es ideal para eso. En 2025 la provincia terminó un inventario de geositios, que son lugares con valor geológico, en el Alto Neuquén: de los 116 que relevó, 37 están en Caviahue-Copahue.',
    ],
    heroAlt: 'Caminante con mochila rosa conversando frente a las paredes de roca de los Riscos Bayos',
    origin: {
      title: 'Cómo se formó',
      steps: [
        {
          title: 'El volcán',
          text: 'Caviahue está adentro de una caldera, una depresión enorme que dejó la actividad volcánica. En su borde está el Volcán Copahue, que sigue activo.',
        },
        {
          title: 'El hielo',
          text: 'Durante la última glaciación, la caldera se llenó de hielo: llegó a tener entre 500 y 800 metros de espesor. Al moverse, los glaciares tallaron los valles y las lagunas.',
        },
        {
          title: 'El río',
          text: 'Una colada de lava le cerró el paso al río Agrio. Con el tiempo, el agua se abrió camino y así nació el Salto del Agrio.',
        },
      ],
    },
    places: {
      title: 'Seis lugares para verlo',
      body: 'A todos vamos caminando, con guía.',
      items: [
        {
          excursion: 'trekking-volcan-copahue',
          title: 'Un volcán activo',
          text: 'En el borde del cráter ves ceniza, azufre y vapor. No hace falta explicar mucho: el volcán está activo y se nota.',
        },
        {
          excursion: 'excursion-riscos-bayos',
          title: 'Ceniza hecha roca',
          text: 'Son ignimbritas: ceniza y gases muy calientes que bajaron en grandes erupciones y terminaron convertidos en roca. Después, el viento y la lluvia les dieron forma.',
        },
        {
          excursion: 'puente-de-piedra',
          title: 'Un arco tallado por el hielo',
          text: 'Es roca volcánica sobre la costa del lago Caviahue. La erosión glaciaria le dio esa forma de puente.',
        },
        {
          excursion: 'cascadas-del-agrio-con-raquetas-de-nieve',
          title: 'El río que baja del volcán',
          text: 'El río Agrio nace en el Volcán Copahue y baja en cascadas entre rocas volcánicas y araucarias.',
        },
        {
          excursion: 'las-maquinas-en-invierno',
          title: 'El calor de abajo',
          text: 'En Las Máquinas el agua sale caliente a cielo abierto, por el calor del sistema volcánico. En invierno se ve el vapor en medio de la nieve.',
        },
        {
          excursion: 'trekking-al-cerro-piramide',
          title: 'Todo desde arriba',
          text: 'Desde la cumbre se ven Caviahue y la cordillera que lo rodea, con volcanes de Chile y de Argentina. Es el mejor lugar para entender el conjunto.',
        },
      ],
    },
    care: {
      title: 'Para que siga así',
      items: [
        'No te lleves piedras de recuerdo.',
        'Caminá por el sendero: hay suelos que tardan mucho en recuperarse.',
        'No te acerques a las fumarolas ni toques el barro o el agua que sale de ellas: queman.',
      ],
    },
    sources: {
      title: 'De dónde salen estos datos',
      body: 'Los especialistas todavía estudian cómo se formó la caldera y qué edad tienen algunas rocas. Por eso no pongo fechas que estén en discusión.',
    },
    closing: {
      title: '¿Lo vemos caminando?',
      body: 'Contame qué te gustaría conocer y te digo qué excursión te conviene.',
      whatsapp: 'Escribime por WhatsApp',
      message: 'Hola Josefina! Me interesa el geoturismo en Caviahue y Copahue. ¿Qué excursión me recomendás?',
      cta: 'Ver todas las excursiones',
    },
    note: { label: 'Geoturismo', link: 'Cómo se formó Caviahue' },
    linkLabel: 'Geoturismo: cómo se formó este lugar',
  },
  en: {
    meta: {
      title: 'Geotourism in Caviahue and Copahue: how it formed',
      description:
        'How a volcano, ice and a river shaped Caviahue and Copahue, and six guided trips to see it up close in Patagonia.',
    },
    eyebrow: 'How the landscape was made',
    title: 'Geotourism in Caviahue and Copahue',
    lead: 'A volcano, a lot of ice and a river made this place. It makes more sense when you walk it.',
    intro: [
      'Geotourism means exploring a place to interpret it, appreciate it and try to work out how it was formed. You look at a rock or a waterfall and get closer to what happened there.',
      'This area is ideal for it. In 2025 the province completed an inventory of geosites, places of geological value, in the Alto Neuquén region: of the 116 it recorded, 37 are in Caviahue-Copahue.',
    ],
    heroAlt: 'Hiker with a pink backpack talking in front of the rock walls of Riscos Bayos',
    origin: {
      title: 'How it was formed',
      steps: [
        {
          title: 'The volcano',
          text: 'Caviahue sits inside a caldera, a huge depression left by volcanic activity. On its rim stands Copahue Volcano, which is still active.',
        },
        {
          title: 'The ice',
          text: 'During the last glaciation the caldera filled with ice, between 500 and 800 metres thick. As they moved, the glaciers carved the valleys and lakes.',
        },
        {
          title: 'The river',
          text: 'A lava flow blocked the Agrio River. Over time the water cut its way through, and that is how the Salto del Agrio waterfall was born.',
        },
      ],
    },
    places: {
      title: 'Six places to see it',
      body: 'We walk to all of them, with a guide.',
      items: [
        {
          excursion: 'trekking-volcan-copahue',
          title: 'An active volcano',
          text: 'At the crater rim you see ash, sulphur and steam. It needs little explaining: the volcano is active, and it shows.',
        },
        {
          excursion: 'excursion-riscos-bayos',
          title: 'Ash turned to rock',
          text: 'These are ignimbrites: very hot ash and gas that swept down in large eruptions and ended up as rock. Wind and rain shaped them afterwards.',
        },
        {
          excursion: 'puente-de-piedra',
          title: 'An arch carved by ice',
          text: 'It is volcanic rock on the shore of Lake Caviahue. Glacial erosion gave it the shape of a bridge.',
        },
        {
          excursion: 'cascadas-del-agrio-con-raquetas-de-nieve',
          title: 'The river that comes from the volcano',
          text: 'The Agrio River rises on Copahue Volcano and drops in waterfalls between volcanic rock and araucaria trees.',
        },
        {
          excursion: 'las-maquinas-en-invierno',
          title: 'Heat from below',
          text: 'At Las Máquinas hot water comes out in the open air, heated by the volcanic system. In winter you see the steam in the middle of the snow.',
        },
        {
          excursion: 'trekking-al-cerro-piramide',
          title: 'All of it from above',
          text: 'From the summit you see Caviahue and the mountains around it, with volcanoes in Chile and Argentina. It is the best place to take it all in.',
        },
      ],
    },
    care: {
      title: 'To keep it this way',
      items: [
        'Do not take rocks home as souvenirs.',
        'Stay on the trail: some soils take a long time to recover.',
        'Keep away from the fumaroles, and do not touch the mud or water that comes out of them: they burn.',
      ],
    },
    sources: {
      title: 'Where this information comes from',
      body: 'Specialists are still studying how the caldera was formed and how old some of the rocks are, so I leave out dates that are under discussion.',
    },
    closing: {
      title: 'Shall we walk it?',
      body: 'Tell me what you would like to see and I will tell you which trip suits you.',
      whatsapp: 'Message me on WhatsApp',
      message: 'Hi Josefina! I am interested in geotourism in Caviahue and Copahue. Which trip would you recommend?',
      cta: 'See all excursions',
    },
    note: { label: 'Geotourism', link: 'How Caviahue was formed' },
    linkLabel: 'Geotourism: how this place was formed',
  },
};

/** What an excursion shows about the landscape, if it is on the geotourism page and the page is visible. */
export const geoPlaceFor = (slug: string, locale: Locale) =>
  GEOTOURISM_VISIBLE ? GEOTOURISM[locale].places.items.find((place) => place.excursion === slug) : undefined;

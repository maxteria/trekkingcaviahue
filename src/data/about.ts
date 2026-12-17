import type { ImageMetadata } from 'astro';
import type { Locale } from './ui';

import portrait from '../assets/uploads/2021/09/josefina-18.jpg';
import mountain from '../assets/uploads/2021/09/josefina-06.jpg';
import guiding from '../assets/uploads/2021/09/josefina-21.jpg';

type AboutCopy = {
  intro: string[];
  sections: { title: string; body: string }[];
  gallery: { src: ImageMetadata; alt: string }[];
  partner: {
    eyebrow: string;
    greeting: string;
    name: string;
    role: string;
    photoAlt: string;
    togetherAlt: string;
    togetherCaption: string;
    bio: string[];
    highlights: { title: string; body: string }[];
    storyTitle: string;
    story: string[];
    quote: string;
    signoff: string;
  };
};

export const ABOUT: Record<Locale, AboutCopy> = {
  es: {
    intro: [
      'Llegué a Caviahue hace 24 años y fue amor a primera vista. La vida cerca de la naturaleza me quedó para siempre.',
      'En el camino crecí y aprendí muchas cosas. Soy musher —guía de trineos tirados por perros—, hago trekking, esquí de fondo y raquetas de nieve. Disfruto vivir en contacto con la naturaleza y compartirlo con quien viene a visitarnos.',
    ],
    sections: [
      {
        title: 'Guía de montaña',
        body: 'Soy prestadora de servicios turísticos, habilitada por la Secretaría de Turismo de la provincia de Neuquén, la ANP y la Municipalidad de Caviahue-Copahue.',
      },
      {
        title: 'Guía de trekking',
        body: 'Si bien la nieve es hermosa, recorrer Caviahue en modalidad trekking es otra historia. Vivimos en un paraíso y siempre me encantó caminar en la montaña. Después de años de trekking personal llegó la hora de compartir: disfruto guiar a las personas hasta cada rincón de Caviahue-Copahue.',
      },
      {
        title: 'Esquí de fondo',
        body: 'Otra disciplina que me encanta es el esquí de fondo. Me permite recorrer las montañas nevadas de Caviahue y es la opción que elijo cuando quiero conectar con la naturaleza en invierno. Soy instructora en el Club Andino de Caviahue y también enseño y guío excursiones en esquí a los turistas que nos visitan.',
      },
      {
        title: 'Musher',
        body: 'Ser musher fue un largo camino y es uno de los deportes que más me gusta. Cuidarlos, darles de comer, entrenarlos y darles amor, sabiendo que cada salida es una oportunidad para compartir una aventura en equipo.',
      },
      {
        title: 'Caviahue.tur.ar',
        body: 'Además de guía de trekking soy emprendedora: cofundadora de la agencia de viajes caviahue.tur.ar. Mi objetivo es ofrecer experiencias únicas y personalizadas para que cada visitante descubra la belleza auténtica de esta región, contribuyendo a un turismo sostenible.',
      },
    ],
    gallery: [
      { src: portrait, alt: 'Josefina Cabral en Caviahue' },
      { src: mountain, alt: 'Josefina Cabral en la montaña' },
      { src: guiding, alt: 'Josefina Cabral guiando una excursión' },
    ],
    partner: {
      eyebrow: 'Detrás del proyecto',
      greeting: 'Hola, soy',
      name: 'Maximiliano Morales',
      role: 'Cofundador de Trekking Caviahue · Marketing y desarrollo de experiencias turísticas',
      photoAlt: 'Maximiliano Morales en su escritorio, en una casa de madera',
      togetherAlt: 'Maxi y Josefina sonriendo de noche',
      togetherCaption: 'Nuestro proyecto, hecho con amor',
      bio: [
        'Siempre me apasionó encontrar formas de conectar ideas, personas y lugares.',
        'Soy quien está detrás de la estrategia, la comunicación y el desarrollo digital de Trekking Caviahue. Mi trabajo consiste en transformar el conocimiento y la pasión que hay detrás de cada excursión en una propuesta que llegue a más personas, inspire a viajar y despierte las ganas de descubrir este rincón de la Patagonia.',
        'Creo en el turismo como una oportunidad para poner en valor los destinos, impulsar proyectos locales y generar experiencias que trasciendan el simple hecho de visitar un lugar.',
      ],
      highlights: [
        {
          title: 'Turismo',
          body: 'Durante 5 años fui Director de Turismo y CEO del destino Caviahue-Copahue.',
        },
        {
          title: 'Gameloft',
          body: 'Fui LATAM eCommerce Manager en Gameloft LATAM.',
        },
        {
          title: 'Gastronomía',
          body: 'Cocinero y emprendedor gastronómico en Caviahue, con 4 emprendimientos. El más reciente: Valkirias, la hamburguesería que cofundamos con Josefina.',
        },
        {
          title: 'Golf',
          body: 'Profesional de golf.',
        },
      ],
      storyTitle: 'Una historia que también forma parte del camino',
      story: [
        'Con Josefina compartimos mucho más que un proyecto. Fuimos compañeros de vida, de sueños y de distintos momentos de nuestra historia. Como sucede con los caminos, la vida nos fue encontrando en instancias diferentes, con nuevos horizontes y aprendizajes, pero hay algo que sigue uniéndonos: las ganas de crear, compartir y hacer cosas que valgan la pena.',
        'Trekking Caviahue es también parte de esa historia. Un proyecto que reúne nuestras miradas, nuestros talentos y nuestra pasión por este lugar.',
        'Mientras Josefina comparte la montaña desde su experiencia como guía, yo trabajo para que cada vez más viajeros puedan descubrirla, conocer sus historias y animarse a vivirla.',
        'Seguimos siendo compañeros en esta aventura, cada uno desde su lugar, unidos por algo que construimos juntos.',
      ],
      quote: 'Porque algunos caminos no necesitan recorrerse de la misma manera para seguir formando parte de una misma historia.',
      signoff: '¡Nos vemos en Caviahue!',
    },
  },
  en: {
    intro: [
      'I arrived in Caviahue 24 years ago and it was love at first sight. Life close to nature stayed with me forever.',
      'Along the way I grew and learned a lot. I am a musher —a dog sled guide— and I also trek, cross-country ski and snowshoe. I enjoy living in contact with nature and sharing it with everyone who visits.',
    ],
    sections: [
      {
        title: 'Mountain guide',
        body: 'I am a licensed tourism provider, authorised by the Tourism Secretariat of Neuquén province, the ANP and the Municipality of Caviahue-Copahue.',
      },
      {
        title: 'Trekking guide',
        body: 'Snow is beautiful, but exploring Caviahue on foot is another story. We live in a paradise and I have always loved walking in the mountains. After years of personal trekking, the time came to share it: I love guiding people to every corner of Caviahue-Copahue.',
      },
      {
        title: 'Cross-country skiing',
        body: 'Another discipline I love is cross-country skiing. It lets me travel the snowy mountains of Caviahue and it is what I choose when I want to connect with nature in winter. I teach at the Club Andino de Caviahue and guide ski excursions for visitors.',
      },
      {
        title: 'Musher',
        body: 'Becoming a musher was a long road and it is one of the sports I enjoy most. Caring for the dogs, feeding them, training them and giving them love, knowing every run is a chance to share an adventure as a team.',
      },
      {
        title: 'Caviahue.tur.ar',
        body: 'Beyond guiding, I am an entrepreneur: co-founder of the travel agency caviahue.tur.ar. My goal is to offer unique, personal experiences so every visitor discovers the authentic beauty of this region, contributing to sustainable tourism.',
      },
    ],
    gallery: [
      { src: portrait, alt: 'Josefina Cabral in Caviahue' },
      { src: mountain, alt: 'Josefina Cabral in the mountains' },
      { src: guiding, alt: 'Josefina Cabral guiding an excursion' },
    ],
    partner: {
      eyebrow: 'Behind the project',
      greeting: 'Hi, I’m',
      name: 'Maximiliano Morales',
      role: 'Co-founder of Trekking Caviahue · Marketing and tourism experience development',
      photoAlt: 'Maximiliano Morales at his desk in a wooden house',
      togetherAlt: 'Maxi and Josefina smiling at night',
      togetherCaption: 'Our project, made with love',
      bio: [
        'I have always been passionate about finding ways to connect ideas, people and places.',
        'I am the one behind the strategy, communication and digital development of Trekking Caviahue. My job is to turn the knowledge and passion behind every excursion into something that reaches more people, inspires them to travel and sparks the wish to discover this corner of Patagonia.',
        'I believe tourism is a chance to showcase destinations, support local projects and create experiences that go beyond simply visiting a place.',
      ],
      highlights: [
        {
          title: 'Tourism',
          body: 'For 5 years I was Director of Tourism and CEO of the Caviahue-Copahue destination.',
        },
        {
          title: 'Gameloft',
          body: 'I was LATAM eCommerce Manager at Gameloft LATAM.',
        },
        {
          title: 'Food',
          body: 'Cook and food entrepreneur in Caviahue, with 4 ventures. The latest: Valkirias, the burger joint Josefina and I co-founded.',
        },
        {
          title: 'Golf',
          body: 'Golf professional.',
        },
      ],
      storyTitle: 'A story that is also part of the journey',
      story: [
        'Josefina and I share much more than a project. We were partners in life, in dreams and through different chapters of our story. As happens with trails, life found us at different stages, with new horizons and lessons, but something still unites us: the desire to create, to share and to do things that are worth it.',
        'Trekking Caviahue is part of that story too. A project that brings together our perspectives, our talents and our passion for this place.',
        'While Josefina shares the mountains through her experience as a guide, I work so that more and more travellers can discover them, learn their stories and dare to live them.',
        'We are still partners in this adventure, each from our own place, united by something we built together.',
      ],
      quote: 'Because some paths don’t need to be walked the same way to remain part of the same story.',
      signoff: 'See you in Caviahue!',
    },
  },
};

import type { Locale } from './ui';

// Opiniones copiadas textuales de la ficha de TripAdvisor (pegadas por Maxi el 17/12/2026).
// No se corrigen ni se traducen. Antes de sumar más, revisar qué permite TripAdvisor.
// `excursion` solo se completa cuando la opinión nombra la excursión sin ambigüedad.

export const TRIPADVISOR = {
  url: 'https://www.tripadvisor.com.ar/Attraction_Review-g312840-d23104396-Reviews-Trekking_Caviahue-Caviahue_Province_of_Neuquen_Patagonia.html',
  rating: 5,
  count: 108,
};

export type Review = {
  name: string;
  title: string;
  /** Mes de la experiencia, AAAA-MM. */
  month: string;
  text: string;
  url: string;
  excursion?: string;
  /** Aparece en la home. */
  featured?: boolean;
};

const reviewUrl = (id: string) =>
  `https://www.tripadvisor.com.ar/ShowUserReviews-g312840-d23104396-r${id}-Trekking_Caviahue-Caviahue_Province_of_Neuquen_Patagonia.html`;

export const REVIEWS: Review[] = [
  {
    name: 'Maia M',
    title: 'Trekking en invierno en familia',
    month: '2026-09',
    text: 'Coordinamos con Josefina para hacer el trekking con raquetas a la Laguna Escondida en invierno con nevadas, abuela y dos niños. Ella tuvo muchísima paciencia para subir y acomodar el horario para hacer la excursión y, si bien no pudimos completarla por el cansancio de la familia, Josefina estuvo todo el tiempo atenta a ellos para ajustar la experiencia y que saquemos el máximo provecho del paseo, a pesar del clima. Sin duda volveremos a tomarla con ella pero en otra estación. Gracias por todo Jose!',
    url: reviewUrl('1076186283'),
    excursion: 'laguna-escondida-con-raquetas-de-nieve',
    featured: true,
  },
  {
    name: 'María Luján C',
    title: 'Volcan Copahue',
    month: '2026-04',
    text: 'Vivi una experiencia increible. Gracias Josefina. ! Persona calida y profesional. Me diste la seguridad que necesitaba para poder lograr mi objetivo: Volcan Copahue',
    url: reviewUrl('1057984557'),
  },
  {
    name: 'Carla Elisa P',
    title: 'Excelente experiencia',
    month: '2026-04',
    text: 'Excelentes paisajes y muy buen acompañamiento por parte de Jose que nos guió en cada experiencia. Genia total.',
    url: reviewUrl('1056362341'),
  },
  {
    name: 'Ludmila R',
    title: 'Una gran aventura',
    month: '2026-04',
    text: 'Increíble experiencia ! La verdad que Josefina nos explicó y respetó nuestro ritmo ! Risas y gran aventura ❣️👏',
    url: reviewUrl('1055642902'),
  },
  {
    name: 'Patricia B',
    title: 'Riscos Bayos. Hermosa experiencia',
    month: '2026-03',
    text: 'Fue una hermosa experiencia. Fuimos a Riscos Bayos. Nuestra guía fue Josefina. Su pasión por la montaña es contagiosa y su trato muy amable.',
    url: reviewUrl('1052733092'),
    excursion: 'excursion-riscos-bayos',
    featured: true,
  },
  {
    name: 'María Mónica F',
    title: 'Josefina, de 10 !!',
    month: '2026-02',
    text: 'Excelente experiencia. Josefina estuvo de 10. Nos pasó a buscar con una 4x4. Nos asistió en todo momento. Nos indicó los distintos volcanes y cerros que se veían a medida que ascendíamos. Nos explicó lo referente a la formación del volcán y mil cosas más super interesantes. Explicó cómo subir y descender para que no nos lastimemos y finalmente elongamos para no quedar duros al día siguiente.',
    url: reviewUrl('1051208049'),
  },
  {
    name: 'Maria Florencia U',
    title: 'Mí experiencia subiendo el volcán copahue',
    month: '2026-02',
    text: 'Hermosa experiencia subiendo el volcán COPAHUE! Un Treking muy tranquilo y al final se vuelve desafiante! Gracias a mí guía José y a los compañeros de travesía llegue al cráter, confianza y empuje siempre! Muy recomendado, hay q hacerlo!',
    url: reviewUrl('1050090754'),
    excursion: 'trekking-volcan-copahue',
  },
  {
    name: 'Jimena B',
    title: 'Experiencia inolvidable',
    month: '2026-02',
    text: 'Hermosa experiencia, la guía Josefina fue muy amable ,tiene muchísima experiencia y va contando a cada paso sobre el origen del volcán, su composición y estado actual .La vista es única hay que vivirla!',
    url: reviewUrl('1049979639'),
  },
  {
    name: 'Rocío B',
    title: 'Encuentra tu ser con el ser del volcan',
    month: '2026-01',
    text: 'Agradecida por la experiencia, fui sin ilusiones de llegar a completar la cumbre, pensé que mi cuerpo no llegaría a hacerlo, y con la confianza y paciencia y ritmos que propuso Josefina lo pude lograr. Realizar caminatas por tan diversos relieves en el mismo día fue algo que yo sola no hubiera logrado. Es fundamental la compañía y acompañamiento paso a paso. Confío en Josefina para futuros desafíos en montaña! 🤗 (…)',
    url: reviewUrl('1048204549'),
  },
  {
    name: 'Fabiana G',
    title: 'Volcán Copahue',
    month: '2026-01',
    text: 'Trekking espectacular. Josefina:Profesionalismo,Humanidad y Empatía. Totalmente recomendable Gracias',
    url: reviewUrl('1047546686'),
  },
  {
    name: 'Julio R',
    title: 'Ascenso al volcán Copahue',
    month: '2026-01',
    text: 'Super profesional Jose. Nos buscó en nuestro lugar super puntual y fue atenta con todo en cada momento de la salida al volcán. La super recomiendo .',
    url: reviewUrl('1045995352'),
  },
  {
    name: 'Florencia L',
    title: 'Espectacular',
    month: '2026-01',
    text: 'José es una guía estupenda, en mi caso fui sola y tanto ella como el grupo que me tocó me hicieron sentir muy bien. No solo aporta datos geográficos, histórico y socioculturales de Cavihaue si no que además es muy humana y amable. El plus te ceba unos mates riquísimos en el cráter del volcán. Más que conforme con la experiencia.',
    url: reviewUrl('1045985871'),
    excursion: 'trekking-volcan-copahue',
    featured: true,
  },
  {
    name: 'Ivan S',
    title: 'Hermosa experiencia',
    month: '2026-01',
    text: 'Excelente guía. Súper atenta. Muy simpática. Hice cráter del volcán copahue. El camino fue difícil pero lo hizo llevadero. Recomendable.',
    url: reviewUrl('1045364505'),
    excursion: 'trekking-volcan-copahue',
  },
  {
    name: 'María Cecilia L',
    title: 'Recomendación',
    month: '2026-01',
    text: 'Hola! Hicimos junto a mi hijo de 14 años, el trekking a la laguna cratérica del Volcán Copahue con Josefina. El lugar es bellísimo y recomiendo hacerlo con una guía. El grupo que formó Josefina hizo que nuestra experiencia sea muy buena; además, siempre estuvo dispuesta para ayudarnos y responder nuestras preguntas.',
    url: reviewUrl('1045206518'),
    excursion: 'trekking-volcan-copahue',
  },
  {
    name: 'Lu B',
    title: 'Debora y Lucía',
    month: '2025-12',
    text: 'Hicimos la excursión al cráter del volcán copahue! Fue una increíble experiencia, fuimos con dudas si íbamos a poder y volvimos super contentas 😁 La guía, Josefina, una genia, nos contó sobre el paisaje y nos acompaño de la mejor manera en el camino. Sin duda, una experiencia que no se pueden perder!',
    url: reviewUrl('1044684390'),
    excursion: 'trekking-volcan-copahue',
    featured: true,
  },
  {
    name: 'Exploration575518',
    title: 'Ascenso al cráter del volcán Copahue',
    month: '2025-12',
    text: 'El ascenso al cráter del volcán copahue, de casi 3000 m de altura fue una experiencia increíble. No hubiéramos podido hacerla sin Josefina, que es una guía excelente! Vale la pena! No solo es amable, sino que sabe mucho de la historia volcánica y está atenta a explicar todo!',
    url: reviewUrl('1041293961'),
    excursion: 'trekking-volcan-copahue',
  },
  {
    name: 'Nelba H',
    title: 'Ascenso al increible cráter del Copahue',
    month: '2025-11',
    text: 'El crater del Volcan Copahue es un lugar unico y el paisaje es maravilloso. Josefina es una genia, fuimos en un grupo con distintas edades y condiciones física, y a pesar de que el ascenso es exigente y con dificultades, ella hizo que las superemos y marco el ritmo de tal manera que para todos fue una experiencia hermosa. Gracias José!',
    url: reviewUrl('1040731190'),
    excursion: 'trekking-volcan-copahue',
    featured: true,
  },
  {
    name: 'Andi A',
    title: 'Trekking Volcán Copahue',
    month: '2025-11',
    text: 'Si visitas Caviahue tenes que conocer a Jose. Acompaña con profesionalismo, calidez y mucho amor por su trabajo. Junto al hermoso paisaje, hace que la experiencia sea única e inolvidable. Sumamente recomendable ❤️',
    url: reviewUrl('1039480976'),
    featured: true,
  },
  {
    name: 'Javier C',
    title: 'Caviahue mágico',
    month: '2025-11',
    text: 'Josefina es una guía experta y me guió por los paisajes fantásticos de Caviahue. En todo momento sabe actuar frente a los desafíos que exige el terreno',
    url: reviewUrl('1039375542'),
  },
];

export const featuredReviews = () => REVIEWS.filter((review) => review.featured);

export const reviewsFor = (slug: string) => REVIEWS.filter((review) => review.excursion === slug);

export function reviewMonth(month: string, locale: Locale): string {
  const [year, m] = month.split('-').map(Number);
  const label = new Intl.DateTimeFormat(locale === 'es' ? 'es-AR' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, m - 1, 1)),
  );
  return label.charAt(0).toUpperCase() + label.slice(1);
}

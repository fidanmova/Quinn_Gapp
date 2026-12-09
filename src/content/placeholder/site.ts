/** Placeholder site identity (image-free, so CLI scripts can import it). */
export const placeholderSiteIdentity = {
  name: 'Quinn Gapp',
  description:
    'Quinn Gapp is an independent design and innovation studio shaping products, places and systems for the next decade.',
};

/**
 * Statement band on the home page. In Sanity: heading + intro come from the
 * Bio page, the button from the Selected work page.
 */
export const placeholderStatement = {
  heading: 'Multidisciplinary artist & digital product designer.',
  text: 'Exploring the intersection of art, human experience and technology.',
  cta: { label: 'Selected work', href: '/#exhibition' },
};

/**
 * Heading for the home page Art & Exhibitions section. In Sanity: the
 * Art & Exhibitions page's title and intro.
 */
export const placeholderExhibitionsSection = {
  eyebrow: 'Art & Exhibitions',
  heading: 'Gaze of indifference',
  intro: 'Current, upcoming and past exhibitions.',
};

/**
 * The digital design projects. `npm run seed` creates them in Sanity (where
 * they are edited from then on); the site shows these until they are published.
 */
export const placeholderDigitalProducts = [
  {
    slug: 'haven',
    title: 'HAVEN',
    tagline: 'Safety Map App',
    excerpt:
      'Konzeption und Gestaltung einer App zur sicheren Navigation im urbanen Raum, mit Fokus auf Nutzer:innenbedürfnisse, Zugänglichkeit und klare Informationsarchitektur.',
    figmaUrl:
      'https://www.figma.com/proto/llT2g5j81gxhvY4sGXCUPm/Haven_Capstone?page-id=0%3A1&node-id=1-1637&viewport=-258%2C300%2C0.04&t=gULjWgLA5FUgTdHi-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A1637',
  },
  {
    slug: 'flavorfusion',
    title: 'FlavorFusion',
    tagline: 'Landing Page für Rezept-App',
    excerpt:
      'Design und Strukturierung einer responsiven Landing Page mit klarem Fokus auf Nutzerführung und visuelle Hierarchie.',
    figmaUrl:
      'https://www.figma.com/proto/fbUqFonDkyFbmqm7HttzFx/FlavorFusion?page-id=241%3A1182&node-id=241-1183&p=f&viewport=437%2C25%2C0.06&t=XnQpwizCXHkVZPgV-1&scaling=min-zoom&content-scaling=fixed',
  },
  {
    slug: 'totsy',
    title: 'TOTSY',
    tagline: 'Sustainable Fashion App',
    excerpt:
      'UX/UI-Design einer App für nachhaltige Mode, inklusive Recherche zu Nutzerverhalten, Entwicklung von Personas sowie Gestaltung eines intuitiven, ressourcenschonenden Nutzerflows.',
    figmaUrl:
      'https://www.figma.com/proto/X0EDkoH0H7PFNnv10Wyoo6/Totsy-App?page-id=462%3A939&node-id=462-970&viewport=433%2C448%2C0.09&t=UtnroHYu1eqOjT1z-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=462%3A941&show-proto-sidebar=1',
  },
];

/**
 * Home page Photography section, in order. `npm run seed` creates them in
 * Sanity (without images: upload each photo in the Studio); until then the
 * site shows them with sample images.
 */
export const placeholderPhotography: {
  key: string;
  details: string;
  title: string;
  caption?: string;
}[] = [
  {
    key: 'earthquake-town',
    details: 'Documentary | Photojournalism',
    title: '“I regret that it takes a life to learn how to live” (Jonathan Safran Foer)',
    caption:
      'A photo documentary about a town whereas the residents were forced to stay after a devastating earthquake. They re-built their homes and hopes to survive.',
  },
  {
    key: '1000-dreams',
    details: '1000 Dreams Project | 2021',
    title: '1000 Dreams',
    caption:
      '1000 Dreams seeks to change prevailing refugee narratives through a storytelling project that tells the stories of 1000 refugees across Europe.',
  },
  {
    key: 'portraits-close-up',
    details: 'Portraits | Close up',
    title: '“You are far, yet so close.”',
  },
];

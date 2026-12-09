/**
 * PLACEHOLDER CONTENT — shown until Sanity is configured and the `homePage` /
 * `siteSettings` documents are published. Every value here is original
 * stand-in copy and imagery; replace it in the Studio, not in this file.
 *
 * Image credits: ./images/CREDITS.md
 */
import type { ExhibitionDetail, HomePage, SiteSettings } from '@/types/content';

import heroLattice from './images/hero-lattice.jpg';
import insightCanopy from './images/insight-canopy.jpg';
import insightComponents from './images/insight-components.jpg';
import insightStructure from './images/insight-structure.jpg';
import projectAudio from './images/project-audio.jpg';
import projectController from './images/project-controller.jpg';
import projectLight from './images/project-light-installation.jpg';
import projectRail from './images/project-rail.jpg';
import projectTransit from './images/project-transit-hub.jpg';
import servicesTeardown from './images/services-teardown.jpg';
import testimonialStudio from './images/testimonial-studio.jpg';
import { initialNavigation } from './navigation';
import { placeholderSiteIdentity, placeholderStatement } from './site';

export const placeholderSiteSettings: SiteSettings = {
  ...placeholderSiteIdentity,
  navigation: initialNavigation.map(({ key, label, href }) => ({
    id: key,
    label,
    href,
    openInNewTab: false,
    children: [],
  })),
  footerNavigation: initialNavigation.map(({ label, href }) => ({ label, href })),
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  socialLinks: [
    { platform: 'linkedin', url: 'https://www.linkedin.com/' },
    { platform: 'instagram', url: 'https://www.instagram.com/' },
    { platform: 'vimeo', url: 'https://vimeo.com/' },
  ],
  contact: {
    email: 'hello@quinn.studio',
    phone: '+1 (000) 000-0000',
    address: '100 Example Street\nSuite 400\nPortland, OR 97201',
  },
  footerStatement: 'Design and engineering for the things people move through, hold and rely on.',
  newsletter: {
    heading: 'Field notes',
    text: 'A short, occasional letter on design, technology and the craft of making.',
  },
};

type PlaceholderExhibition = Omit<ExhibitionDetail, 'status'>;

/** Plain paragraphs as Portable Text blocks. */
const paragraphs = (id: string, ...texts: string[]): ExhibitionDetail['body'] =>
  texts.map((text, index) => ({
    _type: 'block',
    _key: `${id}-p${index}`,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `${id}-s${index}`, text, marks: [] }],
  }));

const exhibition = (
  data: Omit<PlaceholderExhibition, 'id' | 'href' | 'body' | 'gallery'> & {
    paragraphs: string[];
    gallery?: PlaceholderExhibition['gallery'];
  },
): PlaceholderExhibition => {
  const { paragraphs: text, gallery = [], ...card } = data;
  return {
    ...card,
    id: `placeholder-${card.slug}`,
    href: `/exhibition/${card.slug}`,
    body: paragraphs(card.slug, ...text),
    gallery,
  };
};

/** Placeholder exhibitions — shown on the home page and at /exhibition/<slug> until real ones are published. */
export const placeholderExhibitions: PlaceholderExhibition[] = [
  exhibition({
    slug: 'mind-the-gap',
    title: 'Mind the Gap',
    venue: 'Halle Nord',
    city: 'Berlin',
    startDate: '2026-09-18',
    endDate: '2026-11-29',
    excerpt:
      'Drawings, photographs and a new film about the spaces between stations — and between people.',
    image: {
      src: projectTransit,
      alt: 'Symmetrical escalators descending through a modern transit hall',
    },
    paragraphs: [
      'Mind the Gap brings together three years of work made on and around the city’s transit network: original graphic-novel pages, large-format photographs and a short film shot after midnight.',
      'The exhibition follows the in-between — platforms, tunnels, the seconds before a door closes — and asks what we notice when we are only passing through.',
    ],
    gallery: [
      {
        kind: 'image',
        id: 'g1',
        media: {
          src: insightStructure,
          alt: 'Stone arches converging overhead in black and white',
        },
      },
      {
        kind: 'image',
        id: 'g2',
        media: { src: insightCanopy, alt: 'Triangulated glass canopy seen from below' },
      },
      {
        kind: 'image',
        id: 'g3',
        media: {
          src: insightComponents,
          alt: 'Typewriter parts arranged in neat rows on a white surface',
        },
      },
      {
        kind: 'image',
        id: 'g4',
        media: {
          src: servicesTeardown,
          alt: 'Components of a disassembled camera laid out in a grid',
        },
      },
      {
        kind: 'image',
        id: 'g5',
        media: {
          src: testimonialStudio,
          alt: 'People silhouetted against a city skyline through tall windows',
        },
      },
    ],
  }),
  exhibition({
    slug: 'panels-in-motion',
    title: 'Panels in Motion',
    venue: 'Haus der Linien',
    city: 'Hamburg',
    startDate: '2027-02-05',
    endDate: '2027-04-18',
    excerpt:
      'Original pages from a graphic novel in progress, shown alongside the sketchbooks behind them.',
    image: {
      src: projectController,
      alt: 'Game controller on a dark surface, lit from behind',
      objectPosition: '50% 55%',
    },
    paragraphs: [
      'For the first time, the original pages of an unfinished graphic novel are shown in sequence — ink, correction fluid and all.',
    ],
  }),
  exhibition({
    slug: 'night-trains',
    title: 'Night Trains',
    venue: 'Kunsthalle Weststadt',
    city: 'Leipzig',
    startDate: '2026-03-06',
    endDate: '2026-05-17',
    excerpt: 'A photographic series made on overnight journeys across Europe.',
    image: { src: projectRail, alt: 'Train passing at speed, blurred in motion' },
    paragraphs: [
      'Shot over two winters on sleeper trains between Berlin, Vienna and Zurich, Night Trains is a study of motion, fatigue and the strange intimacy of strangers travelling together.',
    ],
  }),
  exhibition({
    slug: 'quiet-rooms',
    title: 'Quiet Rooms',
    venue: 'Atelier Spree',
    city: 'Berlin',
    startDate: '2025-10-10',
    endDate: '2025-12-14',
    excerpt: 'Interiors, objects and the sound of rooms when nobody is in them.',
    image: {
      src: projectAudio,
      alt: 'Ceramic speaker on a wooden desk beside a monitor',
      objectPosition: '30% 50%',
    },
    paragraphs: [
      'Quiet Rooms pairs still photographs of empty interiors with field recordings made in the same spaces.',
    ],
  }),
  exhibition({
    slug: 'afterglow',
    title: 'Afterglow',
    venue: 'Halle 9',
    city: 'Vienna',
    startDate: '2025-06-01',
    endDate: '2025-06-30',
    excerpt: 'A month-long light installation made with long exposures and live drawing.',
    image: { src: projectLight, alt: 'Ring of light traced in the dark with sparks' },
    paragraphs: [
      'Afterglow turned a former factory hall into a darkroom you could walk through, with light drawings made live each evening.',
    ],
  }),
];

/** Re-exported for the data layer; defined image-free in ./site so the seed can use it. */
export { placeholderExhibitionsSection } from './site';

export const placeholderHomePage: HomePage = {
  hero: {
    headline: 'Making the\nfuture tangible',
    eyebrow: 'Design & innovation studio',
    intro:
      'We are designers, engineers and strategists who turn emerging technology into products, spaces and systems people actually want to use.',
    image: {
      src: heroLattice,
      alt: 'Curving lattice of an architectural facade in black and white',
      objectPosition: '50% 40%',
    },
  },
  statement: placeholderStatement,
  services: {
    eyebrow: 'Digital Design',
    heading: 'From first principles to the factory floor.',
    intro:
      'We work across the whole arc of a product — research, concept, engineering and launch — so ideas survive contact with reality.',
    image: {
      src: servicesTeardown,
      alt: 'Components of a disassembled camera laid out in a precise grid',
    },
    items: [
      {
        id: 'placeholder-strategy',
        title: 'Strategy & foresight',
        summary: 'Research, future scenarios and product roadmaps grounded in real behaviour.',
      },
      {
        id: 'placeholder-industrial',
        title: 'Industrial design',
        summary: 'Form, materials and manufacturing intent for physical products at scale.',
      },
      {
        id: 'placeholder-digital',
        title: 'Digital experience',
        summary: 'Interfaces, services and software that make complex hardware feel simple.',
      },
      {
        id: 'placeholder-engineering',
        title: 'Engineering & prototyping',
        summary: 'Mechanical, electrical and model-shop work to prove ideas early and often.',
      },
    ],
    cta: { label: 'Digital design', href: '/digital-design' },
  },
  clients: {
    eyebrow: 'Clients',
    heading: 'In good company.',
    intro: 'Long partnerships with teams building what comes next.',
    items: [
      'Meridian Transit',
      'Halden',
      'Vela Rail',
      'Solace Audio',
      'Kestrel Aero',
      'Orbis Labs',
      'Lumen',
      'Arcwell',
      'Tidewater',
      'Corvid Robotics',
      'Northfield',
      'Atlas Energy',
    ].map((name) => ({ id: `placeholder-${name.toLowerCase().replace(/\s+/g, '-')}`, name })),
  },
  testimonials: [
    {
      id: 'placeholder-testimonial-1',
      quote:
        'Quinn treated our brief like it was their own company on the line. The result looks inevitable now, which is the hardest thing to design.',
      author: 'Alex Morgan',
      role: 'Chief Product Officer, Halden',
      image: {
        src: testimonialStudio,
        alt: 'Three people silhouetted against a city skyline through tall windows',
      },
    },
    {
      id: 'placeholder-testimonial-2',
      quote:
        'They moved between research, engineering and the factory floor without losing the thread. Rare, and exactly what we needed.',
      author: 'Sam Rivera',
      role: 'Director of Design, Vela Rail',
      image: {
        src: testimonialStudio,
        alt: 'Three people silhouetted against a city skyline through tall windows',
      },
    },
  ],
  statistics: {
    eyebrow: 'By the numbers',
    heading: 'Quiet work, measurable results.',
    items: [
      { value: 15, label: 'Years of independent practice' },
      { value: 240, suffix: '+', label: 'Products brought to market' },
      { value: 60, label: 'Designers, engineers and strategists' },
      { value: 38, label: 'International design awards' },
    ],
  },
  insights: {
    eyebrow: 'Insights',
    heading: 'Notes from the studio.',
    items: [
      {
        id: 'placeholder-insight-1',
        category: 'Essay',
        title: 'Designing for disassembly: why the best products come apart.',
        excerpt:
          'Repairability is becoming a design constraint, not an afterthought. What we have learned from tearing down a hundred products.',
        publishedAt: '2026-09-18',
        href: '/insights/designing-for-disassembly',
        image: {
          src: insightComponents,
          alt: 'Typewriter parts arranged in neat rows on a white surface',
        },
      },
      {
        id: 'placeholder-insight-2',
        category: 'Research',
        title: 'The calm interface.',
        excerpt: 'Notes on attention, light and how public spaces can lower the volume.',
        publishedAt: '2026-08-27',
        href: '/insights/the-calm-interface',
        image: { src: insightCanopy, alt: 'Triangulated glass canopy seen from below' },
      },
      {
        id: 'placeholder-insight-3',
        category: 'Process',
        title: 'Prototype early, prototype ugly.',
        excerpt: 'Why our first models are made of cardboard, tape and honesty.',
        publishedAt: '2026-07-30',
        href: '/insights/prototype-early',
        image: {
          src: insightStructure,
          alt: 'Stone arches converging overhead in black and white',
        },
      },
    ],
    cta: { label: 'All insights', href: '/insights' },
  },
  closing: [
    {
      heading: 'Start a project.',
      text: 'Tell us what you are building.',
      cta: { label: 'Talk to the studio', href: '/contact' },
    },
    {
      heading: 'Join the studio.',
      text: 'We are always meeting curious people.',
      cta: { label: 'Open positions', href: '/careers' },
    },
  ],
};

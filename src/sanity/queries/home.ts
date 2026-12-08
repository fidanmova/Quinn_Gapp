import { defineQuery } from 'next-sanity';

import {
  EXHIBITION_CARD_FRAGMENT,
  EXHIBITION_FILTER,
  IMAGE_FRAGMENT,
  LINK_FRAGMENT,
} from './fragments';

export const HOME_PAGE_QUERY = defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  hero { headline, eyebrow, intro, "image": image${IMAGE_FRAGMENT} },
  // Statement band: text from the Bio page, button from the Selected work page.
  "bio": *[_id == "page-bio"][0]{ title, intro },
  "selectedWork": *[_id == "page-selected-work"][0]{ "cta": cta${LINK_FRAGMENT} },
  services {
    eyebrow,
    heading,
    intro,
    "image": image${IMAGE_FRAGMENT},
    "items": items[]->{ _id, title, summary },
    "cta": cta${LINK_FRAGMENT}
  },
  clients {
    eyebrow,
    heading,
    intro,
    "items": items[]->{ _id, name, "logo": logo${IMAGE_FRAGMENT} }
  },
  "testimonials": testimonials[]->{ _id, quote, author, role, "image": image${IMAGE_FRAGMENT} },
  statistics { eyebrow, heading, items[]{ value, suffix, label } },
  insights { eyebrow, heading, "cta": cta${LINK_FRAGMENT} },
  closing[]{ heading, text, "cta": cta${LINK_FRAGMENT} },
  // Exhibitions section: heading from the Exhibition folder's page, entries featured-first then newest.
  "exhibitionSection": *[_id == "page-exhibition"][0]{ title, intro },
  "exhibitions": *[${EXHIBITION_FILTER}] | order(coalesce(featured, false) desc, startDate desc)[0...5]${EXHIBITION_CARD_FRAGMENT},
  "latestInsights": *[_type == "insight" && defined(slug.current)] | order(publishedAt desc)[0...3]{
    _id,
    title,
    category,
    excerpt,
    publishedAt,
    "slug": slug.current,
    "image": coverImage${IMAGE_FRAGMENT}
  }
}`);

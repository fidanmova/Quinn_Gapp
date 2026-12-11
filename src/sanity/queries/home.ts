import { defineQuery } from 'next-sanity';

import { HOME_EXHIBITION_COUNT } from '../../config/sections';

import {
  DIGITAL_PRODUCT_CARD_FRAGMENT,
  DIGITAL_PRODUCT_FILTER,
  DIGITAL_PRODUCT_ORDER,
  EXHIBITION_CARD_FRAGMENT,
  EXHIBITION_FILTER,
  PHOTO_COLLECTION_FILTER,
  PUBLICATION_FILTER,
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
    "cta": cta${LINK_FRAGMENT}
  },
  // Digital Design section entries: the first four digital products.
  "digitalProducts": *[${DIGITAL_PRODUCT_FILTER}] | ${DIGITAL_PRODUCT_ORDER}[0...4]${DIGITAL_PRODUCT_CARD_FRAGMENT},
  // Publications section: text from the Publications page, names/logos in the order dragged in the Studio.
  "publicationSection": *[_id == "page-publications"][0]{ title, homeHeading, intro },
  "publications": *[${PUBLICATION_FILTER}] | order(orderRank asc, _createdAt desc){
    _id,
    name,
    "slug": slug.current
  },


  // Photography section: every published project, in the order dragged in the Studio.
  "photography": *[${PHOTO_COLLECTION_FILTER}] | order(orderRank asc, _createdAt desc){ _id, name, quote, "slug": slug.current, caption, "image": image${IMAGE_FRAGMENT} },
  insights { eyebrow, heading, "cta": cta${LINK_FRAGMENT} },
  // Exhibitions section: heading from the Exhibition folder's page, entries featured-first then newest.
  "exhibitionSection": *[_id == "page-exhibition"][0]{ title, intro },
  "exhibitions": *[${EXHIBITION_FILTER}] | order(coalesce(featured, false) desc, startDate desc)[0...${HOME_EXHIBITION_COUNT}]${EXHIBITION_CARD_FRAGMENT},
  "exhibitionTotal": count(*[${EXHIBITION_FILTER}]),
  // Films section (home page "insights" block): the three newest films with a poster.
  "latestFilms": *[_type == "film" && defined(slug.current) && defined(coverImage.asset)] | order(releaseDate desc)[0...3]{
    _id,
    title,
    category,
    excerpt,
    releaseDate,
    videoUrl,
    "image": coverImage${IMAGE_FRAGMENT}
  }
}`);

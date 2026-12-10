import { defineQuery } from 'next-sanity';

import {
  DIGITAL_PRODUCT_CARD_FRAGMENT,
  DIGITAL_PRODUCT_FILTER,
  DIGITAL_PRODUCT_ORDER,
  IMAGE_FIELDS,
} from './fragments';

/** /digital-design: the section page's heading plus every product. */
export const DIGITAL_PRODUCTS_PAGE_QUERY = defineQuery(`{
  "page": *[_id == "page-digital-design"][0]{ title, intro, seoDescription },
  "products": *[${DIGITAL_PRODUCT_FILTER}] | ${DIGITAL_PRODUCT_ORDER}${DIGITAL_PRODUCT_CARD_FRAGMENT}
}`);

export const DIGITAL_PRODUCT_QUERY =
  defineQuery(`*[${DIGITAL_PRODUCT_FILTER} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  tagline,
  excerpt,
  figmaUrl,
  body[]{
    ...,
    _type == "mediaImage" => { ${IMAGE_FIELDS} }
  },
  caseStudy[]{ _key, ${IMAGE_FIELDS} }
}`);

export const DIGITAL_PRODUCT_SLUGS_QUERY = defineQuery(
  `*[${DIGITAL_PRODUCT_FILTER}] | ${DIGITAL_PRODUCT_ORDER}.slug.current`,
);

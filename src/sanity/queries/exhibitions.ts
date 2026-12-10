import { defineQuery } from 'next-sanity';

import { EXHIBITION_FILTER, GALLERY_FIELDS, IMAGE_FIELDS, IMAGE_FRAGMENT } from './fragments';

export const EXHIBITION_QUERY = defineQuery(`*[${EXHIBITION_FILTER} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  venue,
  city,
  startDate,
  endDate,
  excerpt,
  "image": coverImage${IMAGE_FRAGMENT},
  body[]{
    ...,
    _type == "mediaImage" => { ${IMAGE_FIELDS} }
  },
  "gallery": gallery[]{ ${GALLERY_FIELDS} },
  "posterPdf": posterPdf.asset->{ url, originalFilename, size },
  links
}`);

export const EXHIBITION_SLUGS_QUERY = defineQuery(
  `*[${EXHIBITION_FILTER}] | order(startDate desc).slug.current`,
);

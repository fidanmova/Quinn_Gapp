import { defineQuery } from 'next-sanity';

import { GALLERY_FIELDS, IMAGE_FIELDS, IMAGE_FRAGMENT, PHOTO_COLLECTION_FILTER } from './fragments';

export const PHOTO_COLLECTION_QUERY =
  defineQuery(`*[${PHOTO_COLLECTION_FILTER} && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  details,
  caption,
  "image": image${IMAGE_FRAGMENT},
  body[]{
    ...,
    _type == "mediaImage" => { ${IMAGE_FIELDS} }
  },
  "gallery": gallery[]{ ${GALLERY_FIELDS} }
}`);

export const PHOTO_COLLECTION_SLUGS_QUERY = defineQuery(
  `*[${PHOTO_COLLECTION_FILTER}].slug.current`,
);

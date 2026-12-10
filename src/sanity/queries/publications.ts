import { defineQuery } from 'next-sanity';

import { IMAGE_FIELDS, PUBLICATION_FILTER } from './fragments';

export const PUBLICATION_QUERY = defineQuery(`*[${PUBLICATION_FILTER} && slug.current == $slug][0]{
  _id,
  label,
  subtitle,
  name,
  "slug": slug.current,
  links,
  "previewImage": previewImage{ ${IMAGE_FIELDS} },
  "articles": articles[]{ _key, source, title, url }
}`);

export const PUBLICATION_SLUGS_QUERY = defineQuery(
  `*[${PUBLICATION_FILTER}] | order(orderRank asc, _createdAt desc).slug.current`,
);

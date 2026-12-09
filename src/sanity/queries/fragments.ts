/**
 * Shared GROQ projections. Images keep `crop`/`hotspot` so `urlFor()` can
 * honour editor framing, plus the LQIP for blur-up placeholders.
 */
/** Image fields, for splicing into a larger projection. */
export const IMAGE_FIELDS = /* groq */ `"asset": asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
  crop,
  hotspot,
  alt`;

export const IMAGE_FRAGMENT = /* groq */ `{
  ${IMAGE_FIELDS}
}`;

export const LINK_FRAGMENT = /* groq */ `{ label, href }`;

/** What an exhibition card needs (home page, lists). */
export const EXHIBITION_CARD_FRAGMENT = /* groq */ `{
  _id,
  title,
  "slug": slug.current,
  venue,
  city,
  startDate,
  endDate,
  excerpt,
  "image": coverImage${IMAGE_FRAGMENT}
}`;

/** Exhibitions that can be shown: published with a URL and a cover image. */
export const EXHIBITION_FILTER = /* groq */ `_type == "exhibition" && defined(slug.current) && defined(coverImage.asset)`;

/** What a digital product card needs (home page, /digital-design). */
export const DIGITAL_PRODUCT_CARD_FRAGMENT = /* groq */ `{
  _id,
  title,
  "slug": slug.current,
  tagline,
  excerpt
}`;

/** Digital products that can be shown: published with a URL and a Figma link. */
export const DIGITAL_PRODUCT_FILTER = /* groq */ `_type == "digitalProduct" && defined(slug.current) && defined(figmaUrl)`;

/** Position first, then newest. */
export const DIGITAL_PRODUCT_ORDER = /* groq */ `order(coalesce(sortOrder, 1000) asc, _createdAt desc)`;

/** Gallery items (images, embedded or uploaded videos), for splicing into a projection. */
export const GALLERY_FIELDS = /* groq */ `_key,
  _type,
  _type == "galleryImage" => { ${IMAGE_FIELDS}, caption },
  _type == "galleryVideo" => {
    url,
    caption,
    "file": file.asset->{ url, mimeType },
    "poster": poster{ ${IMAGE_FIELDS} }
  }`;

/** Publications that can be shown: published with a name and a page address. */
export const PUBLICATION_FILTER = /* groq */ `_type == "publication" && defined(name) && defined(slug.current)`;

/** Photo collections that can be shown: published with a URL and a cover photo. */
export const PHOTO_COLLECTION_FILTER = /* groq */ `_type == "photoCollection" && defined(name) && defined(slug.current) && defined(image.asset)`;

/**
 * Navigation tree, three levels deep (see `MAX_NAV_DEPTH`). Hidden items — and
 * everything beneath them — are filtered out here, server-side. `enabled != false`
 * treats items created before the field existed as visible.
 */
const NAV_ITEM_FIELDS = /* groq */ `_key, label, href, "openInNewTab": openInNewTab == true`;

export const NAV_ITEM_FRAGMENT = /* groq */ `{
  ${NAV_ITEM_FIELDS},
  "children": children[enabled != false]{
    ${NAV_ITEM_FIELDS},
    "children": children[enabled != false]{ ${NAV_ITEM_FIELDS} }
  }
}`;

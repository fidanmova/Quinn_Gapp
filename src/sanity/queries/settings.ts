import { defineQuery } from 'next-sanity';

import { LINK_FRAGMENT, NAV_ITEM_FRAGMENT } from './fragments';

export const SITE_SETTINGS_QUERY =
  defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  name,
  description,
  "navigation": navigation[enabled != false]${NAV_ITEM_FRAGMENT},
  "primaryCta": primaryCta${LINK_FRAGMENT},
  "footerNavigation": footerNavigation[]${LINK_FRAGMENT},
  "contactDetails": *[_type == "contactDetails" && _id == "contactDetails"][0]{
    "lines": lines[]{ _key, text },
    messageHeading,
    messageText,
    messageButton,
    messageEmail,
    messageSubject
  },
  "social": *[_type == "socialMedia" && _id == "socialMedia"][0]{ instagram, vimeo, linkedin, x, facebook },
  footerStatement
}`);

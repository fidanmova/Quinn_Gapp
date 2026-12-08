import { defineQuery } from 'next-sanity';

import { LINK_FRAGMENT, NAV_ITEM_FRAGMENT } from './fragments';

export const SITE_SETTINGS_QUERY =
  defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  name,
  description,
  "navigation": navigation[enabled != false]${NAV_ITEM_FRAGMENT},
  "primaryCta": primaryCta${LINK_FRAGMENT},
  "footerNavigation": footerNavigation[]${LINK_FRAGMENT},
  "legalLinks": legalLinks[]${LINK_FRAGMENT},
  "socialLinks": socialLinks[]{ platform, url },
  contact { email, phone, address },
  footerStatement,
  newsletter { heading, text }
}`);

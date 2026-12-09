/**
 * Creates the initial Sanity content structure:
 * - Site settings with the main navigation (Home … Contact),
 * - one Section page per menu section (Publications, Exhibition, …),
 * - the digital products (Digital Design folder),
 * - the photographs' texts (Film & Photography folder; upload the images in the Studio)
 *   and their order on the home page (only if Home page → Photography is empty).
 *
 * Safe to re-run: documents are only created if missing and the navigation is
 * only set if empty — nothing editors changed is overwritten.
 *
 *   npx sanity login        # once, opens the browser
 *   npm run seed            # or: npm run seed -- --dry-run
 *
 * Alternatively set SANITY_API_WRITE_TOKEN (an Editor token) and run
 * `npx sanity exec scripts/seed-sanity.ts`.
 */
import { getCliClient } from 'sanity/cli';

import { SITE_SECTIONS, sectionPageId } from '../src/config/sections';
import { initialNavigationDocuments } from '../src/content/placeholder/navigation';
import {
  placeholderDigitalProducts,
  placeholderExhibitionsSection,
  placeholderPhotography,
  placeholderSiteIdentity,
  placeholderStatement,
} from '../src/content/placeholder/site';

const dryRun = process.argv.includes('--dry-run');
const writeToken = process.env.SANITY_API_WRITE_TOKEN;
const client = getCliClient({ apiVersion: '2026-10-01' }).withConfig(
  writeToken ? { token: writeToken } : {},
);

/** Initial content for pages whose fields feed the home page. */
const pageDefaults: Partial<Record<string, Record<string, unknown>>> = {
  // Bio heading + intro appear in the home page statement band.
  bio: { title: placeholderStatement.heading, intro: placeholderStatement.text },
  'selected-work': { cta: { _type: 'link', ...placeholderStatement.cta } },
  // Title + intro are the heading of the home page Art & Exhibitions section.
  exhibition: {
    title: placeholderExhibitionsSection.heading,
    intro: placeholderExhibitionsSection.intro,
  },
};

const sectionPages = SITE_SECTIONS.flatMap((section) =>
  section.key === 'home'
    ? []
    : [
        {
          _id: sectionPageId(section.key),
          _type: 'sectionPage',
          title: section.title,
          ...pageDefaults[section.key],
        },
      ],
);

const digitalProducts = placeholderDigitalProducts.map((product, index) => ({
  _id: `digitalProduct-${product.slug}`,
  _type: 'digitalProduct',
  title: product.title,
  slug: { _type: 'slug', current: product.slug },
  tagline: product.tagline,
  excerpt: product.excerpt,
  figmaUrl: product.figmaUrl,
  sortOrder: index + 1,
}));

const photographs = placeholderPhotography.map(({ key, ...photo }) => ({
  _id: `photoCollection-${key}`,
  _type: 'photoCollection',
  slug: { _type: 'slug', current: key },
  ...photo,
}));

async function main() {
  const { projectId, dataset } = client.config();
  const ids = [
    'siteSettings',
    ...sectionPages.map((page) => page._id),
    ...digitalProducts.map((product) => product._id),
    ...photographs.map((photo) => photo._id),
  ];
  const existing = new Set(
    await client.fetch<string[]>('*[_id in $ids]._id', { ids }, { perspective: 'raw' }),
  );
  const settings = await client.fetch<{ count: number } | null>(
    '*[_id == "siteSettings"][0]{ "count": count(navigation) }',
    {},
    { perspective: 'raw' },
  );

  const transaction = client
    .transaction()
    .createIfNotExists({ _id: 'siteSettings', _type: 'siteSettings', ...placeholderSiteIdentity })
    .patch('siteSettings', (patch) =>
      patch.setIfMissing({ navigation: initialNavigationDocuments() }),
    );
  for (const page of sectionPages) transaction.createIfNotExists(page);
  for (const product of digitalProducts) transaction.createIfNotExists(product);
  for (const photo of photographs) transaction.createIfNotExists(photo);
  transaction.createIfNotExists({ _id: 'homePage', _type: 'homePage' }).patch('homePage', (patch) =>
    patch.setIfMissing({
      photography: photographs.map((photo) => ({
        _type: 'reference',
        _key: photo._id,
        _ref: photo._id,
      })),
    }),
  );

  console.log(`Sanity project ${projectId} / dataset ${dataset}${dryRun ? ' (dry run)' : ''}`);
  console.log(
    `  Site settings: ${existing.has('siteSettings') ? 'exists' : 'create'}; navigation: ${
      settings?.count
        ? `kept (${settings.count} items already set)`
        : `set to the ${initialNavigationDocuments().length} initial items`
    }`,
  );
  for (const page of sectionPages) {
    console.log(
      `  Section page ${page._id}: ${existing.has(page._id) ? 'exists, kept' : 'create'}`,
    );
  }

  for (const product of digitalProducts) {
    console.log(
      `  Digital product ${product._id}: ${existing.has(product._id) ? 'exists, kept' : 'create'}`,
    );
  }

  for (const photo of photographs) {
    console.log(
      `  Photo collection ${photo._id}: ${existing.has(photo._id) ? 'exists, kept' : 'create'}`,
    );
  }

  if (dryRun) return;
  await transaction.commit({ visibility: 'sync' });
  console.log('Done. Open /studio to see the content.');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

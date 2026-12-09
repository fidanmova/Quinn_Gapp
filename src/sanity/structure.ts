import { CalendarIcon } from '@sanity/icons/Calendar';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentIcon } from '@sanity/icons/Document';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { HomeIcon } from '@sanity/icons/Home';
import { ImagesIcon } from '@sanity/icons/Images';
import { MobileDeviceIcon } from '@sanity/icons/MobileDevice';
import { UserIcon } from '@sanity/icons/User';
import { VideoIcon } from '@sanity/icons/Video';
import { UsersIcon } from '@sanity/icons/Users';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import type { ComponentType } from 'react';
import type {
  ListItemBuilder,
  StructureBuilder,
  StructureResolver,
  StructureResolverContext,
} from 'sanity/structure';

import { SITE_SECTIONS, sectionPageId, type SectionKey } from '../config/sections';

type Section = (typeof SITE_SECTIONS)[number];

/**
 * Entry collections shown inside each section folder, after its page.
 * `orderable`: a drag-and-drop list; the site uses that order (`orderRank`).
 */
type Collection = { type: string; title: string; orderable?: boolean };

const sectionCollections: Partial<Record<SectionKey, Collection[]>> = {
  home: [{ type: 'client', title: 'Clients' }],
  exhibition: [{ type: 'exhibition', title: 'All exhibitions' }],
  publications: [{ type: 'publication', title: 'Publications' }],
  films: [
    { type: 'film', title: 'Films' },
    { type: 'photoCollection', title: 'Photography projects', orderable: true },
  ],
  'digital-design': [{ type: 'digitalProduct', title: 'Digital products' }],
};

const sectionIcons: Partial<Record<SectionKey, ComponentType>> = {
  home: HomeIcon,
  exhibition: CalendarIcon,
  'digital-design': MobileDeviceIcon,
  films: VideoIcon,
  bio: UserIcon,
  contact: EnvelopeIcon,
};

const homeIcons: Record<string, ComponentType> = {
  client: UsersIcon,
};

/** A fixed document opened directly (no list). */
const fixedDocument = (S: StructureBuilder, title: string, type: string, id: string) =>
  S.listItem()
    .title(title)
    .id(id)
    .icon(DocumentIcon)
    .child(S.document().schemaType(type).documentId(id).title(title));

/** One folder per site section: its page, then its entries. */
const sectionFolder = (
  S: StructureBuilder,
  context: StructureResolverContext,
  section: Section,
): ListItemBuilder => {
  const page =
    section.key === 'home'
      ? fixedDocument(S, 'Home page', 'homePage', 'homePage')
      : fixedDocument(S, `${section.title} page`, 'sectionPage', sectionPageId(section.key));
  const collections = (sectionCollections[section.key] ?? []).map(({ type, title, orderable }) => {
    if (orderable) {
      return orderableDocumentListDeskItem({ type, title, icon: ImagesIcon, S, context });
    }
    const item = S.documentTypeListItem(type).title(title);
    const icon = homeIcons[type];
    return icon ? item.icon(icon) : item;
  });

  return S.listItem()
    .title(section.title)
    .id(`section-${section.key}`)
    .icon(sectionIcons[section.key] ?? DocumentIcon)
    .child(
      S.list()
        .title(section.title)
        .items(collections.length ? [page, S.divider(), ...collections] : [page]),
    );
};

/**
 * Studio desk: one folder per menu section (same order as the site), then
 * global Site settings, where the navigation itself is edited.
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      ...SITE_SECTIONS.map((section) => sectionFolder(S, context, section)),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings'),
        ),
    ]);

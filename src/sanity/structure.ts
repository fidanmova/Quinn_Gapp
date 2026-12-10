import { BookIcon } from '@sanity/icons/Book';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { CogIcon } from '@sanity/icons/Cog';
import { DocumentIcon } from '@sanity/icons/Document';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { HomeIcon } from '@sanity/icons/Home';
import { ImagesIcon } from '@sanity/icons/Images';
import { MobileDeviceIcon } from '@sanity/icons/MobileDevice';
import { ShareIcon } from '@sanity/icons/Share';
import { UserIcon } from '@sanity/icons/User';
import { VideoIcon } from '@sanity/icons/Video';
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

/** New-document template for exhibitions of type "collaboration" (registered in sanity.config.ts). */
export const COLLABORATION_TEMPLATE = 'exhibition-collaboration';

/**
 * Entry collections shown inside each section folder, after its page.
 * `orderable`: a drag-and-drop list; the site uses that order (`orderRank`).
 */
type Collection = {
  type: string;
  title: string;
  orderable?: boolean;
  /** Only documents matching this GROQ filter; new ones start from `template`. */
  filter?: { groq: string; template: string };
};

const sectionCollections: Partial<Record<SectionKey, Collection[]>> = {
  exhibition: [
    {
      type: 'exhibition',
      title: 'Exhibitions',
      filter: { groq: 'coalesce(kind, "exhibition") != "collaboration"', template: 'exhibition' },
    },
    {
      type: 'exhibition',
      title: 'Collaborations',
      filter: { groq: 'kind == "collaboration"', template: COLLABORATION_TEMPLATE },
    },
  ],
  publications: [{ type: 'publication', title: 'Publications', orderable: true }],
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

const collectionIcons: Record<string, ComponentType> = {
  photoCollection: ImagesIcon,
  publication: BookIcon,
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
      : section.key === 'contact'
        ? // No contact page: the footer Contact block is edited here.
          fixedDocument(S, 'Contact details', 'contactDetails', 'contactDetails')
        : fixedDocument(S, `${section.title} page`, 'sectionPage', sectionPageId(section.key));
  const collections = (sectionCollections[section.key] ?? []).map(
    ({ type, title, orderable, filter }) => {
      if (filter) {
        return S.listItem()
          .title(title)
          .id(`${type}-${title.toLowerCase()}`)
          .schemaType(type)
          .child(
            S.documentTypeList(type)
              .title(title)
              .filter(`_type == $type && ${filter.groq}`)
              .params({ type })
              .initialValueTemplates([S.initialValueTemplateItem(filter.template)]),
          );
      }
      if (orderable) {
        return orderableDocumentListDeskItem({
          type,
          title,
          icon: collectionIcons[type],
          S,
          context,
        });
      }
      return S.documentTypeListItem(type).title(title);
    },
  );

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
      S.listItem()
        .title('Social media')
        .id('socialMedia')
        .icon(ShareIcon)
        .child(
          S.list()
            .title('Social media')
            .items([fixedDocument(S, 'Social media links', 'socialMedia', 'socialMedia')]),
        ),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings'),
        ),
    ]);

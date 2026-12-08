import { CalendarIcon } from '@sanity/icons/Calendar';
import { CogIcon } from '@sanity/icons/Cog';
import { CommentIcon } from '@sanity/icons/Comment';
import { DocumentIcon } from '@sanity/icons/Document';
import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { HomeIcon } from '@sanity/icons/Home';
import { UserIcon } from '@sanity/icons/User';
import { VideoIcon } from '@sanity/icons/Video';
import { UsersIcon } from '@sanity/icons/Users';
import type { ComponentType } from 'react';
import type { ListItemBuilder, StructureBuilder, StructureResolver } from 'sanity/structure';

import { SITE_SECTIONS, sectionPageId, type SectionKey } from '../config/sections';

type Section = (typeof SITE_SECTIONS)[number];

/** Entry collections shown inside each section folder, after its page. */
const sectionCollections: Partial<Record<SectionKey, { type: string; title: string }[]>> = {
  home: [
    { type: 'service', title: 'Services' },
    { type: 'client', title: 'Clients' },
    { type: 'testimonial', title: 'Testimonials' },
    { type: 'insight', title: 'Insights' },
  ],
  publications: [{ type: 'publication', title: 'Publications' }],
  films: [{ type: 'film', title: 'Films' }],
};

const sectionIcons: Partial<Record<SectionKey, ComponentType>> = {
  home: HomeIcon,
  exhibition: CalendarIcon,
  films: VideoIcon,
  bio: UserIcon,
  contact: EnvelopeIcon,
};

const homeIcons: Record<string, ComponentType> = {
  client: UsersIcon,
  testimonial: CommentIcon,
};

/** A fixed document opened directly (no list). */
const fixedDocument = (S: StructureBuilder, title: string, type: string, id: string) =>
  S.listItem()
    .title(title)
    .id(id)
    .icon(DocumentIcon)
    .child(S.document().schemaType(type).documentId(id).title(title));

/**
 * Exhibitions: everything, plus Current / Upcoming / Archive views derived from
 * the dates (evaluated when the Studio loads).
 */
const exhibitionLists = (S: StructureBuilder): ListItemBuilder[] => {
  const today = new Date().toISOString().slice(0, 10);
  const view = (id: string, title: string, filter: string) =>
    S.listItem()
      .id(id)
      .title(title)
      .icon(CalendarIcon)
      .child(
        S.documentTypeList('exhibition')
          .title(title)
          .filter(`_type == "exhibition" && ${filter}`)
          .params({ today })
          .defaultOrdering([{ field: 'startDate', direction: 'desc' }]),
      );

  return [
    S.documentTypeListItem('exhibition').title('All exhibitions'),
    view(
      'exhibitions-current',
      'Current',
      'startDate <= $today && (!defined(endDate) || endDate >= $today)',
    ),
    view('exhibitions-upcoming', 'Upcoming', 'startDate > $today'),
    view('exhibitions-archive', 'Archive', 'defined(endDate) && endDate < $today'),
  ];
};

/** One folder per site section: its page, then its entries. */
const sectionFolder = (S: StructureBuilder, section: Section): ListItemBuilder => {
  const page =
    section.key === 'home'
      ? fixedDocument(S, 'Home page', 'homePage', 'homePage')
      : fixedDocument(S, `${section.title} page`, 'sectionPage', sectionPageId(section.key));
  const collections =
    section.key === 'exhibition'
      ? exhibitionLists(S)
      : (sectionCollections[section.key] ?? []).map(({ type, title }) => {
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
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SITE_SECTIONS.map((section) => sectionFolder(S, section)),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings'),
        ),
    ]);

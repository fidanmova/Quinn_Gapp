import type { StructureResolver } from 'sanity/structure';

/** Studio desk structure. Customize when singletons or grouped lists are needed. */
export const structure: StructureResolver = (S) =>
  S.list().title('Content').items(S.documentTypeListItems());

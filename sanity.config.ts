'use client';

/**
 * Sanity Studio configuration, mounted at `/studio` (src/app/studio/[[...tool]]/page.tsx).
 */
import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { apiVersion, dataset, projectId, studioBasePath } from './src/sanity/env';
import { schemaTypes, singletonTypes } from './src/sanity/schemaTypes';
import { COLLABORATION_TEMPLATE, structure } from './src/sanity/structure';

const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

export default defineConfig({
  basePath: studioBasePath,
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "New document" menu.
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
      // "Collaborations" list in the Exhibition folder: new entries start as collaborations.
      {
        id: COLLABORATION_TEMPLATE,
        title: 'Collaboration',
        schemaType: 'exhibition',
        value: { kind: 'collaboration' },
      },
    ],
  },
  document: {
    // …nor duplicated or deleted.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});

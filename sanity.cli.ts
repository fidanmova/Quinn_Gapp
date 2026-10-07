/**
 * Sanity CLI configuration (`npx sanity …`, `npm run typegen`).
 */
import { defineCliConfig } from 'sanity/cli';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export default defineCliConfig({
  api: { projectId, dataset },
  schemaExtraction: {
    path: './src/sanity/extract.json',
    enforceRequiredFields: true,
  },
  typegen: {
    path: './src/**/*.{ts,tsx}',
    schema: './src/sanity/extract.json',
    generates: './src/sanity/types.ts',
  },
});

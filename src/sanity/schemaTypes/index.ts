import type { SchemaTypeDefinition } from 'sanity';

/**
 * All Studio schema types. Convention:
 * - `documents/` — top-level document types (one file each, `defineType`)
 * - `objects/`   — reusable object/field types shared between documents
 * Register every type in this array.
 */
export const schemaTypes: SchemaTypeDefinition[] = [];

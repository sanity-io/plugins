import { FolderIcon, SyncIcon } from '@sanity/icons';
import { lazy, Suspense } from 'react';
import { ListItem } from 'sanity/structure';

import type { BulkActionsTableProps } from './BulkActionsTableView';
import createEmitter from './createEmitter';
import { CreateBulkActionsTableConfig } from './types';

const LazyBulkActionsTableView = lazy(() => import('./BulkActionsTableView'));

const BulkActionsTableParent = (props: BulkActionsTableProps) => (
  <Suspense fallback={null}>
    <LazyBulkActionsTableView {...props} />
  </Suspense>
);

/**
 * Creates a bulk actions table for managing documents in Sanity Studio
 * @public
 */
function createBulkActionsTable(
  config: CreateBulkActionsTableConfig,
): ListItem {
  // Validate required parameters
  if (!config) {
    throw new Error(`
      Configuration object is required.
      Example: createBulkActionsTable({type: 'category', S, context})
    `);
  }

  if (!config.type || typeof config.type !== 'string') {
    throw new Error(`
      'type' parameter is required and must be a string.
      The type should match a document schema type in your Sanity project.
      Example: createBulkActionsTable({type: 'post', S, context})
    `);
  }

  if (!config.context) {
    throw new Error(`
      'context' parameter is required.
      This should be the ConfigContext provided by the structure resolver.
      Example: structure: (S, context) => createBulkActionsTable({type: 'post', S, context})
    `);
  }

  if (!config.S) {
    throw new Error(`
      'S' (StructureBuilder) parameter is required.
      This should be the StructureBuilder provided by the structure resolver.
      Example: structure: (S, context) => createBulkActionsTable({type: 'post', S, context})
    `);
  }

  // Validate optional parameters
  if (config.title !== undefined && typeof config.title !== 'string') {
    throw new Error(`
      'title' parameter must be a string when provided.
      Example: createBulkActionsTable({type: 'post', S, context, title: 'Blog Posts'})
    `);
  }

  if (
    config.apiVersion !== undefined &&
    typeof config.apiVersion !== 'string'
  ) {
    throw new Error(`
      'apiVersion' parameter must be a string when provided.
      Example: createBulkActionsTable({type: 'post', S, context, apiVersion: '2024-03-12'})
    `);
  }

  const { type, context, S, title, icon, apiVersion = '2024-03-12' } = config;
  const { schema, getClient } = context;
  const client = getClient({ apiVersion });

  const refresh = createEmitter();

  return S.listItem()
    .id(type)
    .title(title || type)
    .icon(icon || FolderIcon)
    .child(
      Object.assign(S.documentTypeList(type).serialize(), {
        // Prevents the component from re-rendering when switching documents
        __preserveInstance: true,
        // Prevents the component from NOT re-rendering when switching listItems
        key: type,
        type: 'component',
        options: { type, client, schema, refresh, title },
        component: BulkActionsTableParent,
        menuItems: [
          S.menuItem()
            .title('Refresh')
            .icon(SyncIcon)
            .action(refresh.notify)
            .serialize(),
        ],
      }),
    )
    .serialize();
}

export default createBulkActionsTable;

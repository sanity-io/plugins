# Cross Dataset Duplicator

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/@sanity/cross-dataset-duplicator/badge.svg)](https://are-we-v6-yet.sanity.dev/package/@sanity/cross-dataset-duplicator)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/@sanity/cross-dataset-duplicator/badge.svg)](https://are-we-v7-yet.sanity.dev/package/@sanity/cross-dataset-duplicator)

> [!CAUTION]
> **This package is deprecated.** Don't use it in new projects, and migrate existing projects away from it.
>
> The plugin stores a Sanity API token in a document in your dataset, `secrets.CrossDatasetDuplicator`. Anyone who can read that document can use the token with all of its permissions, even if their own access is more limited. That includes read-only project members, read-only API tokens, and anyone with an export or a copy of the dataset.
>
> If you have used this plugin, [revoke the stored token and migrate](#migrating-from-this-plugin). Uninstalling the plugin does not remove the token.

Sanity Studio Tool and Document Action for empowering content editors to migrate Documents and Assets between Sanity Datasets and Projects from inside the Studio.

## Migrating from this plugin

### 1. Revoke and delete the stored token

1. Delete the API token under **API > Tokens** in [Manage](https://www.sanity.io/manage). Do this first: deleting the document does not invalidate the token, which can live on in document history, exports and dataset copies. If anything else uses the same token, create a new one for it afterwards.
2. Delete the `secrets.CrossDatasetDuplicator` document from every dataset you used the plugin in, and from any dataset copied or imported from one of those:

   ```sh
   npx sanity@latest documents delete secrets.CrossDatasetDuplicator --dataset production
   ```

3. Remove `crossDatasetDuplicator()` and any other imports from this package from your Studio, uninstall the package and redeploy. Until then the plugin asks for a new token when it is opened. Don't enter one.

### 2. Choose a replacement

None of these store a token in your content. Run the CLI commands from your Studio folder.

**Copy a whole dataset within a project.** Use [Cloud Clone](https://www.sanity.io/docs/content-lake/how-to-use-cloud-clone-for-datasets), available on the Enterprise plan:

```sh
npx sanity@latest dataset copy production staging
```

**Copy a whole dataset between projects, or without Cloud Clone.** Export it, then import the file. Both commands use your own CLI login:

```sh
npx sanity@latest dataset export production production.tar.gz
npx sanity@latest dataset import production.tar.gz staging --project <target-project-id>
```

Add `--missing` to the import to skip documents that already exist, or `--replace` to overwrite them.

**Copy selected documents.** Write a script with [`@sanity/client`](https://www.sanity.io/docs/apis-and-sdks/js-client-getting-started) and run it outside the Studio. Locally, `npx sanity exec script.ts --with-user-token` uses your own CLI login. In CI or on a server, read a token from an environment variable.

**Copy documents automatically when they change.** Use a [Sanity Function](https://www.sanity.io/docs/functions/functions-introduction), and keep any token it needs in a [function environment variable](https://www.sanity.io/docs/functions/function-env-vars).

**Stage or preview content before publishing.** You may not need a second dataset. Look at [visual editing](https://www.sanity.io/docs/visual-editing/introduction-to-visual-editing), [perspectives](https://www.sanity.io/docs/content-lake/perspectives) and [content releases](https://www.sanity.io/docs/user-guides/content-releases).

Give each token only the permissions it needs, and never put one in a `SANITY_STUDIO_` environment variable. Those are bundled into the Studio's JavaScript, where anyone who can load the Studio can read them.

## Installation

```
npm install --save @sanity/cross-dataset-duplicator
```

or

```
yarn add @sanity/cross-dataset-duplicator
```

### Important Notes

This plugin is designed as a convenience for Authors to make small, infrequent content migrations between Datasets.

- This plugin should be used in conjunction with a reliable backup strategy.
- Proceed with caution as this plugin can instantly write changes to Datasets.
- Larger migrations may take more time, especially with Assets. Trying to upload them all at once could result in a rate-limiting issue, so the plugin mitigates this by limiting simultaneous asset uploads to 3.
- If an Asset is already present at the destination, there's no need to duplicate it again.
- Before starting a Duplication you can select which Documents and Assets to include. Migrations will fail if every Referenced Document or Asset is not included in the transaction or is already present at the destination Dataset.

## Tool

The **Duplicate** Tool allows you to migrate Documents that are returned from any GROQ query.

![Cross Dataset Duplicator Tool in Sanity Studio](./img/cdd-tool.png)

## Document Action

The **Duplicate to...** Document Action allows you to migrate an individual Document.

![Cross Dataset Duplicator Action in Sanity Studio](./img/cdd-action.png)

## Required Setup

### 1. Workspaces

You must have more than one [Workspace configured](https://www.sanity.io/docs/config-api-reference#37c85e3072b2) to use this plugin.

All Datasets and Project IDs set up as Workspaces will become selectable "destinations" for Migrations.

Once set up, you will see a dropdown menu next to the Search bar in the Studio with the Datasets you have configured.

### 2. Configuration

The plugin has some configuration options. These can be set by adding a config file to your Studio

```ts
// ./sanity.config.ts

import {crossDatasetDuplicator} from '@sanity/cross-dataset-duplicator'
import {defineConfig} from 'sanity'

export default defineConfig({
  // all other settings...
  plugins: [
    // all other plugins...
    crossDatasetDuplicator({
      // Required settings to show document action
      types: ['article', 'page'],
      // Optional settings
      apiVersion: '2025-02-19',
      tool: true,
      filter: '_type != "product"',
      follow: [],
      queries: [
        {
          label: 'All articles',
          query: '_type == "article"',
        },
      ],
      migrationFilters: [
        {
          sourceDataset: 'production',
          targets: [{dataset: 'staging'}],
        },
      ],
    }),
  ],
})
```

#### Options:

- `tool` (boolean, default: true) – Set whether the Migration **Tool** is enabled.
- `types` (Array[String], default: []) – Set which Schema Types the Migration Action should be enabled in.
- `filter` (String, default: undefined) - Set a predicate for documents when gathering dependencies.
- `follow` (("inbound" | "outbound")[], default: ["outbound"]) – Add buttons to allow the user to begin with just the existing document or first fetch all inbound references.
- `queries`(Array[{label: string, query: string}], default: []) - Add button to allow the query to be populate with predefined useful queries.
- `migrationFilters` (Array[{ sourceDataset: string, targets: Array[{ projectId?: string, dataset: string }] }], default: []) – Restrict which Datasets and Projects are allowed as destinations when migrating from a given source Dataset. If no filter is configured for a source Dataset, all Workspaces are allowed as targets (the default behaviour). When a target omits `projectId`, only Workspaces in the same Project as the source are allowed. This helps prevent accidental duplication to the wrong Dataset.

#### Action Options

The Document Action has additional config options:

- `onDuplicated` (`() => Promise<void>`, default: undefined) - fire a callback after documents have been duplicated.

The `onDuplicated` callback could be used to update update metadata after documents have been synced, or to perform arbitrary cleanup tasks like closing the dialog:

```tsx
const DuplicatorAction = ({published, onComplete}: DocumentActionProps) => {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [duplicated, setDuplicated] = useState(false)

  return {
    label: 'Duplicate',
    title: 'Duplicate',
    tone: 'positive',
    disabled: submitting || duplicated,
    loading: submitting,
    icon: PublishIcon,
    dialog: dialogOpen &&
      published && {
        type: 'popover',
        title: 'Cross Dataset Duplicator',
        content: (
          <CrossDatasetDuplicatorAction
            docs={[published]}
            onDuplicated={async () => {
              alert('data migrated')
              await new Promise((resolve) => {
                setTimeout(() => {
                  setDialogOpen(false)
                  setDuplicated(true)
                  resolve()
                }, 1000)
              })
            }}
          />
        ),
        onHandle: () => setDialogOpen(true),
        onClose: () => {
          onComplete()
          setDialogOpen(false)
          setSubmitting(false)
        },
      },
  }
}
```

### 3. Authentication Key

To Duplicate the original files of Assets, an API Token with Viewer permissions is required. You will be prompted for this the first time you attempt to use either the Tool or Document Action on any Dataset.

This plugin uses [Sanity Secrets](https://github.com/sanity-io/sanity-studio-secrets/) to store the token in the Dataset itself, which is why it is deprecated.

You can [create API tokens in Manage](https://sanity.io/manage)

### 4. CORS origins

If you want to duplicate data across different projects, you need to enable CORS for the different hosts. This allows different projects to connect through the project API. CORS origins configuration can be found on your project page, under the API tab.

## Future feature ideas

- Save predefined GROQ queries in the Tool to make bulk repeated Migrations simpler
- Config options for permissions/user role checks

## License

[MIT](LICENSE) © Sanity.io

# Sanity Table Plugin

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/@sanity/table/badge.svg)](https://are-we-v6-yet.sanity.dev/package/@sanity/table)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/@sanity/table/badge.svg)](https://are-we-v7-yet.sanity.dev/package/@sanity/table)

> [!CAUTION]
> **This package is deprecated.** Don't use it in new projects, and migrate existing projects away from it.
>
> The Portable Text Editor in Sanity Studio v6.6.0 and later has built-in table editing. See [how to add tables to Sanity Studio](https://www.sanity.io/docs/studio/portable-text-editor-configuration#tblh2).
>
> The built-in tables store rich text in each cell, while this plugin stores plain strings. Existing `@sanity/table` content needs to be migrated to the new shape before it can be edited with the built-in table editing.

This is a (triple) fork of the Sanity Plugin Table, now maintained by Sanity.io.

![example](https://user-images.githubusercontent.com/8467307/48703530-e369be00-ebeb-11e8-8299-14812461aee8.gif)

## Acknowledgements

Big thanks to the original contributors for their work!

- Original version: [rdunk/sanity-plugin-table](https://github.com/rdunk/sanity-plugin-table).
- Further improvements in fork [MathisBullinger/sanity-plugin-another-table](https://github.com/MathisBullinger/sanity-plugin-another-table).
- Initial Studio port: [bitfo/sanity-plugin-table](https://github.com/bitfo/sanity-plugin-table)

## Disclaimer

Sometimes a table is just what you need.
However, before using the Table plugin, consider if there are other ways to model your data that are:

- easier to edit and validate
- easier to query

Approaching your schemas in a more structured manner can often pay dividends down the line.

## Install

Install using npm

```bash
$ npm i --save @sanity/table
```

## Usage

Add the plugin to your project configuration. Then use the type in your schemas

```js
// sanity.config.ts

import {table} from '@sanity/table'
import {defineConfig} from 'sanity'

export default defineConfig({
  name: 'default',
  title: 'My Cool Project',
  projectId: 'my-project-id',
  dataset: 'production',
  plugins: [
    // Include the table plugin
    table(),
  ],
  schema: {
    types: [
      {
        name: 'product',
        title: 'Product',
        type: 'document',
        fields: [
          {
            // Include the table as a field
            // Giving it a semantic title
            name: 'sizeChart',
            title: 'Size Chart',
            type: 'table',
          },
        ],
      },
    ],
  },
})
```

## Configuration

You can optionally configure the `_type` used for the row object in the table schema by passing a `rowType` when adding the plugin. For most users this is unnecessary, but it can be useful if you are migrating from a legacy table plugin.

```js
export default defineConfig({
  // ...
  plugins: [
    table({
      rowType: 'my-custom-row-type',
    }),
  ],
  // ...
})
```

## License

[MIT](LICENSE) © ʞunp ʇɹǝdnɹ, Mathis Bullinger, Dave Lucia and Sanity.io

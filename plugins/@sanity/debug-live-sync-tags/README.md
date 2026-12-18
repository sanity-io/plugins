# @sanity/debug-live-sync-tags

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/@sanity/debug-live-sync-tags/badge.svg)](https://are-we-v6-yet.sanity.dev/package/@sanity/debug-live-sync-tags)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/@sanity/debug-live-sync-tags/badge.svg)](https://are-we-v7-yet.sanity.dev/package/@sanity/debug-live-sync-tags)

## Installation

```bash
npm install --save @sanity/debug-live-sync-tags
```

or

```bash
pnpm add @sanity/debug-live-sync-tags
```

or

```
yarn add @sanity/debug-live-sync-tags
```

## Usage

Add it as a plugin in sanity.config.ts:

```js
import {debugLiveSyncTags} from '@sanity/debug-live-sync-tags'
import {defineConfig} from 'sanity'

export default defineConfig({
  // ...
  plugins: [debugLiveSyncTags()],
})
```

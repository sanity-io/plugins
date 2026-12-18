# sanity-plugin-shopify-assets

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-shopify-assets/badge.svg)](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-shopify-assets)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-shopify-assets/badge.svg)](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-shopify-assets)

Select assets from your Shopify store in the context of your Sanity Studio. This plugin allows you to serve assets from the Shopify CDN in your frontends.

## Installation

```
npm install sanity-plugin-shopify-assets
```

## Usage

Add it as a plugin in sanity.config.ts (or .js):

```ts
import {defineConfig} from 'sanity'
import {shopifyAssets} from 'sanity-plugin-shopify-assets'

export const defineConfig({
    //...
    plugins: [
        shopifyAssets({
          shopifyDomain: '*.myshopify.com'
        })
    ]
})
```

Simply update the `shopifyDomain` to your store URL. You'll need to install the [Sanity Connect](https://www.sanity.io/docs/sanity-connect-for-shopify) app on your store to handle authorisation. You'll need to ensure the Sync content from Sanity to Shopify option is enabled within the Sanity Connect app.

Then you can enable the asset selector on a field:

```ts
import {defineType, defineField} from 'sanity'

export const myDocumentSchema = defineType({
  type: 'document',
  name: 'article',
  fields: [
    defineField({
      type: 'shopify.asset',
      name: 'shopifyAsset',
    }),
  ],
})
```

It's also possible to define the Shopify domain on the field level, which allows you to retrieve assets from different stores. Each store must be connected to your Sanity project via the Sanity Connect app. In order to do this, simply declare the `shopifyDomain` on the field:

```ts
defineField({
  type: 'shopify.asset',
  name: 'shopifyAsset',
  options: {
    shopifyDomain: '*.myshopify.com'
  }
}),
```

Asset requests use the active Studio dataset unless you set `dataset`. Use this when the workspace edits a different dataset from the one Sanity Connect syncs with Shopify. A field-level `dataset` overrides the plugin value. Other fields keep the plugin value, or the active Studio dataset when the plugin does not set one.

```ts
shopifyAssets({
  shopifyDomain: '*.myshopify.com',
  dataset: 'production',
})
```

```ts
defineField({
  type: 'shopify.asset',
  name: 'shopifyAsset',
  options: {
    shopifyDomain: '*.myshopify.com',
    dataset: 'production',
  },
})
```

## Example of resulting object

```jsonc
{
  "id": "gid://shopify/MediaImage/21154034647345",
  "url": "https://cdn.shopify.com/s/files/1/0555/4906/7569/files/Green_1.jpg?v=1665668073",
  "type": "image", // image, video, or file
  "meta": {
    "fileSize": 362812,
    "alt": "",
    "width": 3169,
    "height": 3169,
    "duration": 60, // video only
  },
  "preview": {
    "url": "https://cdn.shopify.com/s/files/1/0555/4906/7569/files/Green_1.jpg?v=1665668073",
    "width": 3169,
    "height": 3169,
  },
  "filename": "Green_1.jpg",
}
```

## License

[MIT](LICENSE) © Sanity.io

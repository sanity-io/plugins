# sanity-plugin-cloudinary

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-cloudinary/badge.svg)](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-cloudinary)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-cloudinary/badge.svg)](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-cloudinary)

## Installation

```
pnpm add sanity-plugin-cloudinary
```

or

```
npm install --save sanity-plugin-cloudinary
```

or

```
yarn add sanity-plugin-cloudinary
```

## Usage

There are three plugins in this package:

- `cloudinaryAssetSourcePlugin` - use this if you intend to serve Cloudinary images from the Sanity CDN
- `cloudinarySchemaPlugin` - use this if you intend to serve Cloudinary images from the Cloudinary CDN
- `cloudinaryReferencePlugin` - use this if you want to reference Cloudinary assets as document references

Also see notes below on how Cloudinary config should be provided.

## Cloudinary as a Sanity asset

### Add Cloudinary as an asset source to all images

```js
import {defineConfig} from 'sanity'
import {cloudinaryAssetSourcePlugin} from 'sanity-plugin-cloudinary'

export default defineConfig({
  /*...*/
  plugins: [cloudinaryAssetSourcePlugin()],
})
```

### Fine tune image sources

```js
import {defineConfig} from 'sanity'
import {cloudinaryImageSource} from 'sanity-plugin-cloudinary'

export default defineConfig({
  /*...*/
  form: {
    image: {
      assetSources: (previousAssetSources, context) => {
        if (context.currentUser?.roles.includes('cloudinaryAccess')) {
          // appends cloudinary as an asset source
          return [...previousAssetSources, cloudinaryImageSource]
        }
        if (context.currentUser?.roles.includes('onlyCloudinaryAccess')) {
          // only use cloudinary as an asset source
          return [cloudinaryImageSource]
        }
        // don't add cloudinary as an asset source
        return previousAssetSources
      },
    },
  },
})
```

## Cloudinary assets

```js
import {defineConfig} from 'sanity'
import {cloudinarySchemaPlugin} from 'sanity-plugin-cloudinary'

export default defineConfig({
  /*...*/
  plugins: [cloudinarySchemaPlugin()],
})
```

Now you can declare a field to be `cloudinary.asset` in your schema

```javascript
    {
      type: "cloudinary.asset",
      name: "image",
      description: "This asset is served from Cloudinary",
    }
```

## Cloudinary Reference Assets

This plugin mode allows you to store Cloudinary assets as document references, which can be useful for reusing the same asset across multiple documents.

```js
import {defineConfig} from 'sanity'
import {cloudinaryReferencePlugin} from 'sanity-plugin-cloudinary'

export default defineConfig({
  /*...*/
  plugins: [cloudinaryReferencePlugin()],
})
```

Now you can declare a field to be a reference to a Cloudinary asset:

```javascript
{
  type: "cloudinaryAssetReference",
  name: "image",
  description: "This is a reference to a Cloudinary asset document",
}
```

The plugin creates and maintains document references automatically. When you select an asset through the Cloudinary Media Library, it will:

1. Create a `cloudinaryAssetDocument` if the asset doesn't exist yet in your dataset
2. Update the asset if it already exists
3. Store a reference to the asset document in your current document

This approach is particularly useful for:

- Reusing the same assets across multiple documents
- Updating assets in one place and having the changes reflected everywhere
- Managing assets separately from the content that uses them

## Config

Includes easy configuration of your cloudname and api key, stored safely in your dataset as a private document.
<img width="919" alt="Screen Shot 2021-03-22 at 10 55 56 PM" src="https://user-images.githubusercontent.com/38528/112100069-c3eb5300-8b61-11eb-81f8-189e8fcd56b8.png">

Uses Cloudinary media library for selecting assets and transformations

<img width="1416" alt="Screen Shot 2021-03-22 at 10 33 58 PM" src="https://user-images.githubusercontent.com/38528/112098236-b41e3f80-8b5e-11eb-9ee2-aa243420cf03.png">

<img width="996" alt="Screen Shot 2021-03-22 at 10 07 52 PM" src="https://user-images.githubusercontent.com/38528/112096210-0f4e3300-8b5b-11eb-9f26-45481df878ba.png">

## In arrays

If you use this type in an array, you will have additional array functions for adding multiple assets at once, and for configuring the connection to Cloudinary.

```javascript
{
  type: "array",
  name: "cloudinaryList",
  description: "This asset is served from Cloudinary",
  of: [{ type: "cloudinary.asset" }]
}
```

<img width="571" alt="image" src="https://user-images.githubusercontent.com/835514/223700970-ee536da7-57b1-4ada-add7-57d7179f462e.png">

## Content

Here is an example of which data is stored on your document after selecting an asset.

```json
{
  "public_id": "29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x",
  "resource_type": "image",
  "type": "upload",
  "format": "jpg",
  "version": 1616474653,
  "url": "http://res.cloudinary.com/dzwiku20l/image/upload/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
  "secure_url": "https://res.cloudinary.com/dzwiku20l/image/upload/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
  "width": 2400,
  "height": 1344,
  "bytes": 547710,
  "duration": null,
  "tags": [],
  "context": {
    "custom": {
      "alt": "alternative text for image"
    }
  },
  "created_at": "2021-03-23T04:44:13Z",
  "access_mode": "public",
  "_version": 1,
  "_type": "cloudinary.asset"
}
```

Note: The `_version` in the data here refers to the schema version of this plugin, should the way it stores the data from Cloudinary change in the future.

## Transformations

You can create a transformation when selecting the asset, and this information is previewed and stored

<img width="915" alt="Screen Shot 2021-03-22 at 10 37 27 PM" src="https://user-images.githubusercontent.com/38528/112098534-30b11e00-8b5f-11eb-8a42-d4674d013148.png">

```json
{
  "public_id": "29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x",
  "resource_type": "image",
  "type": "upload",
  "format": "jpg",
  "version": 1616474653,
  "url": "http://res.cloudinary.com/dzwiku20l/image/upload/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
  "secure_url": "https://res.cloudinary.com/dzwiku20l/image/upload/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
  "width": 2400,
  "height": 1344,
  "bytes": 547710,
  "duration": null,
  "tags": null,
  "context": {
    "custom": {
      "alt": "alternative text for image"
    }
  },
  "created_at": "2021-03-23T04:44:13Z",
  "derived": [
    {
      "url": "http://res.cloudinary.com/dzwiku20l/image/upload/a_45/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
      "secure_url": "https://res.cloudinary.com/dzwiku20l/image/upload/a_45/v1616474653/29b4a88182b4cb50330011d23a29bcb371bd5886-2400x1344_lzcx7x.jpg",
      "raw_transformation": "a_45"
    }
  ],
  "access_mode": "public",
  "_version": 1,
  "_type": "cloudinary.asset"
}
```

## Video

Video assets gets a video player preview in the Studio

<img width="709" alt="Screen Shot 2021-03-22 at 10 42 04 PM" src="https://user-images.githubusercontent.com/38528/112098938-d49ac980-8b5f-11eb-8c1f-fb269ac289cf.png">

```json
{
  "public_id": "Make_it_happen_together.-WWa8qtgD0f0_nucpr9",
  "resource_type": "video",
  "type": "upload",
  "format": "mp4",
  "version": 1616474928,
  "url": "http://res.cloudinary.com/dzwiku20l/video/upload/v1616474928/Make_it_happen_together.-WWa8qtgD0f0_nucpr9.mp4",
  "secure_url": "https://res.cloudinary.com/dzwiku20l/video/upload/v1616474928/Make_it_happen_together.-WWa8qtgD0f0_nucpr9.mp4",
  "width": 1920,
  "height": 1080,
  "bytes": 3937717,
  "duration": 24.1,
  "tags": [],
  "metadata": [],
  "created_at": "2021-03-23T04:48:48Z",
  "access_mode": "public",
  "_version": 1,
  "_type": "cloudinary.asset"
}
```

### Video preview options

By default the preview player streams the stored URL, which is the full-size original. To
cut the bandwidth previews use, pass `videoPreview` to `cloudinarySchemaPlugin` (or
`cloudinaryReferencePlugin`). Every option is off unless you set it.

```javascript
cloudinarySchemaPlugin({
  videoPreview: {
    // Play a small copy instead of the original
    transformation: 'q_auto,w_640',
    // Load nothing until the editor presses play
    preload: 'none',
    // Show a still of the first frame before playback
    poster: true,
  },
})
```

- `transformation`: Cloudinary generates the transformed video the first time it's
  requested, and that counts toward your plan's transformation usage. It saves the most when
  originals are large or previewed often. If Cloudinary rejects the transformation (for
  example, because the original is over your plan's limit for on-the-fly video
  transformations), the player falls back to the original.
- `preload`: `'none'` stops the browser from downloading any video before playback. It
  doesn't create any transformations.
- `poster`: one image per video, built from the first frame with `transformation` applied
  if set.

Signed URLs, private or authenticated assets, and videos with a Media Library derived
transformation always play as stored.

## License

MIT-licensed. See LICENSE.

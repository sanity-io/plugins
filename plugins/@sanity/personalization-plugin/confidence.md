# @sanity/personalization-plugin - Confidence

> This is a **Sanity Studio** plugin.

This plugin allows users to add a/b/n testing experiments to individual fields, using the flags and variants of the [Confidence](https://confidence.spotify.com/) experimentation platform.

- [@sanity/personalization-plugin - Confidence](#sanitypersonalization-plugin---confidence)
  - [Installation](#installation)
  - [Usage](#usage)
  - [Loading Experiments](#loading-experiments)
  - [Assigning Variants on Your Site](#assigning-variants-on-your-site)
  - [Ownership and Support](#ownership-and-support)

This plugin is built on top of the `fieldLevelExperiments` export so see the main readme for details of:

- [Using complex field configurations](./README.md#using-complex-field-configurations)
- [Validation of individual array items](./README.md#validation-of-individual-array-items)
- [Shape of stored data](./README.md#shape-of-stored-data)
- [Querying data](./README.md#querying-data)

## Installation

```sh
npm install @sanity/personalization-plugin
```

## Usage

Add it as a plugin in `sanity.config.ts` (or .js):

```ts
import {fieldLevelExperiments} from '@sanity/personalization-plugin/confidence'
import {defineConfig} from 'sanity'

export default defineConfig({
  //...
  plugins: [
    //...
    fieldLevelExperiments({
      fields: ['string'],
      region: 'eu', // the region of your Confidence account: 'eu' or 'us'
      confidenceClient: 'web', // optional, only list flags enabled for this Confidence client
      labels: {team: 'marketing'}, // optional, only list flags that have all of these labels
    }),
  ],
})
```

This will register two new fields to the schema, based on the setting passed into `fields:`

- `experimentString` an object field with a `string` field called `default`, a `string` field called `experimentId` and an array field of type:
- `variantString` an object field with a `string` field called `value`, a `string` field called `variantId`, a `string` field called `experimentId`.

Use the experiment field in your schema like this:

```ts
//for Example in post.ts

fields: [
  defineField({
    name: 'title',
    type: 'experimentString',
  }),
]
```

## Loading Experiments

The plugin reads flags from Confidence with an API client, so you need a Confidence account ([sign up](https://app.confidence.spotify.com/signup)). To create the API client:

1. Go to **Admin → API Clients** and create an API client.
2. Give it read-only access to flags: create a policy that grants the API client the **Flags Reader** role (**Admin → Policies**).

This plugin uses [@sanity/studio-secrets](https://www.npmjs.com/package/@sanity/studio-secrets) for storing the API client ID and secret. The first time you open a document that has an experiment you will be asked to provide them. They are stored in a private document on the dataset, so use an API client that can only read flags.

That document is still included in any export of the dataset. See the [@sanity/studio-secrets caveat](https://github.com/sanity-io/plugins/tree/main/plugins/@sanity/studio-secrets#caveat).

Once you have entered the credentials, the plugin lists the flags in your Confidence account and their variants. Archived flags and flags without variants are left out. If flags are updated in Confidence you will need to refresh the page.

The values stored for an experiment are the flag name (`hero-test` for `flags/hero-test`) and the variant name (`treatment` for `flags/hero-test/variants/treatment`).

## Assigning Variants on Your Site

Resolve the flag with the [Confidence SDK](https://www.npmjs.com/package/@spotify-confidence/sdk) and pass the variant name to your query. Confidence logs the exposure when the flag is resolved, so no extra tracking call is needed.

```ts
import {Confidence} from '@spotify-confidence/sdk'

const confidence = Confidence.create({
  clientSecret: process.env.CONFIDENCE_CLIENT_SECRET, // a backend client secret, not the API client
  environment: 'backend',
  region: 'eu',
  timeout: 1000,
})

const evaluation = await confidence
  .withContext({targeting_key: visitorId})
  .evaluateFlag('hero-test', {})
const variant = evaluation.reason === 'MATCH' ? evaluation.variant.split('/').at(-1) : undefined

const page = await sanityClient.fetch(
  `*[_type == "page"][0]{
    "title": coalesce(
      title.variants[experimentId == $experiment && variantId == $variant][0].value,
      title.default
    )
  }`,
  {experiment: 'hero-test', variant},
)
```

## Ownership and Support

The Confidence export is maintained by the Confidence team at Spotify. Report bugs and ask questions in this repository's [issues](https://github.com/sanity-io/plugins/issues), mentioning Confidence in the title.

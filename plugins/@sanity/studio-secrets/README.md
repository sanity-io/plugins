# @sanity/studio-secrets

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/@sanity/studio-secrets/badge.svg)](https://are-we-v6-yet.sanity.dev/package/@sanity/studio-secrets)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/@sanity/studio-secrets/badge.svg)](https://are-we-v7-yet.sanity.dev/package/@sanity/studio-secrets)

> [!CAUTION]
> **This package is deprecated.** Don't use it in new projects, and migrate existing projects away from it.
>
> The package stores secrets as plain text in a document in your dataset, `secrets.<namespace>`. Anyone who can read that document can read the secrets. That typically includes read-only project members and API tokens, and anyone with an export or a copy of the dataset.
>
> Keep secrets on the server instead, for example in a [Sanity Function](#use-a-sanity-function) with environment variables. If you have used this package, [move and rotate your secrets](#migrating-from-this-package). Uninstalling it does not remove them.

React hooks and UI for reading and managing secrets in a Sanity Studio.

## What to use instead

The Studio runs in the browser, so any secret it uses can be read by the person using it. Instead of giving the Studio the secret, move the code that needs it to a server.

| You want to                                                   | Use                                                                                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Call an external API when content changes                     | A [document function](#use-a-sanity-function)                                                                         |
| Show or select data from an external API in the Studio        | A [scheduled function](https://www.sanity.io/docs/functions/scheduled-function-quickstart) that syncs it to documents |
| Get an immediate response from an external API, like a search | A [PubSub function](#invoke-a-function-from-the-studio) that the Studio invokes                                       |
| Do the same for users who can't invoke functions              | [Your own API endpoint](#use-your-own-api-endpoint)                                                                   |
| Configure the Studio with values that aren't secret           | [`SANITY_STUDIO_` environment variables](#studio-environment-variables-are-not-secret)                                |

### Use a Sanity Function

[Sanity Functions](https://www.sanity.io/docs/functions/functions-introduction) run on Sanity's infrastructure, and their [environment variables](https://www.sanity.io/docs/functions/function-env-vars) never reach the browser or your dataset. The Studio and the function communicate through documents: an editor changes a document, the function calls the API and writes the result back, and the Studio shows it in real time.

This example looks up stock levels when the `sku` of a published product changes. If you haven't used Functions before, start with the [quick start](https://www.sanity.io/docs/functions/function-quickstart).

1. Define the function in your blueprint:

   ```ts
   // sanity.blueprint.ts
   import {defineBlueprint, defineDocumentFunction} from '@sanity/blueprints'

   export default defineBlueprint({
     resources: [
       defineDocumentFunction({
         name: 'sync-inventory',
         event: {
           on: ['create', 'update'],
           filter: '_type == "product" && defined(sku) && delta::changedAny(sku)',
           projection: '{_id, sku}',
         },
       }),
     ],
   })
   ```

2. Read the secret from `process.env` in the function:

   ```ts
   // functions/sync-inventory/index.ts
   import {createClient} from '@sanity/client'
   import {documentEventHandler} from '@sanity/functions'

   export const handler = documentEventHandler<{_id: string; sku: string}>(
     async ({context, event}) => {
       const apiKey = process.env.INVENTORY_API_KEY
       if (!apiKey) throw new Error('INVENTORY_API_KEY is not set')

       const {_id, sku} = event.data
       const response = await fetch(
         `https://api.example.com/inventory/${encodeURIComponent(sku)}`,
         {headers: {Authorization: `Bearer ${apiKey}`}},
       )
       if (!response.ok) throw new Error(`Inventory API responded with ${response.status}`)
       const {stock} = await response.json()

       const client = createClient({...context.clientOptions, apiVersion: '2026-12-01'})
       await client.createOrReplace(
         {
           _id: `inventory-${_id}`,
           _type: 'inventory',
           product: {_type: 'reference', _ref: _id, _weak: true},
           stock,
         },
         // Don't write to the dataset when testing locally
         {dryRun: context.local},
       )
     },
   )
   ```

   Writing to a separate document keeps the function from triggering itself, and from having its result overwritten when an editor publishes an open draft. Only write back what everyone who can read the dataset may see, never the secret.

3. Test it locally with a real product. Set the secret in your shell first, since deployed variables aren't available locally:

   ```sh
   export INVENTORY_API_KEY=your-api-key
   npx sanity@latest functions test sync-inventory --document-id <product-id> --dataset production --with-user-token
   ```

4. Deploy, then add the secret. The function has to be deployed before you can add variables to it:

   ```sh
   npx sanity@latest blueprints deploy
   npx sanity@latest functions env add sync-inventory INVENTORY_API_KEY "$INVENTORY_API_KEY"
   ```

Environment variables belong to a single function, so add the secret to each function that needs it. To rotate a secret, run `functions env add` again with the new value. You don't need to redeploy.

### Invoke a function from the Studio

Document functions run in the background and don't return a response to the Studio. If you need an answer right away, use a [PubSub function](https://www.sanity.io/docs/functions/pubsub-function-quickstart) and [invoke it with the Sanity client](https://github.com/sanity-io/client#invoking-functions). With `{sync: true}`, the call waits for the function and resolves with what it returns.

The client calls the function as the signed-in user, who needs the `sanity.project.functions.invoke` permission. The built-in Editor role includes it, and roles that can deploy can also invoke functions. For custom roles, grant it with the [Access API](https://www.sanity.io/docs/http-reference/access-api). This applies to functions in a project-scoped stack.

> [!IMPORTANT]
> Anyone with this permission can call the function directly, with any input. Validate the input, limit the function to the operations the Studio needs, and never return the secret.

1. Add the function to the `resources` in your blueprint:

   ```ts
   // sanity.blueprint.ts
   definePubSubFunction({name: 'check-stock'})
   ```

2. Read the secret in the function, and return only what the Studio needs:

   ```ts
   // functions/check-stock/index.ts
   import {pubSubEventHandler} from '@sanity/functions'

   export const handler = pubSubEventHandler<{sku: string}, {stock: number}>(async ({event}) => {
     const apiKey = process.env.INVENTORY_API_KEY
     if (!apiKey) throw new Error('INVENTORY_API_KEY is not set')
     if (!('sku' in event.data)) throw new Error('sku is missing')

     const response = await fetch(
       `https://api.example.com/inventory/${encodeURIComponent(event.data.sku)}`,
       {headers: {Authorization: `Bearer ${apiKey}`}},
     )
     if (!response.ok) throw new Error(`Inventory API responded with ${response.status}`)
     const {stock} = await response.json()
     return {stock}
   })
   ```

3. Deploy the function and add the secret to it, as in the previous example. Then invoke it from a Studio component, with the [ID of the stack](https://www.sanity.io/docs/blueprints/manage-stacks) it is deployed to:

   ```tsx
   import {useClient} from 'sanity'

   export function CheckStockButton({sku}: {sku: string}) {
     const client = useClient({apiVersion: '2026-12-01'})

     async function handleClick() {
       const {stock} = await client.functions.invoke<{stock: number}>(
         'check-stock',
         {event: {data: {sku}}, stackId: 'your-stack-id'},
         {sync: true},
       )
       window.alert(`In stock: ${stock}`)
     }

     return <button onClick={handleClick}>Check stock</button>
   }
   ```

### Use your own API endpoint

If people who can't invoke functions need an answer right away, or you already have a server for this, call an endpoint you host, for example a route in your website, and keep the secret in that server's environment variables.

The endpoint must check who is calling it. Otherwise anyone who finds the URL can use your secret through it. CORS is not enough, since it only restricts browsers. Limit the endpoint to the operations the Studio needs instead of forwarding any request.

### Studio environment variables are not secret

[Environment variables](https://www.sanity.io/docs/studio/environment-variables) with the `SANITY_STUDIO_` prefix are written into the Studio's JavaScript when it is built. Anyone who can load those files can read them, even without signing in. Use them for values like public URLs, project IDs and feature flags, never for API keys or tokens.

## Migrating from this package

1. Find the stored secrets. This lists the document IDs without printing the secrets. Run it for every dataset you used the package in, and for any dataset copied or imported from one of those:

   ```sh
   npx sanity@latest documents query '*[_type == "pluginSecrets"]._id' --dataset production
   ```

   Some plugins use this package to store their own credentials. If a document belongs to a plugin you still use, leave it in place, and give those credentials as few permissions as possible.

2. Move the code that uses each secret out of the Studio, using one of the [alternatives above](#what-to-use-instead).
3. Create a new secret with the external service, and add it to the function or server. Don't reuse the old one.
4. Remove `useSecrets` and `SettingsView` from your Studio, uninstall the package and redeploy.
5. Revoke the old secret with the external service. Deleting the document is not enough, as the secret can live on in document history, exports and dataset copies.
6. Delete the document:

   ```sh
   npx sanity@latest documents delete secrets.myPlugin --dataset production
   ```

## If you maintain a plugin

A plugin that needs a secret can ship a Sanity Function for the code that uses it. Installing the plugin can't deploy the function, so make deploying it a step in your installation instructions. The function and the secret then live in the user's own project.

1. Build the function to a single JavaScript file with its dependencies bundled, for example `dist/functions/check-stock/index.js`, and include it in the published package.

2. Export a helper that defines the function. Give it its own entry point, for example `your-plugin/blueprint`, so that it isn't bundled with the Studio. Add `@sanity/blueprints` as a peer dependency.

   ```ts
   // Built to dist/blueprint.js, next to dist/functions
   import {fileURLToPath} from 'node:url'

   import {definePubSubFunction} from '@sanity/blueprints'

   export function checkStockFunction({name = 'check-stock'}: {name?: string} = {}) {
     return {
       ...definePubSubFunction({
         name,
         src: fileURLToPath(new URL('./functions/check-stock', import.meta.url)),
       }),
       // The dependencies are already bundled. Resolving them again fails for scoped packages.
       autoResolveDeps: false,
     }
   }
   ```

3. Accept the stack ID as a plugin option, and [invoke the function](#invoke-a-function-from-the-studio) with it. If the call fails, tell the user how to deploy the function or get permission to invoke it.

4. Document the installation. Users who don't have a blueprint yet need to [create one](https://www.sanity.io/docs/functions/pubsub-function-quickstart) first:

   ```ts
   // sanity.blueprint.ts
   import {defineBlueprint} from '@sanity/blueprints'
   import {checkStockFunction} from 'your-plugin/blueprint'

   export default defineBlueprint({
     resources: [checkStockFunction()],
   })
   ```

   ```sh
   npx sanity@latest blueprints deploy
   npx sanity@latest functions env add check-stock INVENTORY_API_KEY "$INVENTORY_API_KEY"
   ```

   ```ts
   // sanity.config.ts
   plugins: [yourPlugin({stackId: 'your-stack-id'})]
   ```

Updating the plugin updates the Studio code, but not the deployed function. Keep new versions of the plugin working with the previous function, or tell users to run `blueprints deploy` again when they update.

If your plugin uses this package today, requiring a function is a breaking change. Release it as a major version, and tell users to [rotate and delete the stored secret](#migrating-from-this-package).

## Caveat

This plugin stores secrets as fields on a document in your dataset.
Even though that document is not accessible without having the correct permissions
(logged in user with read access) it will be included in any export you may do of your dataset and this is important to be aware of.

## Installation

```
npm install --save @sanity/studio-secrets
```

or

```
yarn add @sanity/studio-secrets
```

## Usage

Quick example of both using the secrets and putting up a dialog to let user enter them.

```javascript
import {useSecrets, SettingsView} from '@sanity/studio-secrets'
import {useEffect, useState} from 'react'

const namespace = 'myPlugin'

const pluginConfigKeys = [
  {
    key: 'apiKey',
    title: 'Your secret API key',
  },
]

const MyComponent = () => {
  const {secrets} = useSecrets(namespace)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    if (!secrets) {
      setShowSettings(true)
    }
  }, [secrets])

  if (!showSettings) {
    return null
  }
  return (
    <SettingsView
      title={'My Plugin Settings'}
      namespace={namespace}
      keys={pluginConfigKeys}
      onClose={() => {
        setShowSettings(false)
      }}
    />
  )
}
```

## License

MIT-licensed. See LICENSE.

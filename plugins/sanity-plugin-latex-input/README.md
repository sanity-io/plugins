# sanity-plugin-latex-input

[![Sanity Studio v6 support](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-latex-input/badge.svg)](https://are-we-v6-yet.sanity.dev/package/sanity-plugin-latex-input)
[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-latex-input/badge.svg)](https://are-we-v7-yet.sanity.dev/package/sanity-plugin-latex-input)

## What is it?

sanity-plugin-latex-input adds support for `latex` schema type, so it can be used in Portable Text Editor (PTE) in Sanity Studio.

![latex-input preview](assets/latex-input.png)

## Installation

```sh
npm install sanity-plugin-latex-input
```

## Usage

Import and add the plugin to your studio config in `sanity.config.ts` (or `.js`):

```ts
import {latexInput} from 'sanity-plugin-latex-input'

export default defineConfig({
  /* ... */

  plugins: [latexInput()],
})
```

You may now use the type name `latex` in your schema, such as in portable text.

## Example schema definition for portable text

```ts
const mathInlineIcon = () => (
  <span>
    <span style={{fontWeight: 'bold'}}>∑</span>b
  </span>
)
const mathIcon = () => <span style={{fontWeight: 'bold'}}>∑</span>

export default {
  name: 'portableTextWithLatex',
  type: 'array',
  title: 'Body',
  of: [
    {
      type: 'block',
      title: 'Block',
      of: [{type: 'latex', icon: mathInlineIcon, title: 'Inline math'}],
    },
    {type: 'latex', icon: mathIcon, title: 'Math block'},
  ],
}
```

The Portable Text editor will render a preview of the contents with KaTeX.

## License

MIT-licensed. See LICENSE.

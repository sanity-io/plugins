# Styling and CSS in Plugins

How to style plugin UI without paying an unnecessary runtime cost or breaking Studio theming.

## Priority order

CSS Modules are the styling solution for everything you author in this monorepo — both static and
dynamic styles, in new plugins and in existing ones (which are being migrated off
`styled-components`). Each component gets a colocated `X.module.css`, which `@tsdown/css` compiles
with [Lightning CSS](https://lightningcss.dev) into one static `dist/bundle.css` at build time: no
per-render or per-instance runtime cost, locally scoped class names, and typings generated from the
stylesheet so a misspelled class fails `pnpm lint`. `@sanity/themer` is the reference setup;
`@sanity/color-input` shows the dynamic patterns.

Decide as follows:

1. **A class in a CSS module** — for static styles (the common case).
2. **A CSS module rule that reads a custom property, set from the inline `style`** — for styles
   that must read the live `@sanity/ui` theme, or vary with props or state.
3. **Import a third-party `.css`** once at module scope — for prebuilt stylesheets you don't author
   (katex, easymde, react-photo-album).
4. **Never** render raw `<style>` tags or insert CSS with the `useInsertionEffect` hook. If
   installing CSS in JS is absolutely necessary — for example the CSS comes from runtime data and can
   be _any_ CSS — use `styled-components`, the most performant way to do CSS-in-JS (though we try our
   best to never have to reach for CSS-in-JS).

`styled-components` is otherwise **not** one of the options above. It is the Studio's legacy styling
library — still present in some plugins, but on its way out. Don't add it for ordinary styling, and
migrate existing styling usage to CSS Modules (see
[Migrating off styled-components](#migrating-off-styled-components)). Its only sanctioned use is the
last-resort CSS-in-JS escape hatch in rule 4.

> There is no reason to write `styled-components`, even when the plugin is built on `@sanity/ui`
> (most are). Using `@sanity/ui` does not make `styled-components` a good fit for customizing it or
> reading its theme: read tokens with the `useTheme_v2()` hook and forward them into a CSS module
> through custom properties instead (see [Dynamic styling](#dynamic-styling-with-css-modules)).

---

## Anti-pattern: raw `<style>` tags

Do not render `<style>` tags from a component, inject CSS through `dangerouslySetInnerHTML`, append a
`<style>` / `<link>` element to `document.head`, or insert CSS with the `useInsertionEffect` hook —
whether from render or an effect.

**Why it is bad:**

- **Per-render cost.** A `<style>` element in JSX is re-evaluated on every render. The browser
  re-parses the CSS text and recomputes styles, which can force reflows in a Studio that re-renders
  frequently.
- **Per-instance duplication.** Every mounted copy of the component injects its own identical
  stylesheet. Ten inputs on a page means ten duplicated rule sets in the DOM with no deduplication.
- **No theme integration.** Hardcoded CSS ignores the active `@sanity/ui` theme (light/dark,
  spacing, radii, brand color), so the plugin looks foreign and breaks when the Studio theme
  changes.
- **Specificity and global leakage.** Hand-written selectors easily leak outside the plugin or fight
  the Studio's own styles, leading to brittle `!important` chains.
- **Injection risk.** Interpolating values into raw CSS text (especially via
  `dangerouslySetInnerHTML`) is an injection vector.

**Incorrect (inline `<style>` tag, re-parsed every render, duplicated per instance):**

```tsx
function Callout({color}: {color: string}) {
  return (
    <div className="callout">
      <style>{`
        .callout { padding: 8px; border-radius: 4px; }
        .callout { background: ${color}; }
      `}</style>
      ...
    </div>
  )
}
```

**Incorrect (`dangerouslySetInnerHTML` for CSS — injection-prone, no dedup):**

```tsx
function Callout({css}: {css: string}) {
  return <style dangerouslySetInnerHTML={{__html: css}} />
}
```

**Incorrect (manually appending a stylesheet from an effect — runs per mount, leaks globally):**

```tsx
function useInjectStyles(css: string) {
  useEffect(() => {
    const el = document.createElement('style')
    el.textContent = css
    document.head.appendChild(el)
    return () => el.remove()
  }, [css])
}
```

**Incorrect (`useInsertionEffect` to inject a stylesheet — still hand-rolled CSS-in-JS):**

```tsx
function useInjectStyles(css: string) {
  useInsertionEffect(() => {
    const el = document.createElement('style')
    el.textContent = css
    document.head.appendChild(el)
    return () => el.remove()
  }, [css])
}
```

> Note: `dangerouslySetInnerHTML` is fine for rendering already-sanitized **content** (for example
> `sanity-plugin-latex-input` uses it for KaTeX's `renderToString` output). The anti-pattern is using
> it — or `<style>` tags — to ship **CSS rules**.

> **The one escape hatch.** If you genuinely must install CSS from JS — the CSS is built from runtime
> data and can be _any_ CSS, so a fixed class reading custom properties cannot express it — reach
> for `styled-components` instead of hand-rolling injection. It is the most performant CSS-in-JS
> option and inserts styles correctly (via `useInsertionEffect` internally, deduplicated through the
> CSSOM). This is genuinely rare — exhaust CSS Modules first; we try our best to never need
> CSS-in-JS.

---

## Preferred: CSS Modules (zero-runtime CSS)

Author styles in a colocated `X.module.css` and import it as a namespace
(`import * as styles from './X.module.css'`) or with named imports. Each class is renamed to a
unique, scoped name; pass it to a component's `className`. The styles are extracted to a single
static stylesheet at build time, so there is no per-render or per-instance cost and no theme or
specificity leakage.

```css
/* plugins/@sanity/google-maps-input/src/input/StaticMapPreview.module.css */
.staticMapContainer {
  cursor: pointer;
}

.staticMapImage {
  width: 100%;
  height: auto;
  display: block;
  vertical-align: top;
}
```

```tsx
// plugins/@sanity/google-maps-input/src/input/StaticMapPreview.tsx
import {StaticMap} from '@vis.gl/react-google-maps'

import * as styles from './StaticMapPreview.module.css'

export function StaticMapPreview({url}: {url: string}) {
  return (
    <div className={styles.staticMapContainer}>
      <StaticMap className={styles.staticMapImage} url={url} />
    </div>
  )
}
```

Never default-import a CSS module: `plugin-kit/no-css-module-default-import` reports it, the
generated typings have no default export, and Lightning CSS can only see which classes a module
reads through a namespace or named import. Keep each import next to the component that uses it —
never gather stylesheets in an entry file; the build moves the imports where they need to go.

Compose `@sanity/ui` primitives and pass the class through their `className` prop just like a DOM
element. For anything reused — or any `@sanity/ui` primitive you restyle — wrap it in its own small
component rather than spreading `className` across the tree (see
[Keep the component layer](#keep-the-component-layer-encapsulation)).

### CSS Modules setup

Mirror `@sanity/themer` (the `AGENTS.md` section `CSS modules` explains each piece):

**1. Enable the `css` option** in `tsdown.config.ts`, so the build extracts a `dist/bundle.css`:

```ts
// plugins/@sanity/themer/tsdown.config.ts (abridged; copy its comments too)
import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  reactCompiler: {transform: 'oxc'},
  css: {
    fileName: 'bundle.css',
    minify: false,
    modules: {generateScopedName: '[content-hash]_[local]'},
  },
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
```

The build writes the conditional `./bundle.css` export and `package.json#sideEffects` itself on
every build — nothing to hand-edit there. Hashing each stylesheet's content into the class names
(`[content-hash]_[local]`) gives a release that changes a file's styles new names, so a page that
loads two releases' stylesheets can't style elements with the wrong release's rules.

**2. Add the build dep** in `package.json`: `"@tsdown/css": "catalog:"` under `devDependencies`. It
is build-time only, never a runtime `dependencies` entry, and it brings in `lightningcss` itself.

**3. Generate typings.** Add a `generate:<name>` script (`cmk --clean --project <path>`) to
`packages/@repo/css-modules-kit/package.json` and chain it into `generate`; give the plugin a
`"prebuild": "pnpm --filter @repo/css-modules-kit run generate:<name>"`; and copy themer's
`tsconfig.json` (`src/**/*.module.css` in `include`, `rootDirs: [".", "generated"]`, and
`cmkOptions`). `pnpm css:types` then writes a gitignored `X.module.css.d.ts` under `generated/`.

**4. Let Vitest compile the modules.** The package-exports test resolves this workspace package's
own `exports` map — whose `.` entry points at `./src/index.ts` — so it imports the real modules.
Vitest's stand-in for an unprocessed CSS module is a default export only, so a namespace import
reads `undefined` from it. Have Vite compile them instead:

```ts
// vitest.config.ts
import {defineConfig} from 'vitest/config'

export default defineConfig({
  test: {
    css: {include: [/\.module\.css$/]},
    // ...
  },
})
```

The test studio compiles workspace plugins' modules from source with the same Lightning CSS
pattern (`css.transformer: 'lightningcss'` in `dev/test-studio/sanity.cli.ts`), so a new plugin
renders the names its build ships in `pnpm dev` with no extra steps.

> **New plugins get this for free.** `pnpm generate "new plugin"` wires all of the above
> automatically when you opt into styling — the `css` option, the devDeps, the typings script and
> tsconfig setup, the `vitest.config.ts` setting, and an example `Tool.module.css`.

---

## Dynamic styling with CSS Modules

When a style must follow the live `@sanity/ui` theme, or change with props or state, you do **not**
need `styled-components`. Reference a custom property from a static rule, then set its value at
runtime on the element's `style` prop. Read theme tokens with `@sanity/ui`'s `useTheme_v2()` hook
(the v2 theme API — `color`, `space`, `radius`, `font`) and bridge them in a small wrapper
component — the `ResultViewWrapper` pattern from
[sanity-io/sanity#13333](https://github.com/sanity-io/sanity/pull/13333):

```css
/* ResultView.module.css */
.resultViewWrapper {
  font-family: var(--vision-result-view-code-family);
  padding: var(--vision-result-view-space-2);
  color: var(--vision-result-view-syntax-string);
}
```

```tsx
// ResultView.tsx
import {rem, useTheme_v2 as useThemeV2} from '@sanity/ui'
import type {CSSProperties, ReactNode} from 'react'

import * as styles from './ResultView.module.css'

interface ResultViewStyle extends CSSProperties {
  '--vision-result-view-code-family': string
  '--vision-result-view-space-2': string
  '--vision-result-view-syntax-string': string
}

function ResultViewWrapper({children}: {children: ReactNode}) {
  const {color, font, space} = useThemeV2()
  const style: ResultViewStyle = {
    '--vision-result-view-code-family': font.code.family,
    '--vision-result-view-space-2': rem(space[2]),
    '--vision-result-view-syntax-string': color.syntax.string,
  }

  return (
    <div className={styles.resultViewWrapper} style={style}>
      {children}
    </div>
  )
}
```

React omits `undefined` values, so one class can be reused with different runtime values across
instances; only the few changing values ride along as inline custom properties. The same applies
to prop- or state-driven values — set a custom property instead of branching on a
styled-components prop.

- **Name custom properties per plugin and component.** Lightning CSS scopes classes, keyframes and
  container names, but not custom properties (`dashedIdents` stays off), and custom properties
  inherit. Two components that both use `--radius` read each other's values through the tree, so
  name them `--<plugin>-<component>-<value>`.
- **Type the inline `style`** through an interface extending `CSSProperties`, never a type
  assertion.

For the remaining things `styled-components` was used for in this repo:

- **Variants / conditional styles** → one class per variant, picked from an object map
  (`const pointer = {horizontal: styles.pointerHorizontal, vertical: styles.pointerVertical}`), or
  conditional composition with `clsx`. Rules shared by several variants go in a selector list
  (`.imageVertical, .imageHorizontal {...}`).
- **Animations** → `@keyframes` in the module. Lightning CSS scopes the name per file, so keep the
  `@keyframes` in the same module as the `animation` that uses it.
- **Theming a third-party widget's own classes** (e.g. CodeMirror/EasyMDE) → `:global()` scoped
  under a local wrapper class so it cannot leak, bridging theme values through a custom property:

  ```css
  .markdownInput :global(.CodeMirror) {
    color: var(--markdown-input-fg);
  }
  ```

  Set `--markdown-input-fg` on the wrapper element exactly as above; the descendant inherits it.

---

## Keep the component layer (encapsulation)

A CSS module hands you class-name strings, not components — but a migration must **not** turn that
into raw `className=` props sprinkled across the tree. A `styled(Box)` element already _is_ a named
component with its own API; replacing it with `<Box className={...}>` at every call site leaks
styling details into the markup and leaves the composition uglier than before. **The component
composition should be as clean as it was with `styled-components`, or cleaner.**

Wrap each styled element in a small component (keep it next to the `.module.css`, e.g. in a
`*.styled.tsx`) that spreads props onto the underlying `@sanity/ui` primitive or DOM element and
applies the class. The import and JSX stay identical to the styled-components version — callers never
touch a class name.

Given a shared stylesheet:

```css
/* Component.module.css */
/* Doubled to override the overflow @sanity/ui's Box sets on itself */
.dot.dot {
  overflow: hidden;
}
```

**Incorrect** — the class bleeds onto a raw primitive at the call site:

```tsx
// Component.tsx
import {Box} from '@sanity/ui'

import * as styles from './Component.module.css'

function Component() {
  return <Box className={styles.dot} display="grid" />
}
```

**Correct** — the class is encapsulated in a `Dot` component; the composition is unchanged:

```tsx
// Component.tsx
import {Box} from '@sanity/ui'

import * as styles from './Component.module.css'

function Dot() {
  return <Box className={styles.dot} display="grid" />
}

function Component() {
  return <Dot />
}
```

This is how [sanity-io/sanity#13333](https://github.com/sanity-io/sanity/pull/13333) migrated
`@sanity/vision`: each `*.styled.tsx` was kept (or recreated) as a thin component layer over the new
stylesheet, preserving every export name and call site.

```tsx
// QueryErrorDialog.styled.tsx — same `ErrorCode` API as the styled-components version
import {Code} from '@sanity/ui'
import {clsx} from 'clsx/lite'
import {type ComponentProps} from 'react'

import * as styles from './QueryErrorDialog.module.css'

export function ErrorCode({className, ...props}: ComponentProps<typeof Code>) {
  return <Code {...props} className={clsx(styles.errorCode, className)} />
}
```

- **Type the wrapper** with `ComponentProps<typeof Primitive>` (or `ComponentProps<'a'>` for a DOM
  element).
- **Merge, don't clobber, `className`.** A fixed `className={styles.errorCode}` after `{...props}`
  silently drops a `className` a caller passes in. Pull `className` out of props and merge it —
  `clsx(styles.errorCode, className)`. Prefer `import {clsx} from 'clsx/lite'` when only joining
  strings (the usual case); reach for full `clsx` only if you need the object/array API. A
  `` `${styles.errorCode} ${className ?? ''}` `` template literal also works.
- **Refs need no `forwardRef`** — in React 19 `ref` is a regular prop, so `ComponentProps<typeof Flex>`
  already includes it and spreading `{...props}` forwards a caller's `ref` to the wrapped primitive
  (`forwardRef` is banned by lint; see [`refs.md`](./refs.md)):

  ```tsx
  import {clsx} from 'clsx/lite'

  export function Root({className, ...props}: ComponentProps<typeof Flex>) {
    return <Flex {...props} className={clsx(styles.root, className)} />
  }
  ```

- **Map a boolean/variant prop to conditional classes** instead of a styled-components transient prop
  (`$isInvalid`):

  ```tsx
  import {clsx} from 'clsx/lite'

  function ResultContainer({
    isInvalid,
    className,
    ...props
  }: ComponentProps<typeof Card> & {isInvalid: boolean}) {
    return (
      <Card
        {...props}
        className={clsx(
          styles.resultContainer,
          isInvalid && styles.resultContainerInvalid,
          className,
        )}
      />
    )
  }
  ```

- **Map a dynamic scalar** (theme token, measured value, per-instance color) to a custom property
  set inside the wrapper (see [Dynamic styling](#dynamic-styling-with-css-modules)).

---

## Overriding `@sanity/ui` styles: the doubled class

With styled-components, `const OverrideCard = styled(Card)` always wins: styled-components inserts the
override's rules into the CSSOM **after** `Card`'s own rules, so equal-specificity declarations
resolve in your favor and you never think about ordering. A static stylesheet does **not** control
how or when it loads relative to `@sanity/ui`'s styles, so a plain class can lose that ordering
battle against the styles `@sanity/ui` sets on its own components.

When an override doesn't take effect, double the class selector (`.cls.cls`) to raise specificity so
it reliably wins. Use `.cls.cls::before` / `.cls.cls::after` for pseudo-elements.

```css
/* QueryErrorDialog.module.css */
/* Doubled to override the color @sanity/ui's Code sets on itself */
.errorCode.errorCode {
  color: var(--card-muted-fg-color);
}
```

```css
/* VisionGui.module.css — override the background @sanity/ui's Card sets */
.header {
  border-bottom: 1px solid var(--card-border-color);
}

.header.header {
  background: var(--card-bg-color);
}
```

Reach for the doubled class only when you are genuinely overriding a primitive's built-in style; a
single class is enough for everything else.

---

## Third-party CSS imports

Prebuilt stylesheets shipped by a dependency are consumed by importing the `.css` once at module
scope — you are not authoring these, so CSS Modules do not apply:

```ts
// plugins/sanity-plugin-latex-input/src/components/LatexPreview.tsx
import 'katex/dist/katex.min.css'
```

```ts
// plugins/sanity-plugin-markdown/src/index.ts
import 'easymde/dist/easymde.min.css'
```

```ts
// plugins/sanity-plugin-asset-source-unsplash/src/components/UnsplashPhotoGallery.tsx
import 'react-photo-album/rows.css'
```

TypeScript needs an ambient module declaration to allow CSS imports. Add a `css.d.ts` next to the
source (this is the existing pattern):

```ts
// plugins/sanity-plugin-latex-input/src/css.d.ts
declare module 'katex/dist/katex.min.css'
```

Plain Node can't load a `.css` file, so a built entry that imports one throws
`ERR_UNKNOWN_FILE_EXTENSION` when a Node script or a server framework imports the plugin.
`@sanity/ui/styles.css` is safe: its `node` export condition resolves to a no-op shim. Most
dependencies export a raw `.css` path instead, and `experimental.hoistCssImportsToEntry` (on in
every plugin) copies an import of it from a lazy chunk into the entry as it is. Bundle such
stylesheets into the plugin's own `bundle.css`, which the `css` option publishes behind the same
kind of conditional export, and keep the import where the component uses it:

```ts
// plugins/sanity-plugin-asset-source-unsplash/tsdown.config.ts (abridged; copy its comments too)
export default defineConfig({
  reactCompiler: {transform: 'oxc'},
  deps: {alwaysBundle: [/^react-photo-album\/.+\.css$/]},
  css: {fileName: 'bundle.css', minify: false, target: false},
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
```

`target: false` ships the stylesheet as its authors wrote it; lowering it for the
`@sanity/browserslist-config` targets would, for example, swap `light-dark()` for Lightning CSS's
polyfill. Add `"@tsdown/css": "catalog:"` to `devDependencies`, and a test that loads the built entry
in a plain Node process (`plugins/sanity-plugin-asset-source-unsplash/src/nodeEsm.test.ts`).

---

## Migrating off styled-components

`styled-components` is the Studio's legacy styling library (a `@sanity/ui` peer). It still works, but
**no new code uses it for styling and existing usage is migrated to CSS Modules** — this section
covers the patterns; the
[`migrate-styled-components-to-css-modules`](../../migrate-styled-components-to-css-modules/SKILL.md)
skill covers the step-by-step procedure (config, dependencies, verification). Don't add
`styled-components` for ordinary styling, and convert a component's styling to CSS Modules when you
work on it rather than extending the styled-components code. (The one usage that legitimately stays
is genuinely-dynamic CSS-in-JS — arbitrary CSS built from runtime data that no class reading custom
properties can express, the escape hatch in the [priority order](#priority-order). Ordinary styling
always migrates.)

The migration is mechanical, reusing the patterns above:

- `styled(Primitive)` / `styled.div` → a class plus a thin wrapper component that keeps the same
  name and API, so call sites don't change. See
  [Keep the component layer](#keep-the-component-layer-encapsulation).
- Theme reads (`({theme}) => theme.sanity...`) → `useTheme_v2()` + a custom property set inline.
  See [Dynamic styling](#dynamic-styling-with-css-modules).
- `css` variants → one class per variant; `keyframes` → `@keyframes` in the module; descendant or
  third-party selectors → `:global()` scoped under a wrapper class.
- Overriding a primitive's own styles often needs the doubled class that styled-components got for
  free via CSSOM ordering (see the doubled class section above).

For example, the markdown CodeMirror theming moves from a `styled(Box)` template:

```tsx
// Before — styled-components
const MarkdownInputStyles = styled(Box)`
  & .CodeMirror.CodeMirror {
    color: ${({theme}) => theme.sanity.color.card.enabled.fg};
  }
`
```

to a colocated `.module.css` with `:global()` + a custom property set from the theme (see
[Dynamic styling](#dynamic-styling-with-css-modules) for wiring it via `useTheme_v2()`):

```css
/* After — MarkdownInput.module.css */
.markdownInput :global(.CodeMirror.CodeMirror) {
  color: var(--markdown-input-fg);
}
```

**Migrate carefully.** The goal is identical visual output — verify the result against the original
(theme tokens, spacing, specificity). Where styled-components silently won on source order, you may
need the doubled class to match. During a plugin **transfer/port**, do not migrate styling in the
same PR: keep it building as-is and do the migration in a dedicated follow-up PR (see the
`plugin-transfer` skill).

> **Lock in a finished migration.** Once a plugin no longer imports `styled-components`, ban it via
> `no-restricted-imports` in `@sanity/plugin-kit/oxlint` (or a local `oxlint.config.ts` override) so it cannot creep back — this is how `@sanity/vision`
> locked in its migration in
> [sanity-io/sanity#13333](https://github.com/sanity-io/sanity/pull/13333).

### While a plugin still has styled-components

Until a plugin is fully migrated, keep its `styled-components` declaration aligned so it resolves to
a **single** instance shared with the Studio, without which pnpm may install a separate copy and
theming/SSR break:

```json
{
  "peerDependencies": {
    "styled-components": "^6.1"
  },
  "devDependencies": {
    "styled-components": "catalog:"
  }
}
```

- It is a **peer dependency** (the host Studio provides it) — never under `dependencies`.
- The `catalog:` devDependency keeps the plugin on the shared `sanity` peer variant (see the
  `plugin-transfer` skill for why duplicate variants break type-aware lint).

Once the migration is complete, remove the **peer** dependency. When the package depends on
`@sanity/ui` (which peers on styled-components), dropping the `styled-components: catalog:`
**devDependency** can make pnpm resolve a separate styled-components copy, forking the package's
`sanity` peer variant away from the rest of the workspace and breaking type-aware lint. It can work
out fine, but verify the package's `sanity` / `@sanity/ui` resolution strings in `pnpm-lock.yaml`
still match other packages — if they fork, keep the devDependency. See `AGENTS.md` →
`Migrating plugin styling off styled-components` for this monorepo's reference implementations.

---

## Inline `style={{}}` props

Inline styles are acceptable for a single, genuinely dynamic value (e.g. a measured `transform` or a
user-picked color on one element). When the value feeds a CSS module, set a namespaced custom
property through a typed `CSSProperties` interface rather than writing the property itself inline.
For anything static or repeated, prefer `@sanity/ui` props or a CSS module class — plain inline
styles are recreated every render and cannot use pseudo-classes or media queries.

Never interleave inline style writes with layout reads (`offsetWidth`, `getBoundingClientRect()`):
that forces synchronous reflows. See the `vercel-react-best-practices` rule `js-batch-dom-css`
("Avoid Layout Thrashing").

---

## See also

- [`migrate-styled-components-to-css-modules`](../../migrate-styled-components-to-css-modules/SKILL.md)
  skill → the step-by-step procedure for migrating a plugin off styled-components (inventory,
  config, dependencies, snapshot, verification).
- `AGENTS.md` → `CSS modules` — the typings, scoping and test studio details of this monorepo's
  CSS Modules toolchain.
- `vercel-react-best-practices` → `rules/js-batch-dom-css.md` (batch DOM/CSS writes, prefer classes),
  `rules/rendering-hoist-jsx.md`, and the rendering section generally.
- `plugin-transfer` skill → don't migrate styling during a transfer (do it in a follow-up PR);
  dependency alignment for `styled-components` and `sanity` peers.
- [sanity-io/sanity#13333](https://github.com/sanity-io/sanity/pull/13333) — reference migration of
  `@sanity/vision`: the component-layer (encapsulation) pattern and the doubled-class specificity
  trick.
- [Lightning CSS CSS modules](https://lightningcss.dev/css-modules.html) — what gets scoped
  (classes, `@keyframes`, container names), `:global()`, and composition.
- [`@sanity/ui`](https://www.sanity.io/ui) for theme tokens, the `useTheme_v2()` hook, and
  primitives.

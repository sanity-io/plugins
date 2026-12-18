---
name: migrate-styled-components-to-css-modules
description: Step-by-step procedure for migrating a workspace off styled-components to CSS Modules (`*.module.css`, compiled by Lightning CSS through `@tsdown/css`). Use when converting styled() components to .module.css files, removing a styled-components dependency, adding a ./bundle.css export, or when asked to migrate styling to CSS Modules. Pair with the sanity-plugin-best-practices styling reference for the underlying patterns.
metadata:
  author: Sanity.io
  version: '2.0.0'
---

# Migrate styled-components to CSS Modules

The repeatable procedure for converting a workspace's styling from `styled-components` (the Studio's
legacy styling library) to CSS Modules: plain `*.module.css` files that `@tsdown/css` compiles with
[Lightning CSS](https://lightningcss.dev) into one `dist/bundle.css`. `plugins/@sanity/themer` is the
reference setup; copy it rather than inventing a variant.

This skill covers the **workflow**: what to change, in what order, and how to verify it. The styling
**patterns** themselves (dynamic theming, variants, keyframes, the doubled-class specificity trick,
encapsulation) live in the `sanity-plugin-best-practices` skill's
[styling reference](../sanity-plugin-best-practices/references/styling.md) — read it first and defer
to it for pattern details. For monorepo-specific policy (one plugin per PR, never during a transfer,
which plugins are reference implementations), see `AGENTS.md` →
`Migrating plugin styling off styled-components`, and for how the CSS Modules toolchain fits
together (typings, scoping, the test studio), `AGENTS.md` → `CSS modules`.

## Ground rules

- **Identical visual output is the goal.** This is a refactor, not a redesign — every rule, theme
  token, and specificity outcome must be preserved. Verify the result against the original rendering
  before opening the PR.
- **Keep each CSS import next to the component that uses it.** Never gather stylesheets into an
  entry file; the build moves imports where they need to go.

## Step 1: Inventory

Find every styled-components usage in the workspace and classify it before touching code:

```bash
rg "styled-components" <workspace>/src
```

| Usage                                               | Migration target                                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Static `styled(Primitive)` / `styled.div`           | a class in a colocated `X.module.css` + thin wrapper component (or plain `className`)     |
| Theme reads (`({theme}) => theme.sanity...`)        | a namespaced custom property set inline from `useTheme_v2()`                              |
| Prop-driven variants (`$isInvalid`, `css` branches) | one class per variant, picked from an object map, or conditional class composition        |
| `keyframes` animations                              | `@keyframes` in the module (Lightning CSS scopes the name per file)                       |
| Descendant selectors (`& img`, third-party classes) | class on the child directly, or `.local :global(.third-party)` scoped under a local class |
| `createGlobalStyle`                                 | `:global()` rules scoped under a local class (never leak outside the workspace)           |
| `*.styles.tsx` modules                              | replaced by `.module.css` (+ a component layer where call sites need it)                  |
| Computed inline `style={{}}` objects                | static parts into the module, changing values via custom properties (Shape C below)       |

Each row's pattern is documented with examples in the
[styling reference](../sanity-plugin-best-practices/references/styling.md).

## Step 2: Migrate the code

Work component by component. Create an `X.module.css` next to each component and move its rules
over. Import it as a namespace (`import * as styles from './X.module.css'`) or with named imports —
never as a default import, which `plugin-kit/no-css-module-default-import` reports and the generated
typings don't export. Three shapes cover most cases:

**Shape A — keep the component layer.** When the styled element is used like a component (composed,
given props), replace it with a class plus a thin wrapper that keeps the same name and API, so call
sites don't change:

```css
/* FloatingCard.module.css */
.floatingCard {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 1000;
}
```

```tsx
// FloatingCard.tsx — before: const StyledFloatingCard = styled(Card)`position: fixed; ...`
import {Card} from '@sanity/ui'
import {clsx} from 'clsx/lite'
import type {ComponentProps} from 'react'

import * as styles from './FloatingCard.module.css'

function StyledFloatingCard({className, ...props}: ComponentProps<typeof Card>) {
  return <Card {...props} className={clsx(styles.floatingCard, className)} />
}
```

Type the wrapper with `ComponentProps<typeof Primitive>` (or `ComponentProps<'div'>`) and never use
`forwardRef` — `ref` is a regular prop on React 19. **Merge, don't clobber:** a fixed
`className={styles.floatingCard}` after `{...props}` silently drops a `className` a caller passes in.
Pull `className` out of props and merge it with `clsx(styles.floatingCard, className)` — prefer
`import {clsx} from 'clsx/lite'` when only joining strings (the usual case). A template literal
(``className ? `${styles.root} ${className}` : styles.root``) also works. See
[Keep the component layer](../sanity-plugin-best-practices/references/styling.md#keep-the-component-layer-encapsulation).

**Shape B — flatten single-use wrappers.** When the styled element was an internal, single-use
`styled.div` with no meaningful API, put the class directly on the element. Descendant selectors
like `& img { ... }` usually migrate best by styling the child directly when you render it yourself:

```tsx
// Before: <MapDiffImage><img ... /></MapDiffImage> where MapDiffImage = styled.div`& img {...}`
<img className={styles.mapDiffImage} alt="" src={url} height={280} width={500} />
```

**Shape C — dynamic values through custom properties.** When a value varies per instance, with
props/state, or reads the theme, keep the static parts in the module and pass only the changing
values in as custom properties on the element's inline `style`. This also migrates computed inline
`style={{}}` objects — hoist the static properties into the module and keep only the variables
inline:

```css
/* Checkboard.module.css */
.checkboard {
  border-radius: var(--color-input-checkboard-radius);
  position: absolute;
  inset: 0;
  background: var(--color-input-checkboard-bg);
}
```

```tsx
// Checkboard.tsx — before: <div style={{borderRadius, position: 'absolute', inset: 0, background}} />
import type {CSSProperties} from 'react'

import * as styles from './Checkboard.module.css'

interface CheckboardStyle extends CSSProperties {
  '--color-input-checkboard-radius'?: string
  '--color-input-checkboard-bg'?: string
}

function Checkboard({borderRadius, background}: {borderRadius?: string; background?: string}) {
  const style: CheckboardStyle = {
    '--color-input-checkboard-radius': borderRadius,
    '--color-input-checkboard-bg': background ? `url(${background}) center left` : undefined,
  }
  return <div className={styles.checkboard} style={style} />
}
```

React omits `undefined` values, so one class serves every instance. Custom properties are **not**
scoped (Lightning CSS's `dashedIdents` stays off) and they inherit, so give every one a
workspace- and component-specific name (`--<workspace>-<component>-<value>`) — two components using
`--radius` would read each other's values through the tree. Type the inline `style` through an
interface extending `CSSProperties`, never a type assertion. Theme tokens flow the same way: read
them with `useTheme_v2()` in a small wrapper and set them as custom properties.

For everything else — variants, keyframes, theming third-party widgets' classes, and overriding a
`@sanity/ui` primitive's own styles (the doubled class, `.x.x`) — follow the corresponding section
of the [styling reference](../sanity-plugin-best-practices/references/styling.md). Where
styled-components silently won specificity battles via CSSOM insertion order, you may need the
doubled class to match the original rendering.

Delete the `*.styles.tsx` modules (and their `styled-components` imports) as they empty out.

## Step 3: Switch the build config

In the workspace's `tsdown.config.ts`, drop `styledComponents: true` and add the `css` option, as
`plugins/@sanity/themer/tsdown.config.ts` does (copy its comments too):

```ts
import {defineConfig} from '@sanity/tsdown-config'
import {Features} from 'lightningcss'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  reactCompiler: {transform: 'oxc'},
  css: {
    fileName: 'bundle.css',
    minify: false,
    modules: {generateScopedName: '[content-hash]_[local]'},
    lightningcss: {exclude: Features.LightDark},
  },
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
```

`generateScopedName: '[content-hash]_[local]'` is not optional: hashing each stylesheet's content
gives a release that changes a file's styles new class names, so a page that loads the stylesheets
of two releases can't style elements with the wrong release's rules. `dev/test-studio/sanity.cli.ts`
compiles the same files with the same pattern, so the studio renders the names the build ships.

The build extracts every module into `dist/bundle.css`, injects the self-referential
`import '<package>/bundle.css'` into each entry that needs it, and writes the `./bundle.css` entry in
`package.json` `exports` and `publishConfig.exports`, plus `package.json#sideEffects` — nothing to
hand-edit there. After the first build the export block looks like:

```jsonc
"./bundle.css": {
  "types": "./dist/bundle-css.d.ts",
  "browser": "./dist/bundle.css",
  "style": "./dist/bundle.css",
  "node": "./dist/bundle-css.js",
  "default": "./dist/bundle-css.js"
}
```

## Step 4: Generate typings for the modules

css-modules-kit writes a gitignored `X.module.css.d.ts` for every module under the workspace's
`generated/` directory, so a misspelled class fails `pnpm lint` with `TS2551`.

1. In `packages/@repo/css-modules-kit/package.json`, add a
   `"generate:<name>": "cmk --clean --project ../../../plugins/<workspace>"` script and chain it
   into `generate`.
2. In the workspace's `package.json`, add
   `"prebuild": "pnpm --filter @repo/css-modules-kit run generate:<name>"`. Keep it to the
   workspace's own script: `cmk --clean` wipes the output directory, so builds running in parallel
   must not regenerate each other's typings.
3. In the workspace's `tsconfig.json`, copy themer's setup: add `"src/**/*.module.css"` to
   `include`, `"rootDirs": [".", "generated"]` to `compilerOptions`, and
   `"cmkOptions": {"enabled": true, "container": true, "namedExports": true}`.

Run `pnpm css:types` to generate them.

## Step 5: Update dependencies

In the workspace's `package.json`:

- **Add** dev dependencies `"@tsdown/css": "catalog:"` and `"lightningcss": "catalog:"`. Both are
  build-time only — never runtime `dependencies`.
- **Remove** the `styled-components` entry from `peerDependencies`, and any
  `babel-plugin-styled-components` devDependency.
- **Peer alignment:** when the workspace depends on `@sanity/ui` (which peers on styled-components),
  removing the `"styled-components": "catalog:"` devDependency can make pnpm resolve a separate
  styled-components copy, forking the workspace's `sanity` peer variant away from the rest of the
  monorepo and breaking type-aware lint. Dropping it can be fine, but you must verify: after
  `pnpm install`, the workspace's `sanity` / `@sanity/ui` resolution strings in `pnpm-lock.yaml` must
  match other workspaces that depend on `@sanity/ui`. If they fork, keep the `catalog:`
  devDependency.

## Step 6: Let Vitest compile the modules

The package-exports test resolves the workspace `exports` map, whose `.` entry points at
`./src/index.ts`, so it imports the real `.module.css` files. Vitest's stand-in for an unprocessed
CSS module is a default export only, so `import * as styles` would read `undefined`. Add to the
workspace's `vitest.config.ts`:

```ts
export default defineConfig({
  test: {
    css: {include: [/\.module\.css$/]},
    // ...existing test config
  },
})
```

## Step 7: Build and update the exports snapshot

```bash
pnpm install
pnpm build --filter=<workspace-name>
```

Check the output: `dist/bundle.css` must contain every migrated rule, and `dist/index.js` must
import it. Then update the package-exports inline snapshot if it changed:

```bash
pnpm test -u --project <workspace-name>
```

## Step 8: Verify

Run the full pre-PR suite (all must pass):

```bash
pnpm format
pnpm lint
pnpm knip
pnpm build
pnpm test run
```

Then verify **visual fidelity**: exercise the workspace's UI in the test studio (or its stories in
`dev/storybook`) and compare against the pre-migration rendering — theme tokens, spacing, stacking,
hover/sticky/fixed behavior. Comparing `getComputedStyle` of the migrated elements before and after
catches what screenshots miss. If an override no longer takes effect, reach for the doubled class
rather than `!important`.

Optionally lock the migration in: once the workspace no longer imports `styled-components`, a
`no-restricted-imports` ban in a workspace-level lint override keeps it from creeping back.

## Step 9: Add a changeset

One patch changeset for the migrated workspace (mention the new `./bundle.css` export when the
workspace didn't publish one before):

```markdown
---
'<workspace-name>': patch
---

Migrate styling from styled-components to CSS Modules, published as the `./bundle.css` export
```

## Checklist

- [ ] Every `styled-components` import in `src/` removed; `.styles.tsx` modules deleted
- [ ] `.module.css` files colocated with their components, imported as a namespace or with named
      imports; component layer preserved where call sites need it
- [ ] Custom properties namespaced per workspace and component; inline styles typed through
      `CSSProperties` interfaces
- [ ] `tsdown.config.ts`: `styledComponents` removed, themer's `css` option added
- [ ] css-modules-kit script, `prebuild`, and tsconfig `rootDirs`/`cmkOptions` added
- [ ] `package.json`: `@tsdown/css` and `lightningcss` devDeps added; `styled-components` peer
      removed; `sanity` / `@sanity/ui` peer variants verified aligned in `pnpm-lock.yaml`
- [ ] `vitest.config.ts` sets `css: {include: [/\.module\.css$/]}`
- [ ] `dist/bundle.css` emitted with all rules; package-exports snapshot updated
- [ ] `pnpm format` / `pnpm lint` / `pnpm knip` / `pnpm build` / `pnpm test run` all pass
- [ ] Visual fidelity verified against the pre-migration rendering
- [ ] Patch changeset added

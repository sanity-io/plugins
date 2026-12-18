import {readFileSync, statSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'

import {definePlugin, defineRule, type ESTree} from '@oxlint/plugins'

import type {PackageJson} from './actions/verify/types'
import {findPackageJson, type NearestPackageJson} from './package-json.ts'
import {exportChangesFor} from './sanity-export-changes.ts'
import {studioV7Exports} from './studio-v7-exports.ts'

const CSS_MODULE_SUFFIX = '.module.css'

/**
 * Lightning CSS only tree-shakes the classes of a CSS module that the importing module actually
 * reads, and it can only see those reads through a namespace import (`import * as styles`) or
 * named imports. A default import keeps every class of the module in the bundle. The
 * `css-modules-kit` typings generated with `namedExports: true` have no default export either, so
 * the default import is also a type error there.
 */
const noCssModuleDefaultImport = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow default imports from CSS modules, which Lightning CSS cannot tree-shake. Use `import * as styles` or named imports instead.',
    },
    fixable: 'code',
    messages: {
      noDefault:
        "Import '{{source}}' with `import * as {{name}} from '{{source}}'` or named imports. Lightning CSS only tree-shakes CSS modules through namespace and named imports.",
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source.value
        if (!source.endsWith(CSS_MODULE_SUFFIX)) return

        for (const specifier of node.specifiers) {
          if (specifier.type !== 'ImportDefaultSpecifier') continue

          const {name} = specifier.local
          context.report({
            node: specifier,
            messageId: 'noDefault',
            data: {source, name},
            // A namespace specifier cannot share a declaration with named specifiers, so only a
            // lone default import can be rewritten in place.
            fix:
              node.specifiers.length === 1
                ? (fixer) => fixer.replaceText(specifier, `* as ${name}`)
                : undefined,
          })
        }
      },
    }
  },
})

const SANITY_UI = '@sanity/ui'

/**
 * The stylesheet each `@sanity/ui` major ships as a plain CSS file, which it does not inject at
 * runtime and documents importing once (its package exports and README). v3 and older inject
 * every style at runtime and ship none.
 */
const STYLESHEETS: Record<number, string> = {
  4: 'styles.css',
  5: 'styles.css',
}

const DEPENDENCY_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies'] as const
const ALIAS_PREFIX = `npm:${SANITY_UI}@`

/**
 * Every name the package.json declares `@sanity/ui` under, in any dependency field, with its range:
 * `@sanity/ui` itself and npm aliases of it (`"ui5": "npm:@sanity/ui@^5"`).
 */
function sanityUiPackages(json: PackageJson): Map<string, string> {
  const packages = new Map<string, string>()
  for (const field of DEPENDENCY_FIELDS) {
    for (const [name, spec] of Object.entries(json[field] ?? {})) {
      if (name === SANITY_UI) packages.set(name, spec)
      else if (spec.startsWith(ALIAS_PREFIX)) packages.set(name, spec.slice(ALIAS_PREFIX.length))
    }
  }
  return packages
}

function packageNameOf(specifier: string): string {
  return specifier
    .split('/')
    .slice(0, specifier.startsWith('@') ? 2 : 1)
    .join('/')
}

/**
 * `@sanity/ui` in dependencies is the only way a plugin gets the version it was built against: as
 * a peer it gets whatever the studio has, and as a dev dependency it is not installed at all.
 */
const sanityUiDependency = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Require `@sanity/ui`, or the npm alias it is imported through, in the `dependencies` of the package.json of a published package that imports it.',
    },
    messages: {
      wrongField:
        "`{{name}}` is in `{{field}}` of this package's package.json. Move it to `dependencies`: a plugin that imports `@sanity/ui` must install it.",
      missing:
        "`{{name}}` is not in the `dependencies` of this package's package.json. Add it there: a plugin that imports `@sanity/ui` must install it.",
    },
    schema: [],
  },
  create(context) {
    function check(source: ESTree.StringLiteral | null) {
      if (!source) return
      const name = packageNameOf(source.value)
      const pkg = findPackageJson(context.filename)
      if (!pkg || pkg.json.private || pkg.json.dependencies?.[name]) return
      if (name !== SANITY_UI && !sanityUiPackages(pkg.json).has(name)) return
      const field = DEPENDENCY_FIELDS.find((key) => pkg.json[key]?.[name])
      context.report(
        field
          ? {node: source, messageId: 'wrongField', data: {name, field}}
          : {node: source, messageId: 'missing', data: {name}},
      )
    }
    return {
      ImportDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
    }
  },
})

/** The major a dependency range starts at, such as `4` for `^4.4.14`. */
function majorOfRange(range: string): number | undefined {
  const match = /^[\^~>=v\s]*(\d+)/.exec(range)
  return match ? Number(match[1]) : undefined
}

/**
 * The major of the installed copy, for ranges that do not name a version (`catalog:`,
 * `workspace:`, a tag).
 */
function installedMajor(dir: string, name: string): number | undefined {
  try {
    const manifest = createRequire(path.join(dir, 'package.json')).resolve(`${name}/package.json`)
    const {version} = JSON.parse(readFileSync(manifest, 'utf8')) as {version?: string}
    return version ? majorOfRange(version) : undefined
  } catch {
    return undefined
  }
}

/** The source files the package.json `exports` point at: plain paths and `source` conditions. */
function entryFiles({dir, json}: NearestPackageJson): Set<string> {
  const files = new Set<string>()
  for (const target of Object.values(json.exports ?? {})) {
    const file = typeof target === 'string' ? target : target?.['source']
    if (file && /\.[cm]?[jt]sx?$/.test(file) && !/^\.?\/?dist\//.test(file)) {
      files.add(path.resolve(dir, file))
    }
  }
  return files
}

const SOURCE_EXTENSIONS = ['.ts', '.tsx', '.mts', '.js', '.jsx', '.mjs']

/** Specifiers of import and export statements and of `import()` calls; group 2 marks type-only. */
const SPECIFIERS =
  /\b(import|export)\s+(type\s+)?(?:[^'";]*?\bfrom\s*)?['"]([^'"\n]+)['"]|\bimport\s*\(\s*['"]([^'"\n]+)['"]\s*\)/g

function isFile(file: string): boolean {
  return statSync(file, {throwIfNoEntry: false})?.isFile() ?? false
}

function resolveLocal(from: string, specifier: string): string | undefined {
  const base = path.resolve(path.dirname(from), specifier)
  const stem = base.replace(/\.[cm]?jsx?$/, '')
  return [
    base,
    ...SOURCE_EXTENSIONS.map((extension) => `${stem}${extension}`),
    ...SOURCE_EXTENSIONS.map((extension) => path.join(base, `index${extension}`)),
  ].find(isFile)
}

/**
 * The packages a module imports at runtime, itself or through the local modules it imports,
 * statically or with `import()`.
 */
function reachedPackages(entry: string, entryText: string): Set<string> {
  const packages = new Set<string>()
  const files = [entry]
  const seen = new Set(files)
  for (const file of files) {
    let text: string
    try {
      text = file === entry ? entryText : readFileSync(file, 'utf8')
    } catch {
      continue
    }
    for (const [, , typeOnly, specifier, dynamic] of text.matchAll(SPECIFIERS)) {
      const source = dynamic ?? specifier
      if (!source || typeOnly) continue
      if (!source.startsWith('.')) {
        packages.add(packageNameOf(source))
        continue
      }
      const local = resolveLocal(file, source)
      if (local && !seen.has(local)) {
        seen.add(local)
        files.push(local)
      }
    }
  }
  return packages
}

const sanityUiStyles = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        "Require each entrypoint that imports `@sanity/ui` v4 or v5, itself or through the package's own modules, to import that major's stylesheet, so the plugin does not rely on the studio loading it.",
    },
    fixable: 'code',
    messages: {
      missing:
        "This entrypoint uses `{{name}}`, so it must `import '{{stylesheet}}'`: `@sanity/ui` v4 and v5 ship their static styles as a plain stylesheet that is not injected at runtime, and the plugin cannot rely on the studio loading it.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program(program) {
        const pkg = findPackageJson(context.filename)
        const entry = path.resolve(context.filename)
        if (!pkg || pkg.json.private || !entryFiles(pkg).has(entry)) return
        const uiPackages = sanityUiPackages(pkg.json)
        if (uiPackages.size === 0) return
        const reached = reachedPackages(entry, context.sourceCode.text)
        const imported = new Set(
          program.body.flatMap((statement) =>
            statement.type === 'ImportDeclaration' ? [statement.source.value] : [],
          ),
        )
        for (const [name, range] of uiPackages) {
          if (!reached.has(name)) continue
          const major = majorOfRange(range) ?? installedMajor(pkg.dir, name)
          const file = major === undefined ? undefined : STYLESHEETS[major]
          const stylesheet = file && `${name}/${file}`
          if (!stylesheet || imported.has(stylesheet)) continue
          context.report({
            loc: {start: {line: 1, column: 0}, end: {line: 1, column: 0}},
            messageId: 'missing',
            data: {name, stylesheet},
            fix: (fixer) => fixer.insertTextBeforeRange([0, 0], `import '${stylesheet}'\n`),
          })
        }
      },
    }
  },
})

const SANITY_STUDIO_PLUGIN_KEYWORD = 'sanity-studio-plugin'

/**
 * oxlint only lints source files, so a published package missing the keyword is reported at each
 * of its entrypoints, the files its package.json `exports` point at.
 */
const sanityStudioPluginKeyword = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description: `Require \`${SANITY_STUDIO_PLUGIN_KEYWORD}\` in the \`keywords\` of the package.json of a published package, reported at each of its entrypoints.`,
    },
    messages: {
      missing:
        "Add `{{keyword}}` to the `keywords` of this package's package.json, so `keywords:{{keyword}}` searches on npm find it.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        const pkg = findPackageJson(context.filename)
        if (!pkg || pkg.json.private) return
        if (pkg.json.keywords?.includes(SANITY_STUDIO_PLUGIN_KEYWORD)) return
        if (!entryFiles(pkg).has(path.resolve(context.filename))) return
        context.report({
          loc: {start: {line: 1, column: 0}, end: {line: 1, column: 0}},
          messageId: 'missing',
          data: {keyword: SANITY_STUDIO_PLUGIN_KEYWORD},
        })
      },
    }
  },
})

/**
 * [oxlint JS plugin](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) with the rules the
 * shared `@sanity/plugin-kit/oxlint` config configures under the `plugin-kit/` prefix:
 *
 * - `plugin-kit/no-css-module-default-import`: CSS modules must be imported with
 *   `import * as styles` or named imports, never a default import.
 * - `plugin-kit/studio-v7-exports` (experimental, off by default): no imports of `sanity` exports
 *   that Studio v7 moves, removes or makes `@internal`, and no imports whose new path needs a later
 *   Studio v6 than the plugin's `sanity` peer range allows. Moved imports are rewritten to the new
 *   path when that floor has it. It reads the export changes the plugin's `sanity` ships, and
 *   reports nothing while that `sanity` ships none (Studio v6, and the first v7 prereleases).
 * - `plugin-kit/sanity-ui-dependency`: a package that imports `@sanity/ui`, or an npm alias of it,
 *   lists it in `dependencies`.
 * - `plugin-kit/sanity-ui-styles`: each entrypoint that uses `@sanity/ui` v4 or v5, itself or
 *   through the package's own modules, imports that major's stylesheet.
 * - `plugin-kit/sanity-studio-plugin-keyword`: a published package lists `sanity-studio-plugin` in
 *   its package.json `keywords`, reported at each entrypoint.
 *
 * `plugin-kit/studio-v7-exports` is experimental: try it early by turning it on. Its results are not
 * authoritative yet: it is built on sanity releases that are not stable (6.28.0 and v7), so it can be
 * slightly wrong, and a finding is a prompt to look, not a verdict. Its behaviour may change once
 * 6.28.0 is published and once v7 is stable. Turn it on in `oxlint.config.ts` with
 * `'plugin-kit/studio-v7-exports': 'error'` in `rules`.
 *
 * The shared config registers the plugin itself; reference this entry point from `jsPlugins` only
 * when assembling an oxlint config from scratch.
 *
 * @public
 */
const plugin = definePlugin({
  meta: {name: 'plugin-kit'},
  rules: {
    'no-css-module-default-import': noCssModuleDefaultImport,
    'studio-v7-exports': studioV7Exports(exportChangesFor),
    'sanity-ui-dependency': sanityUiDependency,
    'sanity-ui-styles': sanityUiStyles,
    'sanity-studio-plugin-keyword': sanityStudioPluginKeyword,
  },
})

export default plugin

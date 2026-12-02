// Fails when a built package's exported entries statically reach
// `sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy` or `/structure`. Those
// subpaths must only be imported from lazily loaded code (`lazy()` components or a dynamic
// `import()`), since a studio loads its config, and every module the config imports, before it
// renders the login screen. `ALLOWED` lists the packages that still reach them eagerly; every entry
// names the follow-up that removes it, and the check fails once an entry is no longer needed.
// Run after `pnpm build`; it reads each package's `dist` output.
import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {dirname, join, relative, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const INTERNALS = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
const LAZY = `${INTERNALS}/lazy`
const STRUCTURE = `${INTERNALS}/structure`
const LAZY_ONLY = [LAZY, STRUCTURE]
const ALLOWED = {
  '@sanity/assist': {[LAZY]: 'SAPP-5165', [STRUCTURE]: 'SAPP-5165'},
  '@sanity/document-internationalization': {[LAZY]: 'SAPP-5165'},
  '@sanity/scheduled-publishing': {[LAZY]: 'SAPP-5165'},
  'sanity-plugin-internationalized-array': {[STRUCTURE]: 'SAPP-5163'},
  'sanity-plugin-workflow': {[LAZY]: 'SAPP-5165'},
}
const root = dirname(fileURLToPath(import.meta.url))
// Static `import … from`, side-effect `import '…'` and `export … from`; `import('…')` is skipped
// because the `(` can't be part of the prefix.
const staticImport = /\b(?:import|export)\s*(?:[^'"()]*?\bfrom\s*)?["']([^"']+)["']/g

function packageDirs() {
  const dirs = []
  for (const base of ['plugins', 'packages/@sanity']) {
    for (const entry of readdirSync(join(root, base), {withFileTypes: true})) {
      if (!entry.isDirectory()) continue
      if (entry.name.startsWith('@')) {
        for (const scoped of readdirSync(join(root, base, entry.name), {withFileTypes: true})) {
          if (scoped.isDirectory()) dirs.push(join(root, base, entry.name, scoped.name))
        }
      } else {
        dirs.push(join(root, base, entry.name))
      }
    }
  }
  return dirs.filter((dir) => existsSync(join(dir, 'package.json')))
}

function entryFiles(dir, exportsField) {
  const files = new Set()
  const visit = (value) => {
    if (typeof value === 'string') {
      if (/\.[cm]?js$/.test(value)) files.add(resolve(dir, value))
    } else if (value && typeof value === 'object') {
      Object.values(value).forEach(visit)
    }
  }
  visit(exportsField)
  return [...files]
}

function main() {
  const failures = []
  const used = new Set()
  let checked = 0
  for (const dir of packageDirs()) {
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    const exportsField = pkg.publishConfig?.exports ?? pkg.exports
    if (pkg.private || !exportsField) continue
    for (const entry of entryFiles(dir, exportsField)) {
      if (!existsSync(entry)) {
        failures.push(`${pkg.name}: ${relative(root, entry)} is missing, run \`pnpm build\` first`)
        continue
      }
      checked++
      const parents = new Map([[entry, null]])
      const queue = [entry]
      while (queue.length > 0) {
        const file = queue.shift()
        for (const [, specifier] of readFileSync(file, 'utf8').matchAll(staticImport)) {
          if (LAZY_ONLY.includes(specifier)) {
            if (ALLOWED[pkg.name]?.[specifier]) {
              used.add(`${pkg.name}\0${specifier}`)
              continue
            }
            const chain = []
            for (let f = file; f; f = parents.get(f)) chain.unshift(relative(dir, f))
            failures.push(`${pkg.name}: ${chain.join(' -> ')} -> ${specifier}`)
          } else if (specifier.startsWith('.')) {
            const target = resolve(dirname(file), specifier)
            if (!parents.has(target) && existsSync(target)) {
              parents.set(target, file)
              queue.push(target)
            }
          }
        }
      }
    }
  }
  for (const [name, specifiers] of Object.entries(ALLOWED)) {
    for (const [specifier, followUp] of Object.entries(specifiers)) {
      if (!used.has(`${name}\0${specifier}`)) {
        failures.push(
          `${name}: no longer reaches ${specifier} eagerly; remove its ALLOWED entry (${followUp})`,
        )
      }
    }
  }

  if (failures.length > 0) {
    console.error(`Static imports of ${LAZY_ONLY.join(' or ')} reachable from package entries:\n`)
    for (const failure of failures) console.error(`  ${failure}`)
    process.exitCode = 1
    return
  }
  process.stdout.write(
    `No package entry statically reaches ${LAZY_ONLY.join(' or ')} outside the allow list (${checked} entries checked)\n`,
  )
}

// knip loads entry scripts while analysing them; only run when invoked directly.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()

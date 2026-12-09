import {relative} from 'node:path'
import {isMainThread} from 'node:worker_threads'

import {NAME} from './name'
import type {RewrittenImport} from './rewriteImports'
import {standInById} from './standIns'
import {LAZY_ONLY} from './userCode'

const PREFIX = `[${NAME}]`

/** The package a file in `node_modules` belongs to. */
function packageOf(root: string, filename: string): string {
  const parts = filename.split(/[\\/]/)
  const index = parts.lastIndexOf('node_modules')
  if (index === -1) return relative(root, filename)
  return parts[index + 1]?.startsWith('@')
    ? `${parts[index + 1]}/${parts[index + 2]}`
    : parts[index + 1]!
}

// `sanity build` creates separate Vite configs, and plugin instances, for schema extraction and the client
const reported = new Set<string>()
// Schema extraction runs in a worker thread; the client build on the main thread rewrites the same modules
const summarize = isMainThread

/**
 * Collects rewrites and prints one summary per pass on stderr. Vite's logger is not used, because
 * `sanity build` runs Vite with `logLevel: 'silent'`.
 */
export class Reporter {
  #pending = new Map<string, Map<string, RewrittenImport>>()
  #timer: ReturnType<typeof setTimeout> | undefined
  #root = process.cwd()
  readonly #debug: boolean
  readonly #write: (message: string) => void

  constructor(
    debug: boolean,
    write: (message: string) => void = (message) => void process.stderr.write(`${message}\n`),
  ) {
    this.#debug = debug
    this.#write = write
  }

  setRoot(root: string): void {
    this.#root = root
  }

  debug(message: string): void {
    if (this.#debug) this.#write(`${PREFIX} ${message}`)
  }

  record(filename: string, rewritten: RewrittenImport[]): void {
    for (const move of rewritten) {
      const key = `${filename}\0${move.from}\0${move.name}`
      if (reported.has(key)) continue
      reported.add(key)
      const pending = this.#pending.get(filename) ?? new Map<string, RewrittenImport>()
      pending.set(key, move)
      this.#pending.set(filename, pending)
    }
    if (this.#pending.size === 0) return
    // Dev servers have no end of a pass, so they get a summary once rewrites stop for a moment
    clearTimeout(this.#timer)
    this.#timer = setTimeout(() => this.flush(), 1000)
    this.#timer.unref()
  }

  flush(): void {
    clearTimeout(this.#timer)
    if (this.#pending.size === 0) return

    const byPackage = new Map<string, Set<string>>()
    const standIns = new Map<string, string>()
    let count = 0
    let lazyOnly = false
    for (const [filename, moves] of this.#pending) {
      const pkg = packageOf(this.#root, filename)
      const names = byPackage.get(pkg) ?? new Set<string>()
      for (const move of moves.values()) {
        const standIn = standInById(move.to)
        names.add(standIn ? `${move.name} (stand-in)` : move.name)
        if (standIn) standIns.set(move.name, standIn.description)
        lazyOnly ||= LAZY_ONLY.test(move.to)
        count++
        this.debug(
          `${relative(this.#root, filename)}: ${move.name} '${move.from}' -> ${move.renamed ? `${move.renamed} ` : ''}'${move.to}'`,
        )
      }
      byPackage.set(pkg, names)
    }
    this.#pending.clear()
    if (!summarize) return

    const lines = [
      `${PREFIX} Rewrote ${count} ${count === 1 ? 'import' : 'imports'} inside node_modules of exports that Studio v7 ${standIns.size > 0 ? 'moved or removed' : 'moved'}, until these packages support v7:`,
      ...[...byPackage]
        .toSorted(([a], [b]) => a.localeCompare(b))
        .map(([pkg, names]) => `  ${pkg}: ${[...names].toSorted().join(', ')}`),
      ...[...standIns]
        .toSorted(([a], [b]) => a.localeCompare(b))
        .map(
          ([name, description]) => `\`${name}\` was removed in v7; its stand-in ${description}.`,
        ),
      ...(lazyOnly
        ? ['The internals `/lazy` and `/structure` entries are meant for lazily loaded code only.']
        : []),
    ]
    this.#write(lines.join('\n'))
  }
}

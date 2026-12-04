import {relative} from 'node:path'
import {isMainThread} from 'node:worker_threads'

import {CONFIG_OPTION_NOTES, findStandIn} from './compat'
import type {ConfigOption} from './configOptions'
import type {RewrittenImport} from './rewriteImports'

const PREFIX = '[sanity/moved-exports]'
const LAZY_ONLY =
  /\/_dangerously_use_private_internals_that_do_not_follow_semver\/(?:lazy|structure)$/

/** The package a file belongs to, or its path relative to the studio when it is the studio's own code. */
function sourceOf(root: string, filename: string): string {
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
  #pendingConfig = new Map<string, Set<ConfigOption>>()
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

  record(filename: string, rewritten: RewrittenImport[], configOptions: ConfigOption[] = []): void {
    for (const option of configOptions) {
      const key = `${filename}\0config\0${option}`
      if (reported.has(key)) continue
      reported.add(key)
      this.#pendingConfig.set(
        filename,
        (this.#pendingConfig.get(filename) ?? new Set()).add(option),
      )
    }
    for (const move of rewritten) {
      const key = `${filename}\0${move.from}\0${move.name}`
      if (reported.has(key)) continue
      reported.add(key)
      const pending = this.#pending.get(filename) ?? new Map<string, RewrittenImport>()
      pending.set(key, move)
      this.#pending.set(filename, pending)
    }
    if (this.#pending.size === 0 && this.#pendingConfig.size === 0) return
    // Dev servers have no end of a pass, so they get a summary once rewrites stop for a moment
    clearTimeout(this.#timer)
    this.#timer = setTimeout(() => this.flush(), 1000)
    this.#timer.unref()
  }

  flush(): void {
    clearTimeout(this.#timer)
    if (this.#pending.size === 0 && this.#pendingConfig.size === 0) return

    const bySource = new Map<string, Set<string>>()
    const standIns = new Map<string, string>()
    let count = 0
    let lazyOnly = false
    for (const [filename, moves] of this.#pending) {
      const source = sourceOf(this.#root, filename)
      const names = bySource.get(source) ?? new Set<string>()
      for (const move of moves.values()) {
        const standIn = findStandIn(move.to)
        names.add(standIn ? `${move.name} (stand-in)` : move.name)
        if (standIn) standIns.set(move.name, standIn.description)
        lazyOnly ||= standIn ? standIn.lazy : LAZY_ONLY.test(move.to)
        count++
        this.debug(`${relative(this.#root, filename)}: ${move.name} '${move.from}' -> '${move.to}'`)
      }
      bySource.set(source, names)
    }
    const config = [...this.#pendingConfig].flatMap(([filename, options]) =>
      [...options].map(
        (option) => `  ${relative(this.#root, filename)}: ${CONFIG_OPTION_NOTES[option]}.`,
      ),
    )
    this.#pending.clear()
    this.#pendingConfig.clear()
    if (!summarize) return

    const lines = [
      ...(count > 0
        ? [
            `${PREFIX} Rewrote ${count} ${count === 1 ? 'import' : 'imports'} of exports that Studio v7 moved, until these packages update them:`,
            ...[...bySource]
              .toSorted(([a], [b]) => a.localeCompare(b))
              .map(([source, names]) => `  ${source}: ${[...names].toSorted().join(', ')}`),
            ...[...standIns].map(
              ([name, description]) =>
                `\`${name}\` was removed in v7; its stand-in ${description}.`,
            ),
          ]
        : []),
      ...(config.length > 0
        ? [
            count > 0
              ? 'The studio config is bridged where it sets options v7 changed:'
              : `${PREFIX} The studio config is bridged where it sets options v7 changed:`,
            ...config.toSorted(),
          ]
        : []),
      ...(lazyOnly
        ? ['The internals `/lazy` and `/structure` entries are meant for lazily loaded code only.']
        : []),
    ]
    this.#write(lines.join('\n'))
  }
}

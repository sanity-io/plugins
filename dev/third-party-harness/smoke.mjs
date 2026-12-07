#!/usr/bin/env node
// Opens a studio page signed in with STUDIO_AUTH_TOKEN and reports whether it renders without an
// error screen or uncaught errors. Use it on a deployed preview, on `pnpm dev`, or with --serve on
// a scratch build from vite-only.mjs (served on port 3333, the origin the project allows; a lock
// keeps parallel workers from serving at once).
//
//   node dev/third-party-harness/smoke.mjs <base url> <path> [--name <npm name>] [--serve <studio dir>]
//
// <path> is relative to the base, e.g. `/third-party-sanity-plugin-note-field/intent/create/type=noteFieldDemo/`.
// Vercel previews of this repo sit behind Deployment Protection, which reads as a failure here;
// smoke a local build instead (`--serve dev/test-studio` after its `build`).
import {spawn} from 'node:child_process'
import {mkdirSync, rmSync, writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'
import {setTimeout as sleep} from 'node:timers/promises'
import {fileURLToPath} from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const out = process.env.OUT ?? '/tmp/sapp5002/results'
const {chromium} = createRequire(path.join(root, 'e2e/package.json'))('@playwright/test')

const args = process.argv.slice(2)
const option = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const [base, pagePath] = args.filter(
  (arg, i) => !arg.startsWith('--') && !args[i - 1]?.startsWith('--'),
)
const name = option('--name') ?? pagePath
const serveDir = option('--serve')
const token = process.env.STUDIO_AUTH_TOKEN
if (!token) throw new Error('STUDIO_AUTH_TOKEN is not set')

const lock = '/tmp/sapp5002/port-3333.lock'
let server
if (serveDir) {
  for (;;) {
    try {
      mkdirSync(lock)
      break
    } catch {
      await sleep(2000)
    }
  }
  server = spawn('pnpm', ['exec', 'sanity', 'preview', '--port', '3333'], {
    cwd: serveDir,
    env: {PATH: process.env.PATH, HOME: process.env.HOME},
    stdio: 'ignore',
  })
  await sleep(6000)
}

const errors = []
const browser = await chromium.launch()
try {
  const page = await browser.newPage({viewport: {width: 1440, height: 900}})
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text().slice(0, 300)}`)
  })
  await page.goto(`${base}${pagePath}#token=${encodeURIComponent(token)}`)
  await page.waitForLoadState('networkidle', {timeout: 10_000}).catch(() => {})
  await sleep(4000)
  const text = await page.locator('body').innerText()
  const errorScreen =
    /An error occurred|Uncaught error|Something went wrong|crashed|Unhandled Runtime Error|Failed to load/i.exec(
      text,
    )?.[0]
  const slug = String(name).replace(/^@/, '').replaceAll(/[/:]+/g, '-')
  mkdirSync(out, {recursive: true})
  await page.screenshot({path: path.join(out, `${slug}.smoke.png`)})
  const result = {
    name,
    url: `${base}${pagePath}`,
    renders: !errorScreen,
    errorScreen,
    errors: errors.slice(0, 20),
  }
  writeFileSync(path.join(out, `${slug}.smoke.json`), `${JSON.stringify(result, null, 2)}\n`)
  console.log(
    `${name}: ${result.renders ? 'renders' : `ERROR SCREEN (${errorScreen})`}, ${errors.length} console/page errors`,
  )
} finally {
  await browser.close()
  if (server) {
    server.kill()
    rmSync(lock, {recursive: true, force: true})
  }
}

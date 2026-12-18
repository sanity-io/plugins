import {execSync} from 'node:child_process'
import {readdirSync, rmSync} from 'node:fs'
import {join} from 'node:path'

import type {PlopTypes} from '@turbo/gen'
import hostedGitInfo from 'hosted-git-info'
import validateNpmPackageName from 'validate-npm-package-name'

interface Inquirer {
  prompt<T>(question: PlopTypes.PromptQuestion): Promise<T>
}

interface NpmPackageJson {
  name: string
  version: string
  description: string
  keywords?: string[]
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
  repository?: string | {type?: string; url?: string; directory?: string}
}

interface NpmPackageData {
  name: string
  versions: Record<string, NpmPackageJson>
}

async function fetchNpmPackage(name: string): Promise<NpmPackageData | null> {
  const url = `https://registry.npmjs.org/${name}`
  const response = await fetch(url)

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch npm package: ${response.statusText}`)
  }

  return response.json() as Promise<NpmPackageData>
}

function getSetupInstructions(name: string): string {
  return `
The npm package "${name}" does not exist yet.

First, create the package on npm by running the setup-trusted-publish workflow:

1. Go to https://github.com/sanity-io/plugins/actions/workflows/setup-trusted-publish.yml
2. Click "Run workflow"
3. Enter "${name}" in "The package name"
4. Click "Run workflow" in the popover
5. Wait for the workflow to complete

Then, configure trusted publishing by running locally (requires npm >= 11.10.0):

  npm trust github ${name} --file=release.yml --repository=sanity-io/plugins

After completing these steps, run this generator again.
`
}

/**
 * Derives a default export name from a package name.
 *
 * Examples:
 * - sanity-plugin-mux-input → muxInput
 * - @sanity/vercel-bypass-protection → vercelBypassProtection
 * - @sanity/code-input → codeInput
 * - @sanity/personalization-plugin → personalization
 * - @sanity/sanity-plugin-async-list → asyncList
 */
function derivePluginNamedExport(name: string): string {
  let result = name

  // Remove @scope/ prefix if present
  if (result.startsWith('@')) {
    result = result.split('/')[1] || result
  }

  // Remove sanity-plugin- prefix if present
  if (result.startsWith('sanity-plugin-')) {
    result = result.slice('sanity-plugin-'.length)
  }

  // Remove -plugin suffix if present
  if (result.endsWith('-plugin')) {
    result = result.slice(0, -'-plugin'.length)
  }

  // Convert kebab-case to camelCase
  return result.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
}

function isValidSetupPackage(name: string, packageJson: NpmPackageJson): boolean {
  return (
    packageJson.version === '0.0.1' &&
    packageJson.description === `OIDC trusted publishing setup package for ${name}` &&
    Array.isArray(packageJson.keywords) &&
    packageJson.keywords.length === 3 &&
    packageJson.keywords[0] === 'oidc' &&
    packageJson.keywords[1] === 'trusted-publishing' &&
    packageJson.keywords[2] === 'setup'
  )
}

interface RepositoryUrls {
  /** The root repository URL (e.g., https://github.com/sanity-io/sanity-plugin-foo) */
  repositoryUrl: string | undefined
  /** The URL to the source directory, including tree/main/directory if specified */
  sourceUrl: string | undefined
}

function getRepositoryUrls(packageJson: NpmPackageJson): RepositoryUrls {
  const repo = packageJson.repository
  if (!repo) return {repositoryUrl: undefined, sourceUrl: undefined}

  const repoString = typeof repo === 'string' ? repo : repo.url
  if (!repoString) return {repositoryUrl: undefined, sourceUrl: undefined}

  const info = hostedGitInfo.fromUrl(repoString)
  if (!info) return {repositoryUrl: undefined, sourceUrl: undefined}

  const repositoryUrl = info.browse()
  const directory = typeof repo === 'object' ? repo.directory : undefined

  // If there's a directory, construct a URL to that path in the repo
  const sourceUrl = directory ? `${repositoryUrl}/tree/main/${directory}` : repositoryUrl

  return {repositoryUrl, sourceUrl}
}

/**
 * Packages that should not be copied from dependencies when migrating a plugin.
 * These packages should always be in peerDependencies or devDependencies instead.
 */
const DEPENDENCIES_EXCLUDE_LIST = new Set([
  '@sanity/incompatible-plugin', // legacy Sanity v2 compatibility library, no longer needed
  'styled-components', // should always be a peer dependency
  'sanity', // should always be a peer/dev dependency
])

/**
 * Filters dependencies from a package.json, removing packages that should not be copied.
 */
function filterDependencies(
  dependencies: Record<string, string> | undefined,
): Record<string, string> | undefined {
  if (!dependencies) return undefined

  const filtered: Record<string, string> = {}

  for (const [name, version] of Object.entries(dependencies)) {
    if (!DEPENDENCIES_EXCLUDE_LIST.has(name)) {
      filtered[name] = version
    }
  }

  return Object.keys(filtered).length > 0 ? filtered : undefined
}

type StudioSupport = 'v6-v7' | 'v7'

async function promptStudioSupport(inquirer: Inquirer): Promise<StudioSupport> {
  const {studioSupport} = await inquirer.prompt<{studioSupport: StudioSupport}>({
    type: 'list',
    name: 'studioSupport',
    message: 'Which Sanity Studio versions will this plugin support?',
    choices: [
      {name: 'Studio v7 and v6 (peers from catalog:peer)', value: 'v6-v7'},
      {name: 'Studio v7 only (peers from catalog:peer-next-major)', value: 'v7'},
    ],
    default: 'v6-v7',
  })
  return studioSupport
}

const skipWithoutCssModules = (data: {hasCssModules?: boolean}) =>
  data.hasCssModules ? undefined : 'no styling selected; skipping CSS Modules setup'

/**
 * The plugin's `@repo/css-modules-kit` script name, e.g. `workflow` for `sanity-plugin-workflow`
 * and `themer` for `@sanity/themer`
 */
function cssTypesName(name: string): string {
  return name.replace(/^@sanity\//, '').replace(/^sanity-plugin-/, '')
}

/**
 * Registers the plugin with `@repo/css-modules-kit`, whose `generate` script writes the typings of
 * every CSS module in the monorepo; the plugin's `prebuild` runs its own script
 */
function cssTypesActions(): PlopTypes.ActionType[] {
  const path = '{{ turbo.paths.root }}/packages/@repo/css-modules-kit/package.json'
  return [
    {
      type: 'append',
      path,
      pattern: /"generate": "(?<insertion>)/,
      template: 'pnpm run generate:{{ cssTypesName name }} && ',
      separator: '',
      skip: skipWithoutCssModules,
    },
    {
      type: 'append',
      path,
      pattern: /"generate": "[^"]*",(?<insertion>)/,
      template:
        '    "generate:{{ cssTypesName name }}": "cmk --clean --project ../../../plugins/{{ name }}",',
      skip: skipWithoutCssModules,
    },
  ]
}

/**
 * Registers the plugin's example in a test studio: its dependency, example file, import and entry
 * in the Home workspace. `dev/test-studio-legacy` runs the oldest Studio v6 that `catalog:peer` allows,
 * so it only gets plugins that support v6.
 */
function testStudioActions(studio: 'test-studio' | 'test-studio-legacy'): PlopTypes.ActionType[] {
  const skip = (data: {studioSupport?: StudioSupport}) =>
    studio === 'test-studio-legacy' && data.studioSupport === 'v7'
      ? 'Studio v7 only; skipping test-studio-legacy'
      : undefined
  return [
    {
      type: 'append',
      path: `{{ turbo.paths.root }}/dev/${studio}/package.json`,
      pattern: /"dependencies": {(?<insertion>)/,
      template: '    "{{ name }}": "workspace:*",',
      skip,
    },
    {
      type: 'add',
      path: `{{ turbo.paths.root }}/dev/${studio}/src/{{ dashCase pluginNamedExport }}/index.tsx`,
      templateFile: 'templates/dev/test-studio-example.tsx.hbs',
      skip,
    },
    {
      type: 'append',
      path: `{{ turbo.paths.root }}/dev/${studio}/sanity.config.ts`,
      pattern: /from 'sanity'(?<insertion>)/,
      template:
        "\nimport { {{ pluginNamedExport }}Example } from '#{{ dashCase pluginNamedExport }}'",
      skip,
    },
    {
      type: 'append',
      path: `{{ turbo.paths.root }}/dev/${studio}/sanity.config.ts`,
      pattern: /(?<insertion>)\/\/ add new plugins here/,
      template: '      {{ pluginNamedExport }}Example(),',
      skip,
    },
  ]
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  // Register a helper to output JSON (useful for arrays like keywords)
  plop.setHelper('json', (value) => JSON.stringify(value))
  plop.setHelper('cssTypesName', cssTypesName)
  // A v7-only plugin can't use `catalog:peer`, which also accepts v6
  plop.setHelper('peerCatalog', (studioSupport: StudioSupport) =>
    studioSupport === 'v7' ? 'catalog:peer-next-major' : 'catalog:peer',
  )
  plop.setHelper('supportsStudioV6', (studioSupport: StudioSupport) => studioSupport !== 'v7')

  // Register custom action for git subtree add
  plop.setActionType('gitSubtreeAdd', (answers, _config, plop) => {
    if (!plop) {
      throw new Error('Plop instance is required')
    }

    const rootPath = plop.getDestBasePath()

    // Validate plugin name to prevent command injection
    // Plugin names are already validated by npm package name rules, but double-check
    const pluginName = String((answers as any).name)
    const {errors} = validateNpmPackageName(pluginName)
    if (errors?.length) {
      throw new Error(`Invalid plugin name: ${pluginName}\n${errors.join(', ')}`)
    }

    const pluginDir = join(rootPath, 'plugins', pluginName)

    const repoUrl = (answers as any).originalRepositoryUrl
    if (!repoUrl) {
      throw new Error(
        'No repository URL found in npm package metadata. Cannot use git subtree.\n' +
          'You may need to manually clone the source repository.',
      )
    }

    // Validate that the URL is a proper GitHub HTTPS URL to prevent command injection
    const gitUrlString = String(repoUrl)
    if (!gitUrlString.startsWith('https://github.com/')) {
      throw new Error(
        `Invalid repository URL: ${gitUrlString}\n` +
          `Only GitHub HTTPS URLs are supported (e.g., https://github.com/org/repo)`,
      )
    }

    // Use HTTPS URL directly (works without SSH keys)
    // Ensure it has .git extension
    const gitUrl = gitUrlString.endsWith('.git') ? gitUrlString : `${gitUrlString}.git`

    // Detect the default branch using git ls-remote --symref
    // Output looks like: "ref: refs/heads/main\tHEAD"
    let branch: string
    try {
      const output = execSync(`git ls-remote --symref ${gitUrl} HEAD`, {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'pipe'],
      })
      const match = output.match(/ref: refs\/heads\/(\S+)\s+HEAD/)
      if (match) {
        branch = match[1]!
      } else {
        throw new Error('Could not parse default branch from ls-remote output')
      }
    } catch (error) {
      throw new Error(
        `Failed to detect default branch for ${gitUrl}.\n` +
          `This may indicate:\n` +
          `  - Network connectivity issues\n` +
          `  - Invalid or inaccessible repository URL\n` +
          `  - Repository does not exist or is private`,
        {cause: error},
      )
    }

    console.log(
      `\n📦 Running: git subtree add --prefix=plugins/${pluginName} ${gitUrl} ${branch}\n`,
    )

    execSync(`git subtree add --prefix=plugins/${pluginName} ${gitUrl} ${branch}`, {
      cwd: rootPath,
      stdio: 'inherit',
    })

    // Clean up: keep only src/, CHANGELOG.md, and README.md
    const entries = readdirSync(pluginDir)
    const keepList = new Set(['src', 'CHANGELOG.md', 'README.md'])
    const deleted: string[] = []

    for (const entry of entries) {
      if (!keepList.has(entry)) {
        rmSync(join(pluginDir, entry), {recursive: true, force: true})
        deleted.push(entry)
      }
    }

    console.log(`\n🧹 Removed: ${deleted.join(', ')}\n`)

    // Stage and commit the cleanup
    execSync('git add -A', {cwd: rootPath, stdio: 'pipe'})
    try {
      execSync(
        `git commit -m "chore(${pluginName}): remove files that will be regenerated by scaffold"`,
        {cwd: rootPath, stdio: 'pipe'},
      )
    } catch {
      // Ignore error if there are no changes to commit
      // This can happen if all files were kept (e.g., only src/ and CHANGELOG.md existed)
    }

    return `✅ Subtree added from ${gitUrl} (${branch}), cleaned up ${deleted.length} files`
  })

  plop.setGenerator('new plugin', {
    description: 'Generates a new Sanity Studio plugin',
    prompts: async (_inquirer) => {
      const inquirer = _inquirer as Inquirer
      // Step 1: Get and validate the plugin name
      const {name} = await inquirer.prompt<{name: string}>({
        type: 'input',
        name: 'name',
        message: 'What is the name of the plugin?',
        validate: (input: string) => {
          if (!input) {
            return 'Plugin name is required'
          }
          const {errors} = validateNpmPackageName(input)
          if (errors?.length) {
            return errors.join(', ')
          }
          if (input.startsWith('@') && !input.startsWith('@sanity/')) {
            return 'Only the @sanity scope is allowed'
          }
          return true
        },
      })

      // Step 2: Check npm package existence and validate
      console.log(`\nChecking npm registry for "${name}"...`)

      const npmPackage = await fetchNpmPackage(name)

      if (!npmPackage) {
        // Package doesn't exist - show setup instructions and abort
        console.error(getSetupInstructions(name))
        throw new Error(`Package "${name}" does not exist on npm. See instructions above.`)
      }

      // Package exists - check versions
      const versions = Object.keys(npmPackage.versions)

      if (versions.length === 0) {
        console.error(getSetupInstructions(name))
        throw new Error(`Package "${name}" has no published versions. See instructions above.`)
      }

      if (versions.length > 1 || versions[0] !== '0.0.1') {
        throw new Error(
          `Package "${name}" already has published versions other than 0.0.1 (found: ${versions.join(', ')}).\n` +
            `Use the "copy plugin" command instead to migrate an existing plugin.`,
        )
      }

      // Check if the 0.0.1 package.json matches the setup template
      const setupPackageJson = npmPackage.versions['0.0.1']

      if (!isValidSetupPackage(name, setupPackageJson!)) {
        throw new Error(
          `Package "${name}@0.0.1" exists but doesn't match the expected OIDC setup template.\n` +
            `This appears to be a real published package.\n` +
            `Use the "copy plugin" command instead to migrate an existing plugin.`,
        )
      }

      console.log(`✓ Package "${name}" is a valid OIDC setup package. Proceeding...\n`)

      // Step 3: Get description
      const {description} = await inquirer.prompt<{description: string}>({
        type: 'input',
        name: 'description',
        message:
          'What is the description of the plugin?\n  (Used in package.json and README.md intro)',
      })

      // Step 4: Get plugin named export
      const defaultExport = derivePluginNamedExport(name)
      const {pluginNamedExport} = await inquirer.prompt<{pluginNamedExport: string}>({
        type: 'input',
        name: 'pluginNamedExport',
        message:
          'What should the plugin export be named?\n  (Used in imports like: import { X } from ...)',
        default: defaultExport,
      })

      // Step 5: Ask about styling. New (greenfield) plugins use CSS Modules — never
      // styled-components — per the sanity-plugin-best-practices skill.
      const {hasCssModules} = await inquirer.prompt<{hasCssModules: boolean}>({
        type: 'confirm',
        name: 'hasCssModules',
        message: 'Will this plugin include styling? (sets up CSS Modules; recommended for any UI)',
        default: true,
      })

      const studioSupport = await promptStudioSupport(inquirer)

      // Version starts at 0.0.1 for new plugins (replaces the OIDC setup package).
      // `hasStyledComponents` is always false for new plugins (greenfield uses CSS Modules).
      return {
        name,
        description,
        pluginNamedExport,
        hasCssModules,
        hasStyledComponents: false,
        studioSupport,
        version: '0.0.1',
      }
    },
    actions: [
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/README.md',
        templateFile: 'templates/README.md.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/index.ts',
        templateFile: 'templates/src/index.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/index.test.ts',
        templateFile: 'templates/src/index.test.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/components/Tool.tsx',
        templateFile: 'templates/src/components/Tool.tsx.hbs',
      },
      {
        // Only scaffolded when styling was requested; Tool.tsx imports it conditionally
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/components/Tool.module.css',
        templateFile: 'templates/src/components/Tool.module.css.hbs',
        skip: skipWithoutCssModules,
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/plugin.tsx',
        templateFile: 'templates/src/plugin.tsx.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/vitest.config.ts',
        templateFile: 'templates/vitest.config.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/tsdown.config.ts',
        templateFile: 'templates/tsdown.config.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/package.json',
        templateFile: 'templates/package.json.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/tsconfig.json',
        templateFile: 'templates/tsconfig.json.hbs',
      },
      ...cssTypesActions(),
      ...testStudioActions('test-studio'),
      ...testStudioActions('test-studio-legacy'),
      // Add workspace to knip.jsonc
      // The \n in the pattern ensures the template content is appended on a new line
      // (the postgenerate formatter will clean up any whitespace)
      {
        type: 'append',
        path: '{{ turbo.paths.root }}/knip.jsonc',
        pattern: /(?<insertion>)\n    \/\/ add new plugin workspaces here/,
        templateFile: 'templates/knip-workspace-entry.hbs',
        unique: false,
      },
    ],
  })

  plop.setGenerator('copy plugin', {
    description: 'Copies an existing Sanity Studio plugin into the monorepo',
    prompts: async (_inquirer) => {
      const inquirer = _inquirer as Inquirer
      // Step 1: Get and validate the plugin name
      const {name} = await inquirer.prompt<{name: string}>({
        type: 'input',
        name: 'name',
        message: 'What is the name of the plugin?',
        validate: (input: string) => {
          if (!input) {
            return 'Plugin name is required'
          }
          const {errors} = validateNpmPackageName(input)
          if (errors?.length) {
            return errors.join(', ')
          }
          if (input.startsWith('@') && !input.startsWith('@sanity/')) {
            return 'Only the @sanity scope is allowed'
          }
          return true
        },
      })

      // Step 2: Check npm package existence and validate
      console.log(`\nChecking npm registry for "${name}"...`)

      const npmPackage = await fetchNpmPackage(name)

      if (!npmPackage) {
        throw new Error(
          `Package "${name}" does not exist on npm.\n` +
            `Use the "new plugin" command to create a new plugin.`,
        )
      }

      // Package exists - check versions
      const versions = Object.keys(npmPackage.versions)

      if (versions.length === 0) {
        throw new Error(
          `Package "${name}" has no published versions.\n` +
            `Use the "new plugin" command to create a new plugin.`,
        )
      }

      // Disallow 0.0.1 only if it's a valid OIDC setup package
      // (more than one release is always fine, single release that isn't a setup package is fine)
      if (versions.length === 1 && versions[0] === '0.0.1') {
        const setupPackageJson = npmPackage.versions['0.0.1']
        if (isValidSetupPackage(name, setupPackageJson!)) {
          throw new Error(
            `Package "${name}@0.0.1" is an OIDC setup package, not a real published plugin.\n` +
              `Use the "new plugin" command to create a new plugin.`,
          )
        }
      }

      // Get the latest version's package.json for metadata
      const latestVersion = versions[versions.length - 1]
      const latestPackageJson = npmPackage.versions[latestVersion!]!

      console.log(`✓ Found "${name}@${latestVersion}". Proceeding...\n`)

      // Extract version, description, repository URLs, and keywords from package metadata
      const version = latestPackageJson.version
      const description = latestPackageJson.description || ''
      const {repositoryUrl: originalRepositoryUrl, sourceUrl: originalSourceUrl} =
        getRepositoryUrls(latestPackageJson)
      // `plugin-kit/sanity-studio-plugin-keyword` fails `pnpm lint` without it
      const keywords = latestPackageJson.keywords && [
        ...new Set([...latestPackageJson.keywords, 'sanity-studio-plugin']),
      ]

      // Filter and copy dependencies from the original plugin
      const dependencies = filterDependencies(latestPackageJson.dependencies)

      // Check for styled-components in both devDependencies and peerDependencies
      const hasStyledComponents =
        latestPackageJson.devDependencies?.['styled-components'] !== undefined &&
        latestPackageJson.peerDependencies?.['styled-components'] !== undefined

      // Step 3: Get plugin named export
      const defaultExport = derivePluginNamedExport(name)
      const {pluginNamedExport} = await inquirer.prompt<{pluginNamedExport: string}>({
        type: 'input',
        name: 'pluginNamedExport',
        message:
          'What should the plugin export be named?\n  (Used in imports like: import { X } from ...)',
        default: defaultExport,
      })

      const studioSupport = await promptStudioSupport(inquirer)

      return {
        name,
        description,
        pluginNamedExport,
        hasStyledComponents,
        studioSupport,
        // Transfers keep their existing styled-components; styling is never migrated to
        // CSS Modules during the initial port (see the plugin-transfer skill).
        hasCssModules: false,
        version,
        originalRepositoryUrl,
        originalSourceUrl,
        keywords,
        dependencies,
      }
    },
    actions: [
      // First action - import repo with git subtree and clean up
      {
        type: 'gitSubtreeAdd',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/README.todo.md',
        templateFile: 'templates/README.todo.md.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/src/index.test.ts',
        templateFile: 'templates/src/index.test.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/vitest.config.ts',
        templateFile: 'templates/vitest.config.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/tsdown.config.ts',
        templateFile: 'templates/tsdown.config.ts.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/package.json',
        templateFile: 'templates/package.json.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/plugins/{{ name }}/tsconfig.json',
        templateFile: 'templates/tsconfig.json.hbs',
      },
      ...testStudioActions('test-studio'),
      ...testStudioActions('test-studio-legacy'),
      // Add workspace to knip.jsonc
      // The \n in the pattern ensures the template content is appended on a new line
      // (the postgenerate formatter will clean up any whitespace)
      {
        type: 'append',
        path: '{{ turbo.paths.root }}/knip.jsonc',
        pattern: /(?<insertion>)\n    \/\/ add new plugin workspaces here/,
        templateFile: 'templates/knip-workspace-entry.hbs',
        unique: false,
      },
    ],
  })
}

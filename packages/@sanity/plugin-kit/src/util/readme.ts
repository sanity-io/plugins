import licenses from '@rexxars/choosealicense-list'

import type {PackageData} from '../actions/inject'
import type {PackageJson} from '../actions/verify/types'
import {studioTargetOf, studioTargets} from '../constants'
import {readSanityRange} from '../sanity-peer-range'
import {outdent} from './outdent'
import type {User} from './user'

export function generateReadme(data: PackageData) {
  const {user, pluginName, license, pkg} = data

  return (
    outdent`
    # ${pluginName}

    ${studioBadges(pluginName ?? 'unknown', pkg)}

    ${installationSnippet(pluginName ?? 'unknown')}

    ## Usage

    Add it as a plugin in \`sanity.config.ts\` (or .js):

    \`\`\`ts
    import {defineConfig} from 'sanity'
    import {myPlugin} from '${pluginName}'

    export default defineConfig({
      //...
      plugins: [myPlugin({})],
    })
    \`\`\`

    ${getLicenseText(license?.id, user?.name ? (user as User) : undefined)}
    ${developTestSnippet()}
  ` + '\n'
  )
}

/**
 * A badge for each Studio major the plugin's `sanity` peer range allows, v6 before v7, linking to the
 * package's page on that major's are-we-vX-yet site. A range this does not read, such as
 * `catalog:`, counts as its studio target's range.
 */
export function studioBadges(packageName: string, pkg: PackageJson = {}) {
  const range = pkg.peerDependencies?.['sanity']
  const read =
    (range === undefined ? undefined : readSanityRange(range)) ??
    readSanityRange(studioTargets[studioTargetOf(pkg)].peerDependencies.sanity)!
  const majors = [...(read.v6 ? [6] : []), ...(read.allowsV7 ? [7] : [])]
  return majors
    .map((major) => {
      const origin = `https://are-we-v${major}-yet.sanity.dev`
      return `[![Sanity Studio v${major} support](${origin}/package/${packageName}/badge.svg)](${origin}/package/${packageName})`
    })
    .join('\n')
}

export function installationSnippet(packageName: string) {
  return outdent`
    ## Installation

    \`\`\`sh
    npm install ${packageName}
    \`\`\`
    `
}

export function developTestSnippet() {
  return outdent`
    ## Develop & test

    This plugin uses [@sanity/plugin-kit](https://github.com/sanity-io/plugins/tree/main/packages/@sanity/plugin-kit)
    with default configuration for build & watch scripts.

    See [Testing a plugin in Sanity Studio](https://github.com/sanity-io/plugins/tree/main/packages/@sanity/plugin-kit#testing-a-plugin-in-sanity-studio)
    on how to run this plugin with hotreload in the studio.
  `
}

export function getLicenseText(licenseId?: string, user?: User) {
  if (!licenseId) {
    return ''
  }

  const license = licenses.find(licenseId)
  let licenseName: string | undefined = license ? license.title : undefined
  licenseName = licenseName?.replace(/\s+license$/i, '')

  let licenseText = '## License\n'
  if (licenseName && user?.name) {
    licenseText = `${licenseText}\n[${licenseName}](LICENSE) © ${user?.name}\n`
  } else if (licenseName) {
    licenseText = `${licenseText}\n[${licenseName}](LICENSE)\n`
  } else {
    licenseText = `${licenseText}\nSee [LICENSE](LICENSE)`
  }

  return licenseText
}

export function isDefaultGitHubReadme(readme: string) {
  if (!readme) {
    return false
  }

  const lines = readme.split('\n', 20).filter(Boolean)

  // title + _optional_ description
  return lines.length <= 2 && lines[0].startsWith('#')
}

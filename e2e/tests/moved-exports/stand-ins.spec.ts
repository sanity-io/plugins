import {expect, test} from '@playwright/test'

test.describe('moved exports: stand-ins for removed exports', () => {
  test('renders the v7 status icons for a draft, a published copy and a version', async ({
    page,
  }) => {
    await page.goto('./moved-exports')

    const indicator = page
      .getByTestId('moved-exports-document-status')
      .getByTestId('document-status-indicator')
    await expect(indicator).toBeVisible()
    // In the default perspective v7 shows the draft and the published copy. A version only adds
    // an icon while its release is the selected perspective.
    await expect(indicator.locator('[data-status]')).toHaveCount(2)
    await expect(indicator.locator('[data-status="draft"]')).toHaveCount(1)
    await expect(indicator.locator('[data-status="published"]')).toHaveCount(1)
  })

  test('useSource and useColorScheme return what their successors do', async ({page}) => {
    await page.goto('./moved-exports')

    // The workspace is named after the browser project, and v7 has no public scheme setter
    await expect(page.getByTestId('moved-exports-hooks')).toHaveText(
      /^(chromium|firefox) (light|dark) false$/,
    )
  })
})

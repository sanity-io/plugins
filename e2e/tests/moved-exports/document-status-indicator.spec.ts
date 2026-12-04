import {expect, test} from '@playwright/test'

test.describe('moved exports: DocumentStatusIndicator stand-in', () => {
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
})

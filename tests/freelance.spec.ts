import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [375, 1440]) {
  test(
    'freelance navigation, quote and accessibility at ' + width,
    async ({ page, context }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      if (width === 375)
        await page.getByRole('button', { name: 'Menu', exact: true }).click()
      await page
        .getByRole('navigation')
        .getByRole('link', { name: 'Freelance', exact: true })
        .click()
      await expect(page).toHaveURL(/\/freelance\/$/)
      await expect(page.locator('h1')).toHaveText('Internal tools & automation')
      await page.getByRole('button', { name: 'Français' }).click()
      await expect(page.locator('h1')).toHaveText(
        'Outils internes et automatisation',
      )
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true)
      await page.screenshot({
        path: 'test-results/freelance-' + width + '.png',
        fullPage: true,
      })
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(audit.violations.map((v) => v.id)).toEqual([])
      await page.getByRole('link', { name: 'Demander une soumission' }).click()
      await page.locator('#workflow').fill('Comparer deux fichiers')
      await page.locator('#timing').fill('Décembre')
      await context.grantPermissions(['clipboard-read', 'clipboard-write'])
      await page.getByRole('button', { name: 'Copier la demande' }).click()
      await expect(page.getByRole('status')).toHaveText('Demande copiée.')
      expect(
        await page.evaluate(() => navigator.clipboard.readText()),
      ).toContain('Décembre')
      await page.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', { value: undefined }),
      )
      await page.getByRole('button', { name: 'Copier la demande' }).click()
      await expect(page.getByLabel('Texte du courriel')).toHaveValue(
        /Comparer deux fichiers/,
      )
      await page.getByRole('button', { name: 'Préparer le courriel' }).click()
      await expect(page.getByRole('status')).toContainText(
        'Si votre messagerie',
      )
    },
  )
}

test('static freelance contact works without JavaScript', async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto('/freelance/')
  await expect(page.locator('h1')).toHaveText('Internal tools & automation')
  await expect(
    page.getByRole('link', { name: 'Email me directly' }),
  ).toHaveAttribute('href', /^mailto:/)
  await expect(page.locator('.quote-form')).toBeHidden()
  await page.close()
})

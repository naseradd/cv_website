import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

for (const width of [320, 375, 768, 1440]) {
  test(`FR/EN layout and navigation at ${width}px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400)
        errors.push(`${response.status()} ${response.url()}`)
    })
    await page.setViewportSize({ width, height: 950 })
    await page.goto('/about/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
      'Dany Naser Addin',
    )
    for (const lang of ['en', 'fr']) {
      await page
        .getByRole('button', {
          name: lang === 'en' ? 'English' : 'Français',
          exact: true,
        })
        .click()
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      const nav = page.getByRole('navigation', {
        name: lang === 'fr' ? 'Navigation principale' : 'Main navigation',
      })
      const services = nav.getByRole('link', { name: 'Services', exact: true })
      await expect(services).toHaveAttribute('href', lang === 'fr' ? '/fr/#services' : '/?lang=en#services')
      await expect(services).toBeInViewport({ ratio: 1 })
      await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1)
      await expect(nav.getByRole('link', { name: lang === 'fr' ? 'Expérience' : 'Experience', exact: true })).toHaveAttribute('aria-current', 'page')
      const profile = page.locator('#hero')
      await expect(profile.getByRole('heading', { level: 1 })).toHaveText('Dany Naser Addin')
      await expect(profile).toContainText(lang === 'fr' ? 'Chef d’équipe, outils logiciels' : 'Team Lead, Software Tooling')
      await expect(profile).toContainText('Ubisoft · Rainbow Six Siege')
      await expect(profile).toContainText(lang === 'fr'
        ? '8 développeurs, 2 designers UX et un responsable technique'
        : '8 developers, 2 UX designers and a tech lead')
      await expect(profile.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
        'href', /^https:\/\/www\.linkedin\.com\/in\/dany-naser-addin-/,
      )
      for (const target of ['experience', 'about', 'projects']) {
        await profile.locator(`a[href="#${target}"]`).click()
        await expect(page.locator(`#${target} h2`)).toBeInViewport()
      }
      const career = page.locator('#experience')
      const ubisoft = career.getByRole('article', { name: 'Ubisoft' })
      await expect(ubisoft).toHaveCount(1)
      const roles = ubisoft.locator('summary')
      await expect(roles).toHaveCount(2)
      await expect(roles.first()).toContainText(/Engineering Team Lead.*2026/)
      await expect(roles.last()).toContainText(lang === 'fr' ? /Programmeur outils.*2022.*2026/ : /Tools Programmer.*2022.*2026/)
      await expect(ubisoft.locator('details').first().getByRole('list')).toBeVisible()
      await roles.last().press('Enter')
      await expect(ubisoft.locator('details').last().getByRole('list')).toBeVisible()
      await expect(ubisoft.locator('details').first().getByRole('list')).toBeVisible()
      await roles.last().press('Space')
      await expect(ubisoft.locator('details').last().getByRole('list')).toBeHidden()
      const education = page.locator('#about')
      await expect(education.getByRole('heading', { name: 'Polytechnique Montréal' })).toBeVisible()
      await expect(education.getByRole('heading', { name: /Esisar/ })).toBeVisible()
      await expect(education).toContainText('M.Sc.A.')
      await expect(education).toContainText(lang === 'fr' ? 'Diplôme d’ingénieur' : 'Engineering degree')
      await expect(education.getByRole('link', { name: /arXiv/ })).toHaveAttribute(
        'href', 'https://arxiv.org/abs/2103.14160',
      )
      await expect(education.getByRole('link', { name: /Tech Xplore/ })).toHaveAttribute(
        'href', /^https:\/\/techxplore\.com\/news\/2021-04-/,
      )
      await expect(page.locator('#projects article')).toHaveCount(4)
      await expect(
        page.getByRole('heading', {
          name: lang === 'fr' ? 'Comment je travaille avec des agents IA' : 'How I work with AI agents',
          exact: true,
        }),
      ).toBeVisible()
      await expect(page.locator('body')).not.toContainText(
        /Human first|AI empowered|Beyond the prompt|Au-delà du prompt|Engineering with intention|Concevoir avec intention|Technical multiplier|Multiplicateur technique/i,
      )
      await expect(page.locator('body')).not.toContainText(/ComptaPerso/i)
      await expect(page.locator('#projects article').filter({ hasText: 'SQLite' })).toContainText(
        lang === 'fr' ? 'IA agentique' : 'Agentic AI',
      )
      await expect(page.locator('#projects article').filter({ hasText: 'Photo Dash' })
        .getByRole('link', { name: 'photodash.ca' })).toHaveAttribute(
        'href', lang === 'fr' ? 'https://photodash.ca/fr/' : 'https://photodash.ca/',
      )
      await expect(nav.getByRole('button', { pressed: true })).toHaveText(lang.toUpperCase())
      const directCV = profile.getByRole('link', { name: lang === 'fr' ? /Consulter mon CV/ : /View my résumé/ })
      await expect(directCV).toHaveAttribute('href', `/cv/dany-naser-addin-${lang}.pdf`)
      await expect(directCV).toHaveAttribute('target', '_blank')
      await expect(page.locator('footer a[href^="/cv/"]')).toHaveCount(0)
      await expect(
        page.locator(
          '#projects a[href*="arxiv"], #projects a[href*="techxplore"]',
        ),
      ).toHaveCount(0)
      await expect(page.locator('main > section').last()).toHaveAttribute('id', 'projects')
      const finance = page.locator('#projects article').filter({ hasText: 'SQLite' })
      const details = finance.locator('summary')
      await expect(finance.getByText(/PRODUIT PERSONNEL|PERSONAL PRODUCT/)).toBeVisible()
      await expect(page.locator('#projects article').filter({ hasText: 'Photo Dash' })
        .getByText(/EN DÉVELOPPEMENT|IN DEVELOPMENT/)).toBeVisible()
      await expect(finance.getByText(/SQLite/, { exact: false }).first()).toBeHidden()
      await details.press('Enter')
      await expect(finance.getByText(/SQLite/, { exact: false }).first()).toBeVisible()
      await details.press('Space')
      const previews = page.locator('#projects .project-preview')
      await expect(previews).toHaveCount(4)
      const scaledHeightError = async (element: HTMLElement | SVGElement) => {
        if (!(element instanceof HTMLImageElement)) throw new Error('Expected a project image')
        await element.decode()
        const { width, height } = element.getBoundingClientRect()
        return Math.abs(height - width * element.naturalHeight / element.naturalWidth)
      }
      for (const preview of await previews.all()) {
        await preview.scrollIntoViewIfNeeded()
        await expect.poll(() => preview.locator('img').evaluate(scaledHeightError)).toBeLessThan(1)
        await preview.press('Enter')
        const dialog = page.getByRole('dialog')
        await expect(dialog.locator('img')).toHaveAttribute('src', (await preview.getAttribute('href'))!)
        await expect.poll(() => dialog.locator('img').evaluate(scaledHeightError)).toBeLessThan(1)
        await expect(dialog.getByRole('button', { name: lang === 'fr' ? 'Fermer' : 'Close' })).toBeInViewport()
        await page.keyboard.press('Escape')
        await expect(preview).toBeFocused()
      }
      const employer = page.locator('#experience').getByRole('article', { name: 'Aspen Technology' }).locator('details')
      await employer.locator('summary').click()
      await expect(employer.getByRole('list')).toBeVisible()
      await employer.locator('summary').click()
      await expect(employer.getByRole('list')).toBeHidden()
      const skills = page.locator('#expertise')
      if (lang === 'en') {
        await skills.getByRole('button', { name: /DevOps/ }).click()
      } else {
        // Switching languages preserves the selected discipline.
        await expect(skills.getByRole('button', { name: /DevOps/ })).toHaveAttribute('aria-expanded', 'true')
      }
      await expect(skills.locator('#skill-operations')).toBeVisible()
      await expect(skills.locator('#skill-data')).toBeHidden()
      const showAll = skills.getByRole('checkbox')
      await showAll.press('Space')
      await expect(skills.locator('#skill-data')).toBeVisible()
      await expect(skills.locator('#skill-xr')).toBeVisible()
      await showAll.press('Space')
      const agents = page.locator('#agentic-ai')
      await expect(agents.getByRole('listitem')).toHaveCount(4)
      await expect(agents).toContainText(lang === 'fr' ? 'dépenses inhabituelles' : 'unusual expenses')
      await expect(agents).toContainText(lang === 'fr' ? 'je teste le résultat' : 'test the result')
      await expect
        .poll(() =>
          page
            .locator('img')
            .evaluateAll((images) =>
              images.every(
                (image) =>
                  (image as HTMLImageElement).complete &&
                  (image as HTMLImageElement).naturalWidth > 0,
              ),
            ),
        )
        .toBe(true)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
      expect(overflow).toBe(false)
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: 'instant' }),
      )
      await page.screenshot({
        path: `test-results/site-${width}-${lang}.png`,
        fullPage: true,
        animations: 'disabled',
      })
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(audit.violations).toEqual([])
    }
    expect(errors).toEqual([])
  })
}

test('CV dialog keyboard behavior, downloads and published asset integrity', async ({
  page,
  request,
}) => {
  await page.goto('/about/')
  const trigger = page.getByRole('button', { name: 'CV', exact: true })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('link')).toHaveCount(4)
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press('Tab')
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true)
  }
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(audit.violations).toEqual([])
  const downloadPromise = page.waitForEvent('download')
  await dialog
    .getByRole('link', { name: 'Download — Français', exact: true })
    .click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('dany-naser-addin-fr.pdf')
  expect(await download.failure()).toBeNull()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  for (const lang of ['fr', 'en']) {
    const response = await request.get(`/cv/dany-naser-addin-${lang}.pdf`)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
    const digest = (bytes: Buffer) =>
      createHash('sha256').update(bytes).digest('hex')
    expect(digest(await response.body())).toBe(
      digest(readFileSync(`public/cv/dany-naser-addin-${lang}.pdf`)),
    )
  }
  for (const path of ['/og.png', '/robots.txt', '/sitemap.xml'])
    expect((await request.get(path)).status()).toBe(200)
})

test('Language persistence, reduced motion and unavailable storage', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/about/')
  await page.getByRole('button', { name: 'Français', exact: true }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dany Naser Addin')
  const career = page.locator('#experience').getByRole('article', { name: 'Aspen Technology' }).locator('details')
  await career.locator('summary').press('Enter')
  await expect(career.getByRole('list')).toBeVisible()
  expect(
    await page.locator('main').evaluate((element) =>
      element.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running'),
    ),
  ).toBe(false)
  expect(
    await page
      .locator('html')
      .evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe('auto')
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Disabled', 'SecurityError')
      },
    }),
  )
  await page.reload()
  await page.getByRole('button', { name: 'Français', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
})

test('Essential content and CV links remain available without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/about/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'Dany Naser Addin',
  )
  await expect(page.locator('#projects article')).toHaveCount(4)
  await expect(page.locator('main a[download]')).toHaveCount(2)
  await expect(page.getByRole('heading', { name: 'Contact', exact: true })).toHaveCount(0)
  await expect(page.locator('footer#contact a[href^="mailto:"]')).toBeVisible()
  await expect(page.locator('#research').getByRole('link', { name: /arXiv/ })).toBeVisible()
  const employer = page.locator('#experience').getByRole('article', { name: 'Aspen Technology' }).locator('details')
  await employer.locator('summary').click()
  await expect(employer.getByRole('list')).toBeVisible()
  await context.close()
})

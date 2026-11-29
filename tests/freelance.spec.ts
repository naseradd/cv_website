import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync, readdirSync } from 'node:fs'

for (const width of [320, 375, 1440]) {
  test(
    'homepage services, quote and accessibility at ' + width,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 812 })
      await page.goto('/?lang=fr')
      await expect(page.locator('h1')).toContainText('Développeur indépendant')
      const header = page.getByRole('navigation', { name: 'Navigation principale' })
      const about = header.getByRole('link', { name: 'About me', exact: true })
      const services = header.getByRole('link', { name: 'Services freelance', exact: true })
      await expect(services).toHaveAttribute('aria-current', 'page')
      await expect(services).toBeInViewport({ ratio: 1 })
      await expect(about).toBeInViewport({ ratio: 1 })
      await about.click()
      await expect(page).toHaveURL(/\/fr\/about\/$/)
      await services.click()
      await expect(page).toHaveURL(/\/fr\/$/)
      const profile = page.locator('#hero .linkedin-profile-link')
      await expect(profile).toHaveAccessibleName('Voir mon profil LinkedIn')
      await expect(profile).toBeInViewport({ ratio: 1 })
      await expect(page.locator('#hero a[href="#quote"]')).toHaveCount(0)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true)
      await page.screenshot({
        path: 'test-results/freelance-' + width + '.png',
        fullPage: true,
      })
      const offers = page.getByRole('navigation', { name: 'Mes services' })
      await expect(offers.getByRole('link')).toHaveCount(3)
      await offers.getByRole('link', { name: /Agents IA/ }).click()
      await expect(page).toHaveURL(/#ai$/)
      await expect(page.locator('#ai')).toBeFocused()
      const cases = page.locator('#ai article')
      await expect(cases).toHaveCount(3)
      await expect(cases.nth(0)).toContainText('App Store')
      await expect(cases.nth(1)).toContainText('opérations bancaires inhabituelles')
      await expect(cases.nth(2)).toContainText('heure de rendez-vous')
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(audit.violations.map((v) => [v.id, v.nodes.map(n => n.target)])).toEqual([])
      const titles = page.locator('.offer-description h2')
      await expect(titles).toHaveCount(3)
      for (const title of await titles.all()) {
        const icon = (await title.locator('svg').boundingBox())!
        const text = (await title.locator('span').boundingBox())!
        expect(icon.x + icon.width).toBeLessThan(text.x)
        expect(Math.abs(icon.y + icon.height / 2 - text.y - text.height / 2)).toBeLessThan(1)
      }
      await expect(page.locator('#excel h2')).toContainText('Un logiciel sur mesure')
      await expect(page.locator('#excel + #quote')).toBeAttached()
      await page.locator('#quote').scrollIntoViewIfNeeded()
      await expect(page.locator('#quote h2')).toHaveText('Demander une soumission')
      // Intercept the receiver on arbitrary SITE_URL targets, including a published portfolio.
      const form = page.locator('form.quote-form')
      const action = await form.evaluate((element: HTMLFormElement) => element.action)
      const external = action.startsWith('https://formsubmit.co/')
      const endpoint = external
        ? action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/')
        : action
      const email = 'review@example.test'
      const message = 'Les responsables approuvent les achats par courriel.'
      await page.route(endpoint, (route) =>
        route.fulfill(external
          ? { status: 200, json: { success: 'false', message: 'Activation required' } }
          : { status: 503, json: { ok: false } }),
      )
      await form.getByRole('button').click()
      expect(
        await form
          .locator('input[name=email]')
          .evaluate((el: HTMLInputElement) => el.validity.valueMissing),
      ).toBe(true)
      await form.getByLabel('Votre courriel').fill(email)
      await form.locator('textarea').fill(message)
      await form.getByRole('button').click()
      await expect(form.getByRole('alert')).toBeVisible()
      await expect(form.locator('textarea')).toHaveValue(message)
      await page.unroute(endpoint)
      await page.route(endpoint, async (route) => {
        const fields = new URLSearchParams(route.request().postData() || '')
        expect(fields.get('message')).toBe(message)
        expect(fields.get('email')).toBe(email)
        await route.fulfill({ status: 200, json: external ? { success: 'true' } : { ok: true } })
      })
      await form.getByRole('button').click()
      await expect(page.getByRole('status')).toContainText('Demande reçue')
      await expect(page.getByRole('status')).toBeFocused()
    },
  )
}

test('French deep link and language preference', async ({ browser }) => {
  const page = await browser.newPage({ locale: 'fr-CA' })
  await page.goto('/freelance/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page).toHaveURL(/lang=en/)
  await page.goto('/?lang=fr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.close()
})

test('native POST reaches the isolated inbox with JavaScript disabled', async ({
  browser,
}) => {
  test.skip(
    !!process.env.SITE_URL,
    'Real submissions run only against the temporary test inbox.',
  )
  const page = await browser.newPage({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
  })
  await page.goto('/')
  const email = 'test@example.invalid'
  const message = 'Test de remise ' + Date.now()
  const form = page.locator('form.quote-form')
  const nativeAction = await form.getAttribute('action')
  if (nativeAction !== '/api/quote') {
    // Exercise the native POST without delivering automated test data to a real inbox.
    await page.route(nativeAction!, async route => {
      const response = await page.request.post('/api/quote', {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' },
        data: route.request().postData()!,
      })
      await route.fulfill({ response })
    })
  }
  await form.locator('[name=email]').fill(email)
  await form.locator('textarea').fill(message)
  await form.getByRole('button').focus()
  await page.keyboard.press('Enter')
  await expect(
    page.getByRole('heading', { name: 'Request received' }),
  ).toBeVisible()
  const inbox = 'test-results/quote-inbox'
  const received = readdirSync(inbox)
    .filter((f) => f.endsWith('.eml'))
    .map((f) => readFileSync(inbox + '/' + f, 'utf8'))
  expect(
    received.some(
      (mail) => mail.includes(message) && mail.includes('Reply-To: ' + email),
    ),
  ).toBe(true)
  await page.close()
})


test('portfolio evidence, returning home and old shared links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/freelance/?lang=fr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  const destinations = await page.locator('.project-note a').evaluateAll(links =>
    links.map(link => (link as HTMLAnchorElement).href),
  )
  expect(destinations).toHaveLength(4)
  for (const destination of destinations) {
    const href = new URL(destination)
    await page.locator(`.project-note a[href="${href.pathname}${href.search}${href.hash}"]`).click()
    await expect(page).toHaveURL(destination)
    await expect(page.locator(new URL(page.url()).hash)).toBeInViewport()
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await page.getByRole('navigation', { name: 'Navigation principale' })
      .getByRole('link', { name: 'Dany Naser Addin — Accueil' }).click()
    await expect(page.locator('h1')).toContainText('Développeur indépendant')
  }
  await page.goto('/?lang=fr#experience')
  await expect(page).toHaveURL(/\/fr\/about\/#experience$/)
  await page.goto('/freelance/?lang=fr#demo')
  await expect(page).toHaveURL(/#tools$/)
})


test('French share links serve French content and metadata without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  for (const path of ['/fr/', '/fr/about/']) {
    await page.goto(path)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page).toHaveTitle(/Développeur indépendant|À propos/)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_CA')
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-fr.png$/)
    await expect(page.locator('h1')).toContainText(path.includes('about') ? 'Dany' : 'Développeur')
  }
  await page.close()
})

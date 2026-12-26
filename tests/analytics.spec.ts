import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const origin = 'https://www.dany-naser.com'

function events(page: Page) {
  return page.evaluate(() => (window.dataLayer || [])
    .map(item => Array.from(item as ArrayLike<unknown>)).filter(item => item[0] === 'event'))
}

function center(page: Page, selector: string) {
  return page.locator(selector).evaluate(node => {
    // The observer uses the viewport midpoint, not the scroll area below the fixed header.
    const rect = node.getBoundingClientRect()
    window.scrollBy({ top: rect.top + (rect.height - window.innerHeight) / 2, behavior: 'instant' })
  })
}

test.beforeEach(async ({ page, baseURL }) => {
  test.skip(!!process.env.SITE_URL || !process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID,
    'Runs against a local export built with a measurement ID and mocked receivers.')
  await page.route(origin + '/**', async route => {
    const { pathname, search } = new URL(route.request().url())
    await route.fulfill({ response: await page.request.get(baseURL + pathname + search) })
  })
  await page.route('https://www.googletagmanager.com/**', route =>
    route.fulfill({ contentType: 'application/javascript', body: '' }))
})

for (const lang of ['fr', 'en'] as const) {
  test(`centered consent dialog keeps choices explicit and keyboard accessible (${lang})`, async ({ page }) => {
    const viewport = lang === 'fr' ? { width: 320, height: 640 } : { width: 1440, height: 900 }
    await page.setViewportSize(viewport)
    await page.goto(origin + (lang === 'fr' ? '/fr/' : '/?lang=en'))
    const panel = page.getByRole('dialog', { name: lang === 'fr' ? 'Mesure d’audience' : 'Website analytics' })
    const preferences = page.getByRole('button', { name: lang === 'fr' ? 'Préférences de confidentialité' : 'Privacy preferences' })
    const accept = panel.getByRole('button', { name: lang === 'fr' ? 'Accepter' : 'Accept', exact: true })
    const decline = panel.getByRole('button', { name: lang === 'fr' ? 'Refuser' : 'Decline', exact: true })
    const close = panel.getByRole('button', { name: lang === 'fr' ? 'Fermer' : 'Close', exact: true })
    await expect(panel).toBeVisible()
    const box = (await panel.boundingBox())!
    expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(1)
    expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(1)
    expect(box.height).toBeLessThan(viewport.height)
    expect((await accept.boundingBox())!.width).toBeCloseTo((await decline.boundingBox())!.width, 0)
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0)
    await expect(panel.getByRole('heading')).toBeFocused()
    await expect(new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze().then(result => result.violations)).resolves.toEqual([])
    await decline.focus()
    for (let i = 0; i < 7; i++) {
      await page.keyboard.press('Tab')
      expect(await panel.evaluate(element => element.contains(document.activeElement))).toBe(true)
    }
    await close.focus()
    await page.keyboard.press('Shift+Tab')
    await expect(accept).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(panel).not.toBeVisible()
    expect(await page.evaluate(() => localStorage.getItem('portfolio-analytics-consent'))).toBeNull()
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0)
    await preferences.click()
    await close.click()
    await expect(preferences).toBeFocused()
    await preferences.click()
    await accept.click()
    expect(await page.evaluate(() => localStorage.getItem('portfolio-analytics-consent'))).toBe('granted')
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(1)
    await preferences.click()
    await close.click()
    expect(await page.evaluate(() => localStorage.getItem('portfolio-analytics-consent'))).toBe('granted')
    await page.reload()
    await expect(panel).not.toBeVisible()
    await preferences.click()
    await decline.click()
    await page.reload()
    await expect(panel).not.toBeVisible()
    await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0)
  })
}

test('tracks sections after continuous visible dwell, once per page', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 540 })
  await page.goto(origin + '/fr/')
  expect(await events(page)).toEqual([])
  await page.getByRole('button', { name: 'Accepter' }).click()
  await page.getByText('J’ai un projet en tête', { exact: true }).click()
  await center(page, '#engineering')
  await page.waitForTimeout(1_100)
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForTimeout(1_100)
  const section = ['event', 'section_view', {
    page_group: 'services', site_language: 'fr', section_id: 'engineering',
  }]
  expect(await events(page)).not.toContainEqual(section)

  await page.evaluate(() => Reflect.deleteProperty(document, 'visibilityState'))
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await page.waitForTimeout(1_100)
  expect(await events(page)).not.toContainEqual(section)
  await expect.poll(() => events(page)).toContainEqual(section)

  await page.locator('#services').getByText('Je veux gagner du temps', { exact: true }).click()
  await center(page, '#tools')
  await expect.poll(() => events(page)).toContainEqual(['event', 'section_view', {
    page_group: 'services', site_language: 'fr', section_id: 'tools',
  }])
  await page.getByText('J’ai un projet en tête', { exact: true }).click()
  await center(page, '#engineering')
  await page.waitForTimeout(2_100)
  expect((await events(page)).filter(event => (event[2] as { section_id?: string })?.section_id === 'engineering'))
    .toEqual([section])
})

test('distinguishes CV actions, placement, PDF language and earlier profile sections', async ({ page }) => {
  await page.goto(origin + '/about/?lang=en')
  await page.getByRole('button', { name: 'Accept', exact: true }).click()
  await center(page, '#expertise')
  const context = { page_group: 'profile', site_language: 'en' }
  await expect.poll(() => events(page)).toContainEqual([
    'event', 'section_view', { ...context, section_id: 'expertise' },
  ])
  await page.getByRole('button', { name: 'CV', exact: true }).click()
  const dialog = page.getByRole('dialog')
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    dialog.locator('a[target=_blank]').first().click(),
  ])
  await popup.close()
  await dialog.locator('a[download]').first().click()
  for (const action of ['cv_view', 'cv_download']) {
    expect(await events(page)).toContainEqual([
      'event', action, { ...context, section_id: 'header', cv_language: 'fr' },
    ])
    expect(await events(page)).toContainEqual([
      'event', 'profile_section_before_' + action, { ...context, section_id: 'expertise', cv_language: 'fr' },
    ])
  }
})

test('counts positive acknowledgements only and never includes form contents', async ({ page }) => {
  let accepted = false
  await page.route('**/*', route =>
    route.request().method() === 'POST' ? route.abort() : route.fallback())
  await page.route('https://formsubmit.co/**', route =>
    route.fulfill({ json: { success: accepted } }))
  await page.route(origin + '/api/quote', route => route.fulfill({ json: { ok: accepted } }))

  const downloadCV = async () => {
    await page.getByRole('button', { name: 'CV', exact: true }).click()
    await page.getByRole('dialog').locator('a[download]').first().click()
    await page.keyboard.press('Escape')
  }
  await page.goto(origin + '/fr/about/')
  await page.getByRole('button', { name: 'Refuser' }).click()
  await page.reload()
  const preferences = page.getByRole('button', { name: 'Préférences de confidentialité' })
  await expect(preferences).toBeVisible()
  expect(await page.locator('script[src*="googletagmanager.com"]').count()).toBe(0)
  await downloadCV()
  expect(await events(page)).toEqual([])

  await preferences.click()
  await page.getByRole('button', { name: 'Accepter' }).click()
  await downloadCV()
  expect(await events(page)).toContainEqual([
    'event', 'cv_download', { page_group: 'profile', site_language: 'fr', section_id: 'header', cv_language: 'fr' },
  ])
  await page.goto(origin + '/fr/')
  const context = { page_group: 'services', site_language: 'fr' }
  await page.getByRole('link', { name: 'M’écrire', exact: true }).click()
  const form = page.locator('form.quote-form')
  await form.locator('[name=name]').fill('Private test name')
  await form.getByRole('button', { name: 'Continuer' }).click()
  await form.getByRole('button', { name: 'Site ou logiciel' }).click()
  await form.locator('textarea').fill('Private test message')
  await form.getByRole('button', { name: 'Continuer' }).click()
  await form.locator('[name=email]').fill('visitor@example.test')
  await form.getByRole('button', { name: 'Voir l’aperçu' }).click()
  const send = form.getByRole('button', { name: 'Envoyer', exact: true })
  await send.click()
  await expect(form.getByRole('alert')).toBeVisible()
  expect((await events(page)).filter(event => event[1] === 'generate_lead')).toEqual([])

  accepted = true
  await send.click()
  await expect(page.getByRole('heading', { name: 'Demande reçue' })).toBeVisible()
  expect((await events(page)).filter(event => event[1] === 'generate_lead')).toEqual([
    ['event', 'generate_lead', { ...context, section_id: 'quote', method: 'quote_form' }],
  ])
  const payloads = JSON.stringify(await events(page))
  expect(payloads).not.toContain('visitor@example.test')
  expect(payloads).not.toContain('Private test message')
  expect(payloads).not.toContain('Private test name')
  expect(payloads).not.toContain('Site ou logiciel')
  await page.getByRole('link', { name: 'Fermer', exact: true }).click()

  await preferences.click()
  await page.getByRole('button', { name: 'Refuser' }).click()
  await page.goto(origin + '/fr/about/')
  const eventCount = (await events(page)).length
  await downloadCV()
  expect(await events(page)).toHaveLength(eventCount)
})

import { expect, test } from '@playwright/test'

test('analytics honours consent and records only downloads and accepted quotes', async ({ page, baseURL }) => {
  test.skip(!!process.env.SITE_URL || !process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID,
    'Runs against a local export built with a measurement ID and mocked receivers.')
  const origin = 'https://www.dany-naser.com'
  await page.route(origin + '/**', async route => {
    const { pathname, search } = new URL(route.request().url())
    await route.fulfill({ response: await page.request.get(baseURL + pathname + search) })
  })
  let tags = 0
  await page.route('https://www.googletagmanager.com/**', async route => {
    tags++
    await route.fulfill({ contentType: 'application/javascript', body: '' })
  })
  let accepted = false
  await page.route('**/ajax/contact@dany-naser.com', route =>
    route.fulfill({ json: { success: accepted } }))
  await page.route(origin + '/api/quote', route => route.fulfill({ json: { ok: accepted } }))
  const events = () => page.evaluate(() => (window.dataLayer || [])
    .map(item => Array.from(item as ArrayLike<unknown>)).filter(item => item[0] === 'event'))

  await page.goto(origin + '/fr/')
  await page.getByRole('button', { name: 'Refuser' }).click()
  await page.reload()
  const preferences = page.getByRole('button', { name: 'Préférences de confidentialité' })
  await expect(preferences).toBeVisible()
  expect(tags).toBe(0)
  await preferences.click()
  await page.getByRole('button', { name: 'Accepter' }).click()
  await expect.poll(() => tags).toBe(1)
  await page.locator('footer a[download]').first().click()
  const form = page.locator('form.quote-form')
  await form.locator('[name=email]').fill('visitor@example.test')
  await form.locator('textarea').fill('Private test message')
  await form.getByRole('button').click()
  await expect(form.getByRole('alert')).toBeVisible()
  expect(await events()).toEqual([['event', 'cv_download', { cv_language: 'fr' }]])
  accepted = true
  await form.getByRole('button').click()
  await expect(page.getByRole('heading', { name: 'Demande reçue' })).toBeVisible()
  expect(await events()).toEqual([
    ['event', 'cv_download', { cv_language: 'fr' }],
    ['event', 'generate_lead', { method: 'quote_form' }],
  ])
  await preferences.click()
  await page.getByRole('button', { name: 'Refuser' }).click()
  await page.locator('footer a[download]').first().click()
  expect(await events()).toHaveLength(2)
})

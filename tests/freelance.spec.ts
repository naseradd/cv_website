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
      await expect(page.locator('h1')).toHaveText('Dany Naser Addin')
      const header = page.getByRole('navigation', { name: 'Navigation principale' })
      const hero = page.locator('#hero')
      const profile = hero.getByRole('link', { name: /Profil Parcours et CV/ })
      const contact = hero.getByRole('link', { name: 'M’écrire' })
      const learnMore = hero.getByRole('link', { name: 'Voir mes services' })
      await expect(learnMore).toBeInViewport({ ratio: 1 })
      await expect(profile).toBeInViewport({ ratio: 1 })
      await expect(contact).toBeInViewport({ ratio: 1 })
      await expect(hero.locator('a[href^="mailto:"]')).toBeInViewport({ ratio: 1 })
      const form = page.locator('form.quote-form')
      const name = form.locator('#quote-name')
      const email = 'review@example.test'
      const message = 'Les responsables approuvent les achats <b>par courriel</b> & en ligne.'
      const action = await form.evaluate((element: HTMLFormElement) => element.action)
      const external = action.startsWith('https://formsubmit.co/')
      const endpoint = external
        ? action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/')
        : action
      const posts: URLSearchParams[] = []
      // Catch even an accidental native submission, including on an arbitrary SITE_URL.
      await page.route('**/*', async route => {
        const request = route.request()
        if (request.method() !== 'POST') return route.continue()
        if (request.url() !== endpoint) return route.abort()
        posts.push(new URLSearchParams(request.postData() || ''))
        if (posts.length === 1) {
          return route.fulfill(external
            ? { status: 200, json: { success: 'false', message: 'Activation required' } }
            : { status: 503, json: { ok: false } })
        }
        return route.fulfill({ status: 200, json: external ? { success: 'true' } : { ok: true } })
      })
      const close = page.getByRole('link', { name: 'Fermer' })
      await contact.click()
      await expect(name).toBeVisible()
      await expect(page.locator('#quote-email')).toBeHidden()
      await close.click()
      await expect(name).toBeHidden()
      await expect(contact).toBeFocused()
      await expect(page.getByRole('button', { name: 'CV', exact: true })).toHaveCount(0)
      await expect(page.locator('a[href^="/cv/"]')).toHaveCount(0)
      const schools = hero.getByRole('region', { name: 'Formation et recherche' })
      await expect(schools.getByRole('link', { name: 'Polytechnique Montréal / Grenoble' })).toHaveAttribute('href', '/fr/about/#about')
      await expect(schools.getByRole('link', { name: 'Article de recherche' })).toHaveAttribute('href', 'https://arxiv.org/abs/2103.14160')
      await learnMore.click()
      await expect(page.locator('#services')).toBeFocused()
      await expect(name).toBeHidden()
      await profile.click()
      await expect(page).toHaveURL(/\/fr\/about\/$/)
      await header.getByRole('link', { name: 'Services', exact: true }).click()
      await expect(page).toHaveURL(/\/fr\/#services$/)
      await expect(page.locator('#services h2')).toBeInViewport()
      await header.getByRole('link', { name: 'Dany Naser Addin — Accueil' }).click()
      await header.getByRole('link', { name: 'Services', exact: true }).click()
      await expect(page.locator('#services')).toBeFocused()
      await page.getByText('Mon équipe a besoin de renfort', { exact: true }).click()
      await page.locator('#support a').click()
      await expect(form.locator('input[name=topic]')).toHaveValue('Renfort technique')
      await expect(form.locator('#quote-need')).toBeVisible()
      await close.click()
      await expect(page.locator('#support a')).toBeFocused()
      await page.getByText('J’ai un projet en tête', { exact: true }).click()
      await page.locator('#engineering a').click()
      const draft = form.locator('#quote-need')
      await expect(draft).toBeFocused()
      await expect(draft).toHaveAccessibleDescription(/échéance/)
      await expect(page.getByText('Étape 1 sur 4')).toBeVisible()
      await draft.fill('Un outil pour les devis')
      await draft.press('Control+Enter')
      await expect(name).toBeFocused()
      await name.press('Enter')
      await expect(form.getByRole('alert')).toHaveText('Indiquez votre nom.')
      await page.getByRole('button', { name: 'Retour' }).click()
      await expect(draft).toHaveValue('Un outil pour les devis')
      await page.goto('/fr/?lang=fr')
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true)
      await page.screenshot({
        path: 'test-results/freelance-' + width + '.png',
        fullPage: true,
      })
      const offers = page.getByRole('region', { name: 'Services freelance' })
      await offers.getByText('Je veux utiliser l’IA', { exact: true }).click()
      await offers.locator('#ai a').click()
      await expect(page).toHaveURL(/#quote$/)
      await expect(draft).toBeFocused()
      await expect(form.locator('input[name=topic]')).toHaveValue('Tester ou intégrer l’IA')
      await expect(draft).toHaveAttribute('placeholder', /assistant/)
      await draft.fill('Je veux organiser les retours.')
      await close.click()
      await expect(offers.locator('#ai a')).toBeFocused()
      await offers.getByText('Je veux gagner du temps', { exact: true }).click()
      await offers.locator('#tools a').click()
      await expect(draft).toHaveValue('Je veux organiser les retours.')
      await expect(draft).toHaveAttribute('placeholder', /vendredi/)
      await expect(form.locator('input[name=topic]')).toHaveValue('Automatisation')
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(audit.violations.map((v) => [v.id, v.nodes.map(n => n.target)])).toEqual([])
      await expect(page.locator('#quote')).toBeInViewport()
      await draft.fill('   ')
      await draft.press('Control+Enter')
      await expect(form.getByRole('alert')).toContainText('Écrivez quelques mots')
      await draft.fill('Première ligne')
      await draft.press('Enter')
      await expect(draft).toBeFocused()
      await expect(draft).toHaveValue('Première ligne\n')
      await draft.fill(message)
      await draft.press('Control+Enter')
      await name.fill('Camille Test')
      await name.press('Enter')
      const address = form.locator('input[name=email]')
      await form.getByRole('button', { name: 'Voir l’aperçu' }).click()
      expect(await address.evaluate((el: HTMLInputElement) => el.validity.valueMissing)).toBe(true)
      await address.fill('invalid')
      await address.press('Enter')
      await expect(address).toHaveAttribute('aria-invalid', 'true')
      await address.fill(email)
      await address.press('Enter')
      await expect(form.getByRole('heading', { name: 'Aperçu du message' })).toBeFocused()
      await expect(form.locator('dl')).toContainText(message)
      await expect(form.locator('.quote-answer b')).toHaveCount(0)
      await expect(form.locator('dl')).toContainText('Automatisation')
      await expect(page.getByText('Étape 4 sur 4')).toBeVisible()
      await form.getByRole('button', { name: 'Modifier : Sujet' }).click()
      await form.getByRole('button', { name: 'Autre sujet' }).click()
      await form.getByRole('button', { name: 'Modifier : Message' }).click()
      await draft.fill('Modification annulée')
      await draft.press('Escape')
      await expect(form.locator('dl')).toContainText(message)
      await page.getByRole('button', { name: 'English', exact: true }).click()
      await expect(form.getByRole('heading', { name: 'Message preview' })).toBeVisible()
      await expect(form.locator('dl')).toContainText('Something else')
      await expect(form.locator('dl')).toContainText(message)
      await page.getByRole('button', { name: 'Français', exact: true }).click()
      await expect(form.getByRole('heading', { name: 'Aperçu du message' })).toBeVisible()
      await form.getByRole('button', { name: 'Modifier : Sujet' }).click()
      await form.getByRole('button', { name: 'Automatisation' }).click()
      await expect(form.locator('dl')).toContainText('Automatisation')
      const previewAudit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(previewAudit.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
      expect(posts).toHaveLength(0)
      const send = form.getByRole('button', { name: 'Envoyer', exact: true })
      await send.click()
      await expect(form.getByRole('alert')).toBeVisible()
      await expect(draft).toHaveValue(message)
      await expect(form.locator('dl')).toContainText(message)
      await send.click()
      const confirmation = page.locator('#quote').getByRole('status')
      await expect(confirmation).toContainText('Demande reçue')
      await expect(confirmation).toContainText('vous proposer une première étape')
      await expect(confirmation).toBeFocused()
      expect(posts).toHaveLength(2)
      expect(posts[1].get('request_id')).toBe(posts[0].get('request_id'))
      expect(Object.fromEntries(posts[1])).toMatchObject({
        name: 'Camille Test', topic: 'Automatisation', message, email, language: 'fr',
      })
    },
  )
}

test('a service selected before hydration still preselects its topic', async ({ page }) => {
  const { promise: hydration, resolve: release } = Promise.withResolvers<void>()
  await page.route('**/_next/static/**/*.js*', async route => {
    await hydration
    await route.continue()
  })
  try {
    await page.goto('/fr/', { waitUntil: 'commit' })
    await page.getByText('J’ai un projet en tête', { exact: true }).click()
    await page.locator('#engineering a').click()
    await expect(page).toHaveURL(/#quote-engineering$/)
  } finally {
    release()
  }
  await expect(page.locator('#quote-need')).toBeFocused()
  await expect(page.locator('input[name=topic]')).toHaveValue('Site ou logiciel')
  await page.goBack()
  await expect(page.locator('#engineering a')).toBeFocused()
})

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

test('the local receiver rejects malformed contact data before writing a receipt', async ({ request }) => {
  test.skip(!!process.env.SITE_URL, 'Only exercise the isolated local inbox')
  const valid = {
    name: 'Camille', topic: 'Automation', language: 'en',
    email: 'review@example.test', message: 'First line\nSecond line',
  }
  const invalidFields: Record<string, string>[] = [
    { name: 'Camille\nTest' }, { email: 'test@example.test\r\n' }, { email: 'a,b@example.test' },
    { topic: 'Unknown' }, { message: '\u0000' }, { message: 'a'.repeat(3001) },
    { language: 'unsupported' }, { _gotcha: 'filled' },
  ]
  for (const changes of invalidFields) {
    const response = await request.post('/api/quote', { form: { ...valid, ...changes } })
    expect(response.status()).toBe(422)
  }
  const fields = new URLSearchParams(valid)
  fields.append('name', 'Ambiguous')
  const duplicate = await request.post('/api/quote', {
    data: fields.toString(), headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  expect(duplicate.status()).toBe(400)
  const unexpected = await request.post('/api/quote', { form: { ...valid, extra: 'unused' } })
  expect(unexpected.status()).toBe(400)
  const foreign = await request.post('/api/quote', { form: valid, headers: { Origin: 'https://other.invalid' } })
  expect(foreign.status()).toBe(403)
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
  await page.locator('#hero a[href="#quote"]').click()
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
  await form.locator('[name=name]').fill('Camille Test')
  await form.locator('[name=topic]').selectOption({ label: 'Automation' })
  await form.locator('[name=email]').fill(email)
  await form.locator('textarea').fill(message)
  await form.getByRole('button', { name: 'Send', exact: true }).focus()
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
      (mail) => mail.includes(message) && mail.includes('Reply-To: ' + email)
        && mail.includes('Camille Test') && mail.includes('Automation'),
    ),
  ).toBe(true)
  await page.close()
})


test('legacy links to the portfolio, Excel and automation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/fr/#excel')
  await expect(page.locator('#tools')).toBeInViewport()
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
    await expect(page).toHaveTitle(path === '/fr/' ? /Ingénieur informatique/ : /Expérience et CV/)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_CA')
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-fr.png$/)
    await expect(page.locator('h1')).toContainText('Dany')
    if (path === '/fr/') await expect(page.locator('#hero a[href="/fr/about/"]')).toBeVisible()
  }
  await page.close()
})

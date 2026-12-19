import { test, expect } from '@playwright/test'
const agenda = '**/api/disponibilidade?*'
test('mostra a primeira vaga compatível em Brasília sem carregar o GSAP', async ({ page }) => {
  const scripts: string[] = []
  page.on('request', (req) => {
    if (req.resourceType() === 'script') scripts.push(req.url())
  })
  await page.clock.setFixedTime(new Date('2027-01-14T15:00:00Z'))
  await page.route(agenda, (r) =>
    r.fulfill({
      json: [
        { inicio: Date.parse('2027-01-14T17:00:00Z'), fim: Date.parse('2027-01-14T17:10:00Z') },
        { inicio: Date.parse('2027-01-14T18:30:00Z'), fim: Date.parse('2027-01-14T18:55:00Z') },
      ],
    }),
  )
  await page.goto('/links')
  await expect(page.locator('[data-proximo]')).toContainText(
    'quinta-feira, 14/01 às 15h30 · Uma pergunta',
  )
  expect(scripts.some((s) => /gsap|lenis|motion\/iniciar/.test(s))).toBe(false)
  for (const height of [800, 640]) {
    await page.setViewportSize({ width: 360, height })
    await expect
      .poll(() =>
        page.evaluate(() => [
          document.documentElement.scrollWidth,
          document.documentElement.scrollHeight,
        ]),
      )
      .toEqual([360, height])
  }
})
test('mantém os links da bio quando a agenda falha e respeita movimento reduzido', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route(agenda, (r) => r.fulfill({ status: 503 }))
  await page.goto('/links')
  await expect(page.locator('[data-proximo]')).toBeHidden()
  const itens = page.locator('nav a')
  await expect(itens).toHaveCount(4)
  expect(
    await page.locator('.carta-bio').evaluate((el) => getComputedStyle(el).animationName),
  ).toBe('none')
  const wa = new URL((await itens.nth(1).getAttribute('href'))!)
  expect(wa.origin + wa.pathname).toBe('https://wa.me/5561981574604')
  expect(wa.searchParams.get('text')).toBe('Olá, Rayssa! Vim pelo seu Instagram.')
  await expect(page.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
    'href',
    'https://www.instagram.com/rayssavitoriaterapias/',
  )
  for (const [i, id] of [
    [0, 'agenda'],
    [2, 'tiragens'],
    [3, 'sobre'],
  ] as const) {
    await itens.nth(i).tap()
    await expect(page).toHaveURL(new RegExp('/#' + id + '$'))
    await expect(page.locator('#' + id)).toBeVisible()
    await page.goBack()
  }
  await page.getByRole('link', { name: 'Site completo' }).tap()
  await expect(page).toHaveURL('http://127.0.0.1:4336/')
  await page.locator('footer a[href="/links"]').tap()
  await expect(page.locator('header a')).toHaveText('Sol de Vitória')
})

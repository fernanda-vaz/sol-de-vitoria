import { test, expect } from '@playwright/test'
const endpoint = '**/api/disponibilidade?*'
test.beforeEach(async ({ page, context }) => {
  await page.clock.setFixedTime(new Date('2027-01-12T12:00:00Z'))
  await context.route(endpoint, (route) =>
    route.fulfill({
      json: ['12', '14'].map((dia) => ({
        inicio: Date.parse('2027-01-' + dia + 'T17:00:00Z'),
        fim: Date.parse('2027-01-' + dia + 'T20:00:00Z'),
      })),
    }),
  )
  await context.route('https://wa.me/**', (route) =>
    route.fulfill({ body: 'OK', contentType: 'text/plain' }),
  )
})
test('escolhe dia, hora e tiragem e revalida antes de abrir a mensagem', async ({
  page,
  context,
}) => {
  const urls: string[] = []
  page.on('request', (req) => {
    if (req.url().includes('/api/disponibilidade?')) urls.push(req.url())
  })
  await page.goto('/')
  await expect(page.locator('main h1')).toBeVisible()
  expect(urls).toHaveLength(0)
  await page.locator('#tiragens article').nth(1).locator('a[href="#agenda"]').click()
  await expect(page.locator('#modalidade')).toHaveValue('encruzilhada')
  const enviar = page.getByRole('button', { name: 'Enviar no WhatsApp' })
  await expect(enviar).toBeDisabled()
  await expect(page.locator('[name=dia]')).toHaveCount(14)
  await page.locator('label:has([value="2027-01-14"])').click()
  await page.locator('#agenda label').filter({ hasText: '15:30' }).click()
  await expect(enviar).toBeEnabled()
  const destino = context.waitForEvent('request', {
    predicate: (req) => req.url().startsWith('https://wa.me/'),
    timeout: 5000,
  })
  await enviar.click()
  const url = new URL((await destino).url())
  expect(urls.some((u) => u.includes('revalidar=1'))).toBeTruthy()
  expect(url.pathname).toBe('/5561981574604')
  expect(url.searchParams.get('text')).toBe(
    'Olá, Rayssa! Vi seu site e gostaria de agendar:\nTiragem: Encruzilhada (30 min)\nDia: quinta-feira, 14/01\nHorário: 15h30\nMeu nome é ',
  )
})
test('não abre o WhatsApp se o horário sumiu', async ({ page }) => {
  let abriu = false
  page.context().on('request', (req) => {
    if (req.url().startsWith('https://wa.me/')) abriu = true
  })
  await page.goto('/#agenda')
  await page.locator('#agenda label').filter({ hasText: '15:30' }).click()
  await page.route(endpoint, (r) => r.fulfill({ json: [] }))
  await page.getByRole('button', { name: 'Enviar no WhatsApp' }).click()
  await expect(page.locator('#agenda [role=status]')).toContainText('não está mais disponível')
  expect(abriu).toBe(false)
})
test('oferece contato na falha e permite nova consulta', async ({ page }) => {
  await page.route(endpoint, (r) => r.fulfill({ status: 503 }), { times: 1 })
  await page.goto('/#agenda')
  await expect(page.locator('#agenda [role=status]')).toContainText('Não foi possível')
  await expect(page.getByRole('link', { name: 'Perguntar horários no WhatsApp' })).toHaveAttribute(
    'href',
    /^https:\/\/wa.me\/5561981574604/,
  )
  await page.getByRole('button', { name: 'Tentar novamente' }).click()
  await expect(page.locator('[name=dia]')).toHaveCount(14)
})

test('ao trocar a duração, remove a seleção e recalcula o último horário', async ({ page }) => {
  await page.goto('/#agenda')
  await page.locator('#agenda label').filter({ hasText: '16:30' }).click()
  await page.locator('#modalidade').selectOption('mesa-real')
  await expect(page.locator('[name=hora]:checked')).toHaveCount(0)
  await expect(page.locator('[data-horas] label').last()).toHaveText('15:30')
  await expect(page.getByRole('button', { name: 'Enviar no WhatsApp' })).toBeDisabled()
})
test('mostra o expediente da API simulada do Astro', async ({ page, context }) => {
  await context.unroute(endpoint)
  await page.clock.setFixedTime(new Date())
  await page.goto('/#agenda')
  await expect(page.locator('[data-mock]')).toBeVisible()
  await expect(page.locator('[name=dia]')).toHaveCount(14)
  await expect(page.locator('[name=hora]').first()).toBeEnabled()
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
})

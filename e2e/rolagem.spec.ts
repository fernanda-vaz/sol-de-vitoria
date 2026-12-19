import { test, expect } from '@playwright/test'

test('as setas percorrem as quatro tiragens sem mover a página', async ({ page }) => {
  await page.goto('/#tiragens')
  const trilho = page.locator('[data-trilho]')
  const proxima = page.getByRole('button', { name: 'Próxima tiragem' })
  const anterior = page.getByRole('button', { name: 'Tiragem anterior' })
  await expect(anterior).toBeDisabled()
  await page.evaluate(() => document.fonts.ready)
  const inicio = await page.evaluate(() => scrollY)
  for (const indice of [1, 2, 3, 2, 1, 0]) {
    const atual = await trilho.evaluate((el) => el.scrollLeft)
    const alvo = await trilho
      .locator('article')
      .nth(indice)
      .evaluate((el) => {
        const pai = el.parentElement!
        return Math.min(
          pai.scrollWidth - pai.clientWidth,
          el.getBoundingClientRect().left - pai.getBoundingClientRect().left + pai.scrollLeft,
        )
      })
    await (alvo > atual ? proxima : anterior).tap()
    await expect
      .poll(() => trilho.evaluate((el) => Math.round(el.scrollLeft)))
      .toBe(Math.round(alvo))
    expect(Math.abs((await page.evaluate(() => scrollY)) - inicio)).toBeLessThan(2)
    if (indice === 3) await expect(proxima).toBeDisabled()
  }
  await expect(anterior).toBeDisabled()
})

test.describe('Rolagem com mouse', () => {
  test.use({
    hasTouch: false,
    isMobile: false,
    deviceScaleFactor: 1,
    viewport: { width: 1280, height: 800 },
  })
  test('atravessa as tiragens sem inverter o sentido do gesto', async ({ page }) => {
    await page.goto('/#tiragens')
    await expect(page.locator('html')).toHaveClass(/lenis/)
    const trilho = page.locator('[data-trilho]')
    await trilho.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 490))
    await expect
      .poll(() => trilho.evaluate((el) => Math.round(el.getBoundingClientRect().top)))
      .toBe(490)
    await page.mouse.move(200, 400)
    const inicio = await page.evaluate(() => scrollY)
    await page.evaluate(() => {
      let ultimo = scrollY
      window.addEventListener('scroll', () => {
        if (scrollY < ultimo - 2) document.body.dataset.recuo = 'sim'
        ultimo = scrollY
      })
    })
    for (let i = 0; i < 7; i++) {
      await page.mouse.wheel(0, 100)
      // Mantém a sequência de impulsos enquanto o cursor cruza o limite do carrossel.
      await page.waitForTimeout(55)
    }
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(inicio + 550)
    expect(await page.locator('body').getAttribute('data-recuo')).toBeNull()
  })
})

import { test, expect } from '@playwright/test'
for (const modo of ['normal', 'reduzido', 'sem biblioteca']) {
  test('cartas e tiragens com movimento ' + modo, async ({ page }) => {
    const erros: string[] = []
    page.on('pageerror', (erro) => erros.push(erro.message))
    if (modo === 'reduzido') await page.emulateMedia({ reducedMotion: 'reduce' })
    if (modo === 'sem biblioteca')
      await page.route('**/motion/iniciar.ts*', (route) => route.abort())
    await page.goto('/')
    const central = page.locator('[data-angulo="0"]')
    if (modo === 'normal') {
      await expect(page.locator('main h1')).toHaveAttribute('aria-label', 'Rayssa Vitória')
      await expect(page.locator('[data-abertura]')).toBeHidden()
    }
    await central.tap()
    await expect(page.locator('[data-momento]')).toContainText('·')
    await expect(central).toHaveAttribute('aria-pressed', 'true')
    await central.tap()
    await expect(central).toHaveAttribute('aria-pressed', 'false')
    if (modo === 'normal') {
      await page.evaluate(() =>
        scrollTo(0, document.querySelector('[data-leque]')!.getBoundingClientRect().top),
      )
      await expect
        .poll(() =>
          central
            .locator('[data-giro]')
            .evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue('--volta'))),
        )
        .toBeGreaterThan(50)
    }
    for (const total of [3, 5, 9, 36]) {
      const botao = page.locator(`[data-total="${total}"]`)
      await botao.tap()
      await expect(botao).toHaveAttribute('aria-expanded', 'true')
      await expect(botao.locator('.peca')).toHaveCount(total)
      await botao.tap()
      await expect(botao).toHaveAttribute('aria-expanded', 'false')
    }
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
    expect(erros).toEqual([])
  })
}

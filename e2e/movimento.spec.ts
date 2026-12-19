import { test, expect } from '@playwright/test'
for (const modo of ['normal', 'reduzido', 'sem biblioteca']) {
  test('cartas e tiragens com movimento ' + modo, async ({ page }) => {
    const erros: string[] = []
    page.on('pageerror', (erro) => erros.push(erro.message))
    if (modo === 'reduzido') await page.emulateMedia({ reducedMotion: 'reduce' })
    if (modo === 'sem biblioteca')
      await page.route('**/motion/iniciar.ts*', (route) => route.abort())
    await page.goto('/')
    const html = page.locator('html')
    const viajante = page.locator('[data-viajante]')
    const sol = page.locator('[data-leque] [data-carta="sol"]')
    // A abertura esconde o topo só enquanto a carta vira; depois tudo fica visível.
    await expect(html).not.toHaveClass(/abrindo/, { timeout: 5000 })
    await expect(page.locator('main h1')).toBeVisible()
    await expect(viajante.getByRole('img')).toHaveAttribute('alt', /O Sol/)
    if (modo === 'normal') {
      await expect(page.locator('main h1')).toHaveAttribute('aria-label', 'Rayssa Vitória')
      await expect(sol).toHaveAttribute('data-aguardando', '')
      // Ao rolar até o leque, a carta do hero pousa e a do leque assume o lugar.
      await sol.evaluate((el) => {
        const caixa = el.getBoundingClientRect()
        scrollTo(0, caixa.top + caixa.height / 2 + scrollY - innerHeight * 0.4)
      })
      await expect(sol).not.toHaveAttribute('data-aguardando')
      await expect(viajante).toBeHidden()
    } else {
      await expect(sol).not.toHaveAttribute('data-aguardando')
    }
    // A carta central fica à frente das outras, então o toque chega nela.
    await sol.tap()
    await expect(page.locator('[data-momento]')).toContainText('O Sol ·')
    await expect(sol).toHaveAttribute('aria-pressed', 'true')
    await sol.tap()
    await expect(sol).toHaveAttribute('aria-pressed', 'false')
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

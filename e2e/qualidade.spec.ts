import { test, expect } from '@playwright/test'
test('permite pular para o conteúdo e fechar o menu com Esc', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab'
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press(tab)
  await expect(page.locator('a[href="#conteudo"]')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  const menu = page.locator('header button[aria-haspopup]')
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('dialog button')).toBeFocused()
  await page.keyboard.press(tab)
  await expect(page.locator('dialog a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(page.locator('dialog')).toBeHidden()
})
test('preserva conteúdo, metadados e largura com texto ampliado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 360, height: 800 })
  for (const caminho of ['/', '/links', '/estilo']) {
    await page.goto(caminho)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /^https:\/\//)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og-image.png$/,
    )
    if (caminho === '/estilo')
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%'
    })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  }
})

/** Preenche cada [data-token] com o valor atual da variável CSS correspondente. */
export function mostrarTokens() {
  const estilos = getComputedStyle(document.documentElement)
  for (const el of document.querySelectorAll<HTMLElement>('[data-token]'))
    el.textContent = estilos.getPropertyValue('--' + el.dataset.token).trim()
}

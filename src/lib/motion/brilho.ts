export function brilho(signal: AbortSignal) {
  const botao = document.querySelector('[data-envio] button')!
  document.querySelector('[data-horas]')!.addEventListener(
    'change',
    () => {
      botao.classList.remove('brilho')
      requestAnimationFrame(() => requestAnimationFrame(() => botao.classList.add('brilho')))
    },
    { signal },
  )
}

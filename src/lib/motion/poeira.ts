export function poeira(signal: AbortSignal) {
  const tela = document.querySelector<HTMLCanvasElement>('[data-poeira]')!
  const ctx = tela.getContext('2d')
  if (!ctx || signal.aborted) return
  const cor = getComputedStyle(tela).getPropertyValue('--color-ouro')
  const pontos = Array.from({ length: 32 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() + 0.4,
  }))
  let quadro = 0,
    visivel = false
  function tamanho() {
    tela.width = innerWidth
    tela.height = innerHeight
  }
  tamanho()
  window.addEventListener('resize', tamanho, { signal })
  const desenhar = (tempo: number) => {
    ctx.clearRect(0, 0, tela.width, tela.height)
    ctx.fillStyle = cor
    for (const p of pontos) {
      ctx.globalAlpha = 0.28 + 0.2 * Math.sin(p.x * 100 + tempo / 2000)
      ctx.beginPath()
      ctx.arc(
        p.x * tela.width + Math.sin(tempo / 5000 + p.y * 10) * 12,
        ((p.y + 1 - (((tempo * p.r) / 100000) % 1)) % 1) * tela.height,
        p.r,
        0,
        Math.PI * 2,
      )
      ctx.fill()
    }
    quadro = requestAnimationFrame(desenhar)
  }
  const atualizar = () => {
    cancelAnimationFrame(quadro)
    tela.hidden = !visivel || document.hidden
    if (!tela.hidden) quadro = requestAnimationFrame(desenhar)
  }
  const observer = new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting
    atualizar()
  })
  observer.observe(document.querySelector('#inicio')!)
  document.addEventListener('visibilitychange', atualizar, { signal })
  signal.addEventListener('abort', () => {
    observer.disconnect()
    cancelAnimationFrame(quadro)
    tela.hidden = true
  })
}

/**
 * Carrega o GSAP depois do primeiro desenho e só sem movimento reduzido.
 * O conteúdo continua completo se o carregamento falhar.
 */
export function carregarMovimento() {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      import('./iniciar').then((m) => m.iniciar()).catch(() => {})
    }),
  )
}

/**
 * Carrega o GSAP depois do primeiro desenho e só sem movimento reduzido.
 * O conteúdo continua completo se o carregamento falhar.
 */
export function carregarMovimento() {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // Só depois da carga, para a chegada por âncora (/#agenda) continuar imediata.
      document.documentElement.classList.add('rolagem-suave')
      import('./iniciar').then((m) => m.iniciar()).catch(() => {})
    }),
  )
}

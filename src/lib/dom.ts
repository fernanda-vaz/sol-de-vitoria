/** Busca um elemento obrigatório e falha com uma mensagem clara se a marcação mudar. */
export function elemento<T extends Element = HTMLElement>(
  seletor: string,
  raiz: ParentNode = document,
) {
  const alvo = raiz.querySelector<T>(seletor)
  if (!alvo) throw new Error(`Elemento não encontrado: ${seletor}`)
  return alvo
}

/** Executa `acao` uma única vez quando `alvo` se aproxima da tela. */
export function quandoVisivel(alvo: Element, acao: () => void, rootMargin = '0px') {
  const observer = new IntersectionObserver(
    ([entrada]) => {
      if (!entrada.isIntersecting) return
      observer.disconnect()
      acao()
    },
    { rootMargin },
  )
  observer.observe(alvo)
  return () => observer.disconnect()
}

/** Executa `acao` quando a visitante volta para a aba ou restaura a página do histórico. */
export function aoVoltarParaPagina(acao: () => void, signal?: AbortSignal) {
  document.addEventListener(
    'visibilitychange',
    () => {
      if (!document.hidden) acao()
    },
    { signal },
  )
  window.addEventListener(
    'pageshow',
    (evento) => {
      if (evento.persisted) acao()
    },
    { signal },
  )
}

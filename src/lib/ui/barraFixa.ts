/** Mostra cada barra fixa depois que a seção `data-apos` sai da tela e antes de chegar ao destino. */
export function iniciarBarrasFixas() {
  for (const barra of document.querySelectorAll<HTMLElement>('aside[data-apos]')) {
    const inicio = document.getElementById(barra.dataset.apos!)
    const alvo = document.getElementById(barra.querySelector('a')!.hash.slice(1))
    if (!inicio || !alvo) continue
    const atualizar = () => {
      barra.hidden =
        inicio.getBoundingClientRect().bottom > 1 ||
        alvo.getBoundingClientRect().top < window.innerHeight
    }
    const observer = new IntersectionObserver(atualizar, { rootMargin: '-1px 0px 0px' })
    observer.observe(inicio)
    observer.observe(alvo)
    atualizar()
  }
}

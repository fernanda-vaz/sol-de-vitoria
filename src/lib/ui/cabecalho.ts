// Rolagem, em px, a partir da qual o cabeçalho ganha o fundo fosco.
const LIMIAR = 8

/** Marca cada cabeçalho fixo com `data-rolado` quando a página sai do topo. */
export function iniciarCabecalhos() {
  const cabecalhos = document.querySelectorAll<HTMLElement>('[data-cabecalho]')
  const atualizar = () => {
    for (const cabecalho of cabecalhos) cabecalho.toggleAttribute('data-rolado', scrollY > LIMIAR)
  }
  window.addEventListener('scroll', atualizar, { passive: true })
  atualizar()
}

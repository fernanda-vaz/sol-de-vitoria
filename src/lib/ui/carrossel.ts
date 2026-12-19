// Tolerância de 1 px para arredondamentos de rolagem em telas de alta densidade.
const TOLERANCIA = 1

/** Liga os botões [data-sentido="-1|1"] à rolagem horizontal do trilho, um cartão por vez. */
export function iniciarCarrossel(trilho: HTMLElement, botoes: NodeListOf<HTMLButtonElement>) {
  const passo = () => {
    const [primeiro, segundo] = trilho.children
    return segundo
      ? segundo.getBoundingClientRect().left - primeiro.getBoundingClientRect().left
      : trilho.clientWidth
  }
  const atualizar = () => {
    const fim = trilho.scrollWidth - trilho.clientWidth
    for (const botao of botoes) {
      botao.disabled =
        Number(botao.dataset.sentido) < 0
          ? trilho.scrollLeft <= TOLERANCIA
          : fim - trilho.scrollLeft <= TOLERANCIA
    }
  }
  for (const botao of botoes)
    botao.addEventListener('click', () =>
      trilho.scrollBy({ left: Number(botao.dataset.sentido) * passo() }),
    )
  trilho.addEventListener('scroll', atualizar)
  window.addEventListener('resize', atualizar)
  atualizar()
}

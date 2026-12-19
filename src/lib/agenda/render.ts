import { horaRelogio, rotuloDia } from '../formatar'

type DadosOpcao = {
  valor: string
  selecionado: boolean
  desabilitado?: boolean
  rotulo?: string
  campos: Record<string, string>
}

/** Clona o <template data-modelo> irmão do contêiner e preenche um chip. */
function criarOpcao(modelo: HTMLTemplateElement, dados: DadosOpcao) {
  const chip = modelo.content.firstElementChild!.cloneNode(true) as HTMLElement
  const input = chip.querySelector('input')!
  input.value = dados.valor
  input.checked = dados.selecionado
  input.disabled = !!dados.desabilitado
  if (dados.rotulo) input.setAttribute('aria-label', dados.rotulo)
  for (const [campo, texto] of Object.entries(dados.campos))
    chip.querySelector(`[data-campo="${campo}"]`)!.textContent = texto
  return chip
}

const modeloDe = (lista: HTMLElement) =>
  lista.parentElement!.querySelector<HTMLTemplateElement>('template[data-modelo]')!

export function renderizarDias(
  lista: HTMLElement,
  dias: string[],
  { selecionado, comVaga }: { selecionado: string; comVaga: (dia: string) => boolean },
) {
  const modelo = modeloDe(lista)
  const rolagem = lista.scrollLeft
  lista.replaceChildren(
    ...dias.map((dia) => {
      const { semana, data, completo } = rotuloDia(dia)
      return criarOpcao(modelo, {
        valor: dia,
        selecionado: dia === selecionado,
        desabilitado: !comVaga(dia),
        rotulo: completo,
        campos: { semana, data },
      })
    }),
  )
  // Restaura a posição antes de centralizar, para a rolagem não saltar.
  lista.scrollLeft = rolagem
  centralizarSelecionado(lista)
}

export function renderizarHoras(lista: HTMLElement, horarios: number[], escolhido?: number) {
  const modelo = modeloDe(lista)
  lista.replaceChildren(
    ...horarios.map((instante) =>
      criarOpcao(modelo, {
        valor: String(instante),
        selecionado: instante === escolhido,
        campos: { texto: horaRelogio(instante) },
      }),
    ),
  )
}

function centralizarSelecionado(lista: HTMLElement) {
  const atual = lista.querySelector('input:checked')?.parentElement
  if (!atual) return
  lista.scrollLeft +=
    atual.getBoundingClientRect().left -
    lista.getBoundingClientRect().left +
    (atual.clientWidth - lista.clientWidth) / 2
}

/** Executa uma nova renderização devolvendo o foco ao mesmo campo, se ele ainda existir. */
export function preservandoFoco(raiz: HTMLElement, renderizar: () => void) {
  const foco = raiz.querySelector<HTMLInputElement>('input:focus')
  renderizar()
  if (!foco) return
  raiz
    .querySelector<HTMLInputElement>(`input[name="${foco.name}"][value="${foco.value}"]`)
    ?.focus({ preventScroll: true })
}

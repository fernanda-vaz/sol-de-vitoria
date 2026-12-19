import { bio } from '../../content/links'
import { tiragens } from '../../content/tiragens'
import { aoVoltarParaPagina } from '../dom'
import { diaPorExtenso, horaCurta } from '../formatar'
import { buscarLivres } from './api'
import { gerarHorarios } from './calculo'

/** Texto do próximo horário livre para a tiragem mais curta, ou vazio se não houver. */
export async function proximoHorario() {
  try {
    if (!tiragens.length) return ''
    const { livres, modo } = await buscarLivres({ limiteSegundos: 10 })
    // Horários simulados ou de teste não aparecem na bio.
    if (modo) return ''
    const curta = tiragens.reduce((a, b) => (a.duracaoMinutos <= b.duracaoMinutos ? a : b))
    const [primeiro] = gerarHorarios(livres, curta.duracaoMinutos, Date.now())
    if (primeiro === undefined) return ''
    return bio.proximo(diaPorExtenso(primeiro), horaCurta(primeiro), curta.nome)
  } catch {
    return ''
  }
}

/** Preenche a linha da bio e a esconde quando não há horário ou a agenda falha. */
export function mostrarProximoHorario(linha: HTMLElement) {
  const atualizar = async () => {
    const texto = await proximoHorario()
    linha.textContent = texto
    linha.hidden = !texto
  }
  void atualizar()
  aoVoltarParaPagina(() => void atualizar())
}

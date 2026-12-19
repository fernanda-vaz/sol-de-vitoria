import { agenda } from '../../content/agenda'
import { home } from '../../content/home'
import { tiragens } from '../../content/tiragens'
import { aoVoltarParaPagina, elemento, quandoVisivel } from '../dom'
import { abrirEmNovaAba, agendamento } from '../whatsapp'
import { buscarLivres, type ModoAgenda } from './api'
import { diaLocal, gerarHorarios, proximosDias, type Intervalo } from './calculo'
import { preservandoFoco, renderizarDias, renderizarHoras } from './render'
import { ajustarSelecao, type Selecao } from './selecao'
import { seletoresAgenda as s, TIRAGEM_ESCOLHIDA, type DetalheTiragem } from './seletores'

const textos = home.agenda

function elementosDa(raiz: HTMLElement) {
  return {
    modalidade: elemento<HTMLSelectElement>(s.modalidade, raiz),
    dias: elemento(s.dias, raiz),
    horas: elemento(s.horas, raiz),
    aviso: elemento(s.aviso, raiz),
    escolhas: elemento(s.escolhas, raiz),
    alternativa: elemento(s.alternativa, raiz),
    tentar: elemento<HTMLButtonElement>(s.tentar, raiz),
    enviar: elemento<HTMLButtonElement>(s.enviar, raiz),
    modo: elemento(s.modo, raiz),
  }
}

export function iniciarAgenda(raiz: HTMLElement) {
  const el = elementosDa(raiz)
  let livres: Intervalo[] = []
  let selecao: Selecao = { dia: '' }
  let carregando = false
  let iniciou = false

  const tiragem = () => tiragens.find((t) => t.id === el.modalidade.value) ?? tiragens[0]

  function mostrarEscolhas(temVagas: boolean) {
    el.escolhas.hidden = !temVagas
    el.alternativa.hidden = temVagas
    el.tentar.hidden = false
  }

  function mostrarModo(modo: ModoAgenda | null) {
    el.modo.hidden = !modo
    el.modo.textContent = modo === 'teste-local' ? textos.testeLocal : textos.simulado
  }

  function mostrarFalha() {
    livres = []
    selecao = { ...selecao, escolhido: undefined }
    mostrarEscolhas(false)
    el.aviso.textContent = textos.erro
  }

  function desenhar() {
    const agora = Date.now()
    const vagas = gerarHorarios(livres, tiragem().duracaoMinutos, agora)
    const ajuste = ajustarSelecao(vagas, selecao, agora)
    selecao = ajuste.selecao
    mostrarEscolhas(vagas.length > 0)
    el.aviso.textContent = [ajuste.perdeu && textos.ocupado, !vagas.length && textos.vazio]
      .filter(Boolean)
      .join(' ')
    el.enviar.disabled = selecao.escolhido === undefined
    preservandoFoco(raiz, () => {
      renderizarDias(el.dias, proximosDias(diaLocal(agora), agenda.dias), {
        selecionado: selecao.dia,
        comVaga: (dia) => ajuste.porDia.has(dia),
      })
      renderizarHoras(el.horas, ajuste.porDia.get(selecao.dia) ?? [], selecao.escolhido)
    })
  }

  /** Busca a agenda. Com `abrir`, confere se o horário escolhido continua livre e abre o WhatsApp. */
  async function carregar(revalidar: boolean, abrir = false) {
    if (carregando) return
    carregando = true
    const anterior = { escolhido: selecao.escolhido, tiragem: el.modalidade.value }
    el.enviar.disabled = true
    el.tentar.disabled = true
    el.aviso.textContent = abrir ? textos.verificando : textos.carregando
    try {
      const resposta = await buscarLivres({ revalidar, cache: 'no-store' })
      livres = resposta.livres
      mostrarModo(resposta.modo)
      desenhar()
      const mantido =
        anterior.escolhido !== undefined &&
        selecao.escolhido === anterior.escolhido &&
        el.modalidade.value === anterior.tiragem
      if (abrir && mantido) abrirEmNovaAba(agendamento(tiragem(), anterior.escolhido!))
    } catch {
      mostrarFalha()
    } finally {
      carregando = false
      el.tentar.disabled = false
      el.enviar.disabled = selecao.escolhido === undefined
    }
  }

  function trocarTiragem() {
    selecao = { ...selecao, escolhido: undefined }
    if (livres.length) desenhar()
  }

  el.modalidade.addEventListener('change', trocarTiragem)
  document.addEventListener(TIRAGEM_ESCOLHIDA, (evento) => {
    el.modalidade.value = (evento as CustomEvent<DetalheTiragem>).detail.id
    trocarTiragem()
  })
  el.dias.addEventListener('change', (evento) => {
    selecao = { dia: (evento.target as HTMLInputElement).value }
    desenhar()
  })
  el.horas.addEventListener('change', (evento) => {
    selecao = { ...selecao, escolhido: Number((evento.target as HTMLInputElement).value) }
    el.enviar.disabled = carregando
    el.aviso.textContent = ''
  })
  el.enviar.addEventListener('click', () => carregar(true, true))
  el.tentar.addEventListener('click', () => carregar(true))
  aoVoltarParaPagina(() => {
    if (iniciou) void carregar(true)
  })
  quandoVisivel(
    raiz,
    () => {
      iniciou = true
      void carregar(false)
    },
    '400px',
  )
}

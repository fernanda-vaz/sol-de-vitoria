import { site } from '../../content/site'
import { home } from '../../content/home'
import { tiragens } from '../../content/tiragens'
import { agendamento } from '../whatsapp'
import { diaLocal, deslocarDia, gerarHorarios, type Intervalo } from './calculo'

const timeZone = site.agenda.fuso
const hora = new Intl.DateTimeFormat('pt-BR', {
  timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
function opcao(
  grupo: string,
  valor: string,
  descricao: string,
  ativo: boolean,
  desabilitado = false,
) {
  const label = document.createElement('label')
  label.className = 'opcao shrink-0 whitespace-pre-line text-center'
  const input = document.createElement('input')
  input.type = 'radio'
  input.name = grupo
  input.value = valor
  input.className = 'sr-only'
  input.checked = ativo
  input.disabled = desabilitado
  label.append(input, descricao)
  return label
}

export function iniciarAgenda(raiz: HTMLElement) {
  const pegar = (seletor: string) => raiz.querySelector<HTMLElement>(seletor)!
  const modalidade = raiz.querySelector('select')!
  const dias = pegar('[data-dias]'),
    horas = pegar('[data-horas]')
  const aviso = pegar('[role=status]'),
    escolhas = pegar('[data-escolhas]'),
    alternativa = pegar('[data-alternativa]')
  const enviar = raiz.querySelector<HTMLButtonElement>('[data-envio] button')!
  const tentar = alternativa.querySelector('button')!
  let livres: Intervalo[] = []
  let dia = ''
  let escolhido: number | undefined
  let carregando = false
  let iniciou = false
  const tiragem = () => tiragens[modalidade.selectedIndex]
  function desenhar() {
    const agora = Date.now()
    const hoje = diaLocal(agora)
    const vagas = gerarHorarios(livres, tiragem().duracaoMinutos, agora)
    const porDia = new Map<string, number[]>()
    for (const t of vagas) {
      const chave = diaLocal(t)
      if (!porDia.has(chave)) porDia.set(chave, [])
      porDia.get(chave)!.push(t)
    }
    const perdeu = escolhido !== undefined && !vagas.includes(escolhido)
    if (perdeu) escolhido = undefined
    if (!porDia.has(dia)) dia = diaLocal(vagas[0] ?? agora)
    escolhas.hidden = !vagas.length
    alternativa.hidden = !!vagas.length
    tentar.hidden = false
    aviso.textContent = [perdeu ? home.ocupado : '', vagas.length ? '' : home.vazio]
      .filter(Boolean)
      .join(' ')
    enviar.disabled = escolhido === undefined
    const foco = raiz.querySelector<HTMLInputElement>('input:focus')
    const rolagem = dias.scrollLeft
    dias.replaceChildren()
    for (let i = 0; i < site.agenda.dias; i++) {
      const data = deslocarDia(hoje, i)
      const d = new Date(data + 'T12:00:00Z')
      const descricao =
        d.toLocaleDateString('pt-BR', { weekday: 'short', timeZone }) +
        '\n' +
        d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone })
      const label = opcao('dia', data, descricao, data === dia, !porDia.has(data))
      label
        .querySelector('input')!
        .setAttribute('aria-label', d.toLocaleDateString('pt-BR', { dateStyle: 'full', timeZone }))
      dias.append(label)
    }
    dias.scrollLeft = rolagem
    horas.replaceChildren(
      ...(porDia.get(dia) ?? []).map((t) =>
        opcao('hora', String(t), hora.format(t), t === escolhido),
      ),
    )
    if (foco)
      raiz
        .querySelector<HTMLInputElement>(`input[name="${foco.name}"][value="${foco.value}"]`)
        ?.focus({ preventScroll: true })
    const atual = dias.querySelector('input:checked')?.parentElement
    if (atual)
      dias.scrollLeft =
        atual.getBoundingClientRect().left -
        dias.getBoundingClientRect().left +
        dias.scrollLeft +
        (atual.clientWidth - dias.clientWidth) / 2
  }
  async function carregar(revalidar: boolean, abrir = false) {
    if (carregando) return
    carregando = true
    const anterior = escolhido
    const id = modalidade.value
    enviar.disabled = true
    tentar.disabled = true
    aviso.textContent = abrir ? home.verificando : home.carregando
    try {
      const resposta = await fetch(
        '/api/disponibilidade?dias=' + site.agenda.dias + (revalidar ? '&revalidar=1' : ''),
        { cache: 'no-store', signal: AbortSignal.timeout(15000) },
      )
      if (!resposta.ok) throw new Error()
      livres = await resposta.json()
      const modo = resposta.headers.get('X-Agenda')
      const teste = pegar('[data-mock]')
      teste.hidden = !modo
      teste.textContent = modo === 'teste-local' ? home.testeLocal : home.simulado
      desenhar()
      if (abrir && anterior !== undefined && escolhido === anterior && id === modalidade.value) {
        const url = agendamento(tiragem(), anterior)
        const aba = window.open('about:blank', '_blank')
        if (aba) {
          aba.opener = null
          aba.location.replace(url)
        } else window.location.assign(url)
      }
    } catch {
      livres = []
      escolhido = undefined
      escolhas.hidden = true
      alternativa.hidden = false
      tentar.hidden = false
      aviso.textContent = home.erro
    } finally {
      carregando = false
      tentar.disabled = false
      enviar.disabled = escolhido === undefined
    }
  }
  modalidade.onchange = () => {
    escolhido = undefined
    if (livres.length) desenhar()
  }
  dias.onchange = (e) => {
    dia = (e.target as HTMLInputElement).value
    escolhido = undefined
    desenhar()
  }
  horas.onchange = (e) => {
    escolhido = Number((e.target as HTMLInputElement).value)
    enviar.disabled = carregando
    aviso.textContent = ''
  }
  enviar.onclick = () => carregar(true, true)
  tentar.onclick = () => carregar(true)
  document.addEventListener('visibilitychange', () => {
    if (iniciou && !document.hidden) void carregar(true)
  })
  const observer = new IntersectionObserver(
    ([entrada]) => {
      if (!entrada.isIntersecting) return
      observer.disconnect()
      iniciou = true
      void carregar(false)
    },
    { rootMargin: '400px' },
  )
  observer.observe(raiz)
}

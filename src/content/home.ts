export type ItemMenu = { nome: string; href: string }

export const home = {
  menu: [
    { nome: 'Sobre', href: '#sobre' },
    { nome: 'Tiragens', href: '#tiragens' },
    { nome: 'Agenda', href: '#agenda' },
    { nome: 'Contato', href: '#contato' },
  ] satisfies ItemMenu[],
  aviso: 'Demonstração com história, relatos e valores ilustrativos.',
  sobre: {
    rotulo: 'Sobre mim',
    historia: [
      'Meu primeiro contato com o baralho cigano foi numa mesa de cozinha. Entre uma conversa e outra, comecei a reparar em como uma carta mudava de sentido ao lado de outra.',
      'Foi essa curiosidade que me levou a estudar as 36 cartas. Há três anos, abro a mesa para quem quer olhar com calma para uma escolha, uma relação ou uma mudança.',
      'Começamos pela sua pergunta. Ao longo da leitura, conversamos sobre o que cada combinação sugere e o que faz sentido para você levar desse encontro.',
    ],
  },
  como: {
    rotulo: 'Passo a passo',
    titulo: 'Como funciona',
    resumo: 'Do primeiro toque à leitura, tudo se resolve em três passos e uma conversa.',
    passos: [
      { titulo: 'Escolha a tiragem', texto: 'Veja qual delas combina com a sua pergunta.' },
      { titulo: 'Reserve um horário', texto: 'Selecione um dia e um horário livre na agenda.' },
      {
        titulo: 'Confirme no WhatsApp',
        texto: 'Envie a mensagem pronta e aguarde a confirmação da Rayssa.',
      },
    ],
    detalhes: [
      { rotulo: 'Formato', texto: 'Atendimento individual por chamada de vídeo no WhatsApp.' },
      { rotulo: 'Pagamento', texto: 'Combinamos a forma de pagamento na conversa de confirmação.' },
    ],
  },
  tiragens: {
    titulo: 'Escolha sua tiragem',
    proxima: 'Próxima tiragem',
    anterior: 'Tiragem anterior',
    perguntar: 'Tirar dúvidas',
  },
  relatos: 'Quem já abriu a mesa',
  agenda: {
    titulo: 'Agenda',
    fuso: 'Horários de Brasília. Selecione uma data e um horário para solicitar a leitura.',
    modalidade: 'Tiragem',
    consultar: 'Perguntar horários no WhatsApp',
    carregando: 'Consultando a agenda…',
    verificando: 'Conferindo o horário…',
    erro: 'Não foi possível carregar os horários.',
    tentar: 'Tentar novamente',
    vazio: 'Nenhum horário disponível para esta tiragem nos próximos 14 dias.',
    ocupado: 'Esse horário não está mais disponível. Escolha outro.',
    enviar: 'Enviar no WhatsApp',
    testeLocal:
      'Teste local com uma cópia da disponibilidade do Google Agenda. Os horários não são atualizados automaticamente. Não envie a mensagem de teste.',
    simulado: 'Demonstração com horários fictícios. Não envie a mensagem de teste.',
  },
  contato: {
    titulo: 'Vamos conversar?',
    whatsapp: 'Falar no WhatsApp',
    instagram: 'Instagram',
    faq: 'Dúvidas frequentes',
    duvidas: [
      {
        pergunta: 'Preciso preparar uma pergunta?',
        resposta:
          'Pode trazer uma pergunta ou só um tema. Começamos a conversa definindo juntos o foco da leitura.',
      },
      {
        pergunta: 'As cartas dizem o que vai acontecer?',
        resposta: 'A leitura explora possibilidades. As decisões continuam nas suas mãos.',
      },
      {
        pergunta: 'Como remarcar?',
        resposta: 'Fale comigo pelo WhatsApp para combinarmos outro horário.',
      },
    ],
  },
  rodape: {
    voltar: 'Voltar ao topo ↑',
    privacidade: 'Privacidade',
    credito: { texto: 'Desenvolvido por', nome: 'Fernanda Vaz', href: 'https://fevaz.com.br' },
  },
}

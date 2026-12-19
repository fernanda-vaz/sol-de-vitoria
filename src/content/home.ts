export type ItemMenu = { nome: string; href: string }

export const home = {
  menu: [
    { nome: 'Sobre', href: '#sobre' },
    { nome: 'Tiragens', href: '#tiragens' },
    { nome: 'Agenda', href: '#agenda' },
    { nome: 'Contato', href: '#contato' },
  ] satisfies ItemMenu[],
  assinatura: 'Baralho cigano • Orientação & cuidado',
  sobre: 'Sobre mim',
  como: 'Como funciona',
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
  contato: 'Vamos conversar?',
  faq: 'Dúvidas frequentes',
  aviso: 'Demonstração com história, relatos e valores ilustrativos.',
  whatsapp: 'Falar no WhatsApp',
  instagram: 'Instagram',
  voltar: 'Voltar ao topo ↑',
  privacidade: 'Privacidade',
}

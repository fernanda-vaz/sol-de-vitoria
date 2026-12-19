export const site = {
  nome: 'Rayssa Vitória',
  atividade: 'Cartomante de baralho cigano',
  instagram: 'https://www.instagram.com/rayssavitoriaterapias/',
  whatsapp: '5561981574604',
  enderecoVercel: 'https://dist-flame-eta-ns0458o710.vercel.app',
  descricao:
    'Conheça as leituras de baralho cigano de Rayssa Vitória, veja as tiragens e consulte os horários de atendimento pelo WhatsApp.',
  imagemAlt: 'Sol de Vitória, de Rayssa Vitória, com cinco cartas de baralho cigano em leque.',
  areaAtendida: null as string | null, // TODO Confirmar a região antes de publicar.
  pular: 'Pular para o conteúdo',
  dominio: null as string | null, // TODO Confirmar domínio.
  // TODO Substituir os exemplos antes de publicar.
  demonstracao: true,
  avisoDemonstracao: 'Prévia com textos, imagens, preços e horários ilustrativos.',
  marca: 'Sol de Vitória',
  chamada: 'Uma pausa para ouvir suas perguntas e explorar caminhos com as cartas.',
  historia: [
    'Meu primeiro contato com o baralho cigano foi numa mesa de cozinha. Entre uma conversa e outra, comecei a reparar em como uma carta mudava de sentido ao lado de outra.',
    'Foi essa curiosidade que me levou a estudar as 36 cartas. Há três anos, abro a mesa para quem quer olhar com calma para uma escolha, uma relação ou uma mudança.',
    'Começamos pela sua pergunta. Ao longo da leitura, conversamos sobre o que cada combinação sugere e o que faz sentido para você levar desse encontro.',
  ],
  fotos: [
    { arquivo: '/imagens/perfil.svg', alt: 'Ilustração provisória para a foto de perfil' },
    { arquivo: '/imagens/sobre.svg', alt: 'Ilustração provisória para o retrato da seção Sobre' },
    { arquivo: '/imagens/leitura.svg', alt: 'Três cartas em leque sob o sol' },
    { arquivo: '/imagens/mesa.svg', alt: 'Mesa com cinco cartas em cruz' },
    { arquivo: '/imagens/baralho.svg', alt: 'Baralho com um sol dourado no verso' },
  ],
  formato: 'Atendimento individual por chamada de vídeo no WhatsApp.',
  pagamento: 'Combinamos a forma de pagamento na conversa de confirmação.',
  passos: [
    'Escolha a tiragem que combina com a sua pergunta.',
    'Selecione um dia e um horário livre.',
    'Envie a mensagem pelo WhatsApp e aguarde a confirmação da Rayssa.',
  ],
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
  privacidade:
    'Você escolhe o horário sem preencher um cadastro. A conversa de agendamento acontece no WhatsApp. Usamos o Vercel Web Analytics para contar visitas e entender quais páginas são acessadas.',
  agenda: {
    fuso: 'America/Sao_Paulo',
    dias: 14,
    passoMinutos: 30,
    intervaloMinutos: 15,
    antecedenciaMinutos: 120,
    // TODO Usar apenas na simulação. Domingo = 0.
    expedienteExemplo: { diasDaSemana: [2, 3, 4, 5, 6], inicio: '14:00', fim: '20:00' },
  },
  aviso:
    'A leitura é uma orientação e não substitui acompanhamento médico, psicológico, jurídico ou financeiro.',
  confirmacao: 'O horário é confirmado pela Rayssa na conversa.',
  mensagens: {
    horarios: 'Olá, Rayssa! Quais horários estão disponíveis para uma leitura?',
    contato: 'Olá, Rayssa! Vim pelo seu site.',
    bio: 'Olá, Rayssa! Vim pelo seu Instagram.',
    tiragem: (nome: string) => `Gostaria de saber mais sobre a tiragem ${nome}`,
    agendamento: (nome: string, minutos: number, dia: string, horario: string) =>
      `Olá, Rayssa! Vi seu site e gostaria de agendar:
Tiragem: ${nome} (${minutos} min)
Dia: ${dia}
Horário: ${horario}
Meu nome é `,
  },
}

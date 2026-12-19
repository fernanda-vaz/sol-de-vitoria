// Textos enviados ao WhatsApp. O link é montado em src/lib/whatsapp.ts.
export const mensagens = {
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
  confirmacao: 'O horário é confirmado pela Rayssa na conversa.',
}

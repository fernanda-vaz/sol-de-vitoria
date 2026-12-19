export const agenda = {
  fuso: 'America/Sao_Paulo',
  dias: 14,
  passoMinutos: 30,
  intervaloMinutos: 15,
  antecedenciaMinutos: 120,
  // TODO Usar apenas na simulação. Domingo = 0.
  expedienteExemplo: { diasDaSemana: [2, 3, 4, 5, 6], inicio: '14:00', fim: '20:00' },
}

export type RegrasAgenda = Pick<
  typeof agenda,
  'passoMinutos' | 'intervaloMinutos' | 'antecedenciaMinutos'
>

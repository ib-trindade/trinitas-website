export const courses = [
  {
    name: 'Básico',
    description: 'Formação de quatro anos. Em 2027, todos os alunos começam pelo primeiro ano.',
    form: 'https://docs.google.com/forms/d/e/1FAIpQLSeXJwr1pBw3keubYsDy-1f_En0kbakiEMywpj8uxRaGkIPXfw/viewform',
    subjects: [
      { title: 'Teologia Sistemática I', teacher: 'Pedro Wazen' },
      { title: 'Ética I', teacher: 'Ivis Fernandes' },
      { title: 'Hermenêutica', teacher: 'Roni Santos' }
    ]
  },
  {
    name: 'Avançado',
    description: 'Ciclo de vários anos para quem concluiu o Básico ou tem formação teológica equivalente.',
    form: 'https://docs.google.com/forms/d/e/1FAIpQLScsYD5dK_vwfpqaZh4Z3CmNYNvGSONLDK2PgXaxPYOOse9FTQ/viewform',
    subjects: [
      { title: 'Igreja transformadora', teacher: 'Edson Rodrigues' },
      { title: 'Teologia Contemporânea', teacher: 'Pedro Wazen' },
      { title: 'Igreja cuidadora', teacher: 'Davi Cáceres' }
    ]
  }
] as const

export const dates = [
  ['2027-02-13', '2027-03-13', '2027-04-10'],
  ['2027-05-15', '2027-06-19', '2027-08-21'],
  ['2027-09-04', '2027-10-23', '2027-11-13']
] as const

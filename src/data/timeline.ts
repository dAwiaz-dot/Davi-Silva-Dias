interface EducationItem {
  title: string
  place: string
  description?: string
  status?: string
  year?: string
  url?: string
}

export const education: EducationItem[] = [
  {
    title: 'Ciência da Computação',
    place: 'Unifenas — Universidade José do Rosário Vellano',
    description: '3º semestre',
    status: 'Graduação em andamento',
  },
  {
    title: 'Engenharia de Software',
    place: 'Cruzeiro do Sul',
    description: 'Cursado até o 2º semestre.',
    year: '2026',
  },
]

export const courses: EducationItem[] = [
  { title: 'Curso de C#', place: 'Itera360', year: '2026', status: 'Concluído' },
  {
    title: 'BluePex Cybersecurity Framework Professional',
    place: 'BluePex Cybersecurity',
    year: '2026',
    description: '9 h. Firewall/UTM, antivírus/EDR, backup, gestão de credenciais, atualizações e inventário de TI.',
  },
]

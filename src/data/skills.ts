/**
 * HABILIDADES
 * `level` é opcional (0 a 100). Se preencher, aparece uma barra no card.
 * Se deixar sem, o card mostra só o nome — nada de nível inventado.
 */
export interface Skill {
  name: string
  level?: number
}

export interface SkillGroup {
  title: string
  description: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens & tecnologias',
    description: 'A base do que eu construo.',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'C#' },
      { name: 'C++' },
      { name: 'SQL' },
      { name: 'Git' },
    ],
  },
  {
    title: 'Desenvolvimento',
    description: 'Do layout ao sistema funcionando.',
    skills: [
      { name: 'Front-end' },
      { name: 'Criação de Sites' },
      { name: 'Landing Pages' },
      { name: 'Desenvolvimento de Sistemas' },
    ],
  },
  {
    title: 'Marketing',
    description: 'Fazer o projeto chegar em quem importa.',
    skills: [
      { name: 'Tráfego Pago' },
      { name: 'Meta Ads' },
      { name: 'Google Ads' },
      { name: 'Marketing para Redes Sociais' },
      { name: 'Copywriting' },
    ],
  },
  {
    title: 'Ferramentas & IA',
    description: 'Para produzir com mais velocidade e qualidade.',
    skills: [
      { name: 'Claude / ChatGPT' },
      { name: 'Gamma' },
      { name: 'Canva' },
      { name: 'CapCut' },
      { name: 'Automações' },
      { name: 'Inglês básico (leitura e escrita)' },
    ],
  },
]

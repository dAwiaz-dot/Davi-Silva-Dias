import type { BrandIconName } from './brandIcons'

/**
 * HABILIDADES / TECNOLOGIAS
 * Só o que é usado de verdade — sem porcentagens nem níveis.
 * `icon`: ícone oficial (src/data/brandIcons.ts). Sem ícone = aparece só o nome.
 */
export interface Skill {
  name: string
  icon?: BrandIconName
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Front-end',
    skills: [{ name: 'HTML', icon: 'html' }, { name: 'CSS', icon: 'css' }, { name: 'JavaScript', icon: 'javascript' }],
  },
  {
    title: 'Back-end',
    skills: [{ name: 'C# / .NET', icon: 'dotnet' }, { name: 'C++', icon: 'cplusplus' }],
  },
  {
    title: 'Banco de dados',
    skills: [{ name: 'SQL', icon: 'sqlite' }],
  },
  {
    title: 'Ferramentas',
    skills: [{ name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' }, { name: 'Claude', icon: 'claude' }, { name: 'ChatGPT' }],
  },
  {
    title: 'Marketing digital',
    skills: [
      { name: 'Meta Ads', icon: 'meta' },
      { name: 'Google Ads', icon: 'googleads' },
      { name: 'Tráfego pago' },
      { name: 'Criativos' },
      { name: 'Canva' },
      { name: 'CapCut' },
    ],
  },
]

/** Linha complementar abaixo das habilidades. */
export const skillNotes = ['Inglês para leitura e escrita']

import type { BrandIconName } from './brandIcons'

/**
 * HABILIDADES
 * Só o que é usado de verdade — sem porcentagens nem níveis.
 * `icon`: ícone oficial (src/data/brandIcons.ts). Sem ícone = aparece só o nome.
 * `note`: observação curta ao lado do nome (ex.: 'mais avançado').
 */
export interface Skill {
  name: string
  icon?: BrandIconName
  note?: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

/** Conhecimentos atuais: aparecem nos projetos e no currículo. */
export const currentSkills: SkillGroup[] = [
  {
    title: 'Linguagens',
    skills: [
      { name: 'C#', icon: 'dotnet', note: 'mais avançado' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'SQL', icon: 'sqlite', note: 'noções' },
      { name: 'C++', icon: 'cplusplus', note: 'noções' },
    ],
  },
  {
    title: 'Ferramentas',
    skills: [{ name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' }, { name: 'Visual Studio' }, { name: 'Claude', icon: 'claude' }, { name: 'ChatGPT' }],
  },
]

/** Em aprendizado: o que estou estudando ou aprofundando agora. */
export const learning: { name: string; detail: string }[] = [
  { name: 'C# / .NET a fundo', detail: 'Fundamentos, orientação a objetos e APIs' },
  { name: 'SQL e banco de dados', detail: 'Consultas e modelagem de dados' },
  { name: 'React e TypeScript', detail: 'Front-end moderno, componentizado e tipado' },
  { name: 'Estruturas de dados e algoritmos', detail: 'A base da faculdade, na prática' },
]

/** Outras áreas em que também atuo (linha discreta no fim da seção). */
export const otherSkills = ['Meta Ads', 'Google Ads', 'Canva', 'CapCut', 'Excel', 'Gamma', 'Inglês básico (leitura e escrita técnica)']

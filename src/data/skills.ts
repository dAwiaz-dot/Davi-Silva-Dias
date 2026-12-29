import type { BrandIconName } from './brandIcons'

export interface Skill {
  name: string
  icon?: BrandIconName
}

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Tecnologias com experiência prática',
    skills: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'C#', icon: 'csharp' },
      { name: 'SQL', icon: 'sqlite' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
  {
    title: 'Tecnologias em aprendizado e aperfeiçoamento',
    skills: [
      { name: 'C++', icon: 'cplusplus' },
      { name: '.NET', icon: 'dotnet' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Programação orientada a objetos' },
      { name: 'Desenvolvimento de software' },
    ],
  },
  {
    title: 'Conhecimentos complementares',
    skills: [
      { name: 'Marketing digital' },
      { name: 'Meta Ads', icon: 'meta' },
      { name: 'Google Ads', icon: 'googleads' },
      { name: 'Canva' },
      { name: 'Ferramentas de inteligência artificial', icon: 'claude' },
    ],
  },
]

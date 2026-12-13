import type { IconName } from '../components/ui/Icon'

/**
 * HABILIDADES
 * Só nomes — sem porcentagens nem níveis.
 */
export interface SkillGroup {
  title: string
  icon: IconName
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Desenvolvimento',
    icon: 'code',
    skills: ['HTML', 'CSS', 'JavaScript', 'C#', 'C++', 'SQL', 'Git', 'Front-end', 'Desenvolvimento Web'],
  },
  {
    title: 'Marketing',
    icon: 'megaphone',
    skills: ['Marketing Digital', 'Tráfego Pago', 'Meta Ads', 'Google Ads', 'Criativos', 'Presença Digital', 'Canva', 'CapCut'],
  },
]

/** Linha complementar abaixo das habilidades. */
export const skillNotes = ['IA no dia a dia de trabalho: Claude e ChatGPT', 'Inglês para leitura e escrita']

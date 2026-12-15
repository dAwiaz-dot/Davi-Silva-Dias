/**
 * TRAJETÓRIA — "O que venho construindo"
 * Duas partes:
 *  - `areas`: as frentes em que atuo (cards grandes). `wide: true` ocupa 2 colunas no desktop.
 *  - `experiences`: coleção de projetos/experiências (cards menores). `projectId` liga ao case.
 * `hidden: true` esconde o item. Só informação real — campo sem dado, deixe vazio.
 */
export type AreaIcon = 'web' | 'system' | 'marketing' | 'automation' | 'study' | 'spark'

export interface Area {
  icon: AreaIcon
  title: string
  description: string
  /** Número de destaque opcional (só dado real). */
  stat?: { value: string; label: string }
  tags: string[]
  wide?: boolean
  hidden?: boolean
}

export interface Experience {
  title: string
  place?: string
  description: string
  tags: string[]
  period?: string
  projectId?: string
  url?: string
  hidden?: boolean
}

export const areas: Area[] = [
  {
    icon: 'web',
    title: 'Desenvolvimento Web',
    description: 'Sites institucionais e landing pages para clínicas, comércio local e prestadores de serviço — do layout ao site publicado.',
    stat: { value: '15', label: 'sites entregues para clientes' },
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsivo', 'SEO'],
    wide: true,
  },
  {
    icon: 'system',
    title: 'Sistemas & Soluções',
    description: 'Sistema de gestão da Nana Modas, em uso numa loja de verdade, com impressão de etiquetas em impressora térmica.',
    tags: ['C#', '.NET', 'SQL'],
  },
  {
    icon: 'marketing',
    title: 'Marketing & Tráfego Pago',
    description: 'Campanhas, criativos e copy para negócios locais, acompanhando os resultados de perto.',
    tags: ['Meta Ads', 'Google Ads', 'Criativos', 'Copy'],
  },
  {
    icon: 'automation',
    title: 'Automação & IA',
    description: 'Automação de mensagens no WhatsApp para a loja e IA no dia a dia para desenvolver e criar com mais agilidade.',
    tags: ['WhatsApp', 'Claude', 'ChatGPT'],
  },
  {
    icon: 'study',
    title: 'Formação & Aprendizado',
    description: 'Ciência da Computação na Unifenas (3º semestre), passagem por Engenharia de Software na Cruzeiro do Sul e cursos de C# (Itero) e Cybersecurity (BluePex).',
    tags: ['Computação', 'C#', 'Cybersecurity'],
  },
]

export const experiences: Experience[] = [
  {
    title: 'Nana Modas',
    place: 'Sistema da loja',
    description: 'Desenvolvimento e manutenção do sistema de gestão da loja.',
    tags: ['C#', '.NET'],
    period: '2026',
    projectId: 'programa-loja',
  },
  {
    title: 'Site e gestão de anúncios',
    place: 'Dr. Gutto Vilhena',
    description: 'Site da clínica, anúncios (copy, criativos, campanhas) e textos para página de vendas.',
    tags: ['Site', 'Meta Ads'],
    period: '2026',
    projectId: 'dr-gutto',
  },
  {
    title: 'Sites para empresas',
    place: 'Freelance',
    description: 'Sites para clínicas, comércio local e prestadores de serviço.',
    tags: ['Web'],
    period: '2026',
  },
  {
    title: 'Tráfego pago para clientes',
    description: 'Copy, criativos, publicação e acompanhamento de campanhas.',
    tags: ['Tráfego'],
    period: 'Atual',
  },
  {
    title: 'Presença digital',
    place: 'Nana Modas',
    description: 'Materiais de divulgação, comunicação com clientes e anúncios.',
    tags: ['Marketing'],
    period: '2026',
  },

  // MODELO — preencha e remova `hidden: true`
  { title: 'TODO: projeto ou curso', place: 'TODO', description: 'TODO', tags: [], period: 'TODO', hidden: true },
]

export const visibleAreas = areas.filter((a) => !a.hidden)
export const visibleExperiences = experiences.filter((e) => !e.hidden)

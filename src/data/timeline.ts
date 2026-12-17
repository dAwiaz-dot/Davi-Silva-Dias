/**
 * TRAJETÓRIA
 * Itens separados em 4 grupos. Dentro de cada grupo, o primeiro aparece em cima.
 * `year`: só o que se sabe (ex.: '2026', 'Atual'). Vazio = não aparece.
 * `projectId` liga o item ao case da seção Projetos. `hidden: true` esconde.
 */
export type TimelineGroup = 'formacao' | 'experiencia' | 'projeto' | 'curso'

export const groupLabels: Record<TimelineGroup, string> = {
  formacao: 'Formação',
  experiencia: 'Experiências',
  projeto: 'Projetos',
  curso: 'Cursos e certificações',
}

export const groupOrder: TimelineGroup[] = ['formacao', 'projeto', 'experiencia', 'curso']

export interface TimelineItem {
  group: TimelineGroup
  title: string
  place?: string
  year?: string
  description?: string
  /** Etiqueta de status, ex.: 'Em andamento'. */
  status?: string
  projectId?: string
  url?: string
  hidden?: boolean
}

export const timeline: TimelineItem[] = [
  // Formação
  { group: 'formacao', title: 'Ciência da Computação', place: 'Unifenas', year: '2026', status: 'Em andamento', description: '3º semestre.' },
  { group: 'formacao', title: 'Engenharia de Software', place: 'Cruzeiro do Sul', year: '2026', description: 'Cursado até o 2º semestre.' },

  // Projetos
  {
    group: 'projeto',
    title: 'Sistema de gestão da loja',
    place: 'Nana Modas',
    year: '2026',
    status: 'Em uso',
    description: 'Desenvolvimento e manutenção em C# / .NET, com impressão de etiquetas em impressora térmica.',
    projectId: 'programa-loja',
  },
  {
    group: 'projeto',
    title: 'Atendimento automatizado no WhatsApp',
    place: 'Nana Modas',
    description: 'Atendimento automatizado aos clientes da loja pelo WhatsApp.',
  },

  // Experiências
  {
    group: 'experiencia',
    title: 'Sites para clientes',
    place: 'Freelance',
    year: '2026',
    description: 'Pelo menos 15 clientes e projetos atendidos, entre sites e tráfego pago.',
  },
  {
    group: 'experiencia',
    title: 'Site e gestão de anúncios',
    place: 'Dr. Gutto Vilhena',
    year: '2026',
    description: 'Site da clínica, anúncios (copy, criativos, campanhas) e textos para página de vendas.',
    projectId: 'dr-gutto',
  },
  {
    group: 'experiencia',
    title: 'Tráfego pago e presença digital',
    place: 'Clientes e Nana Modas',
    year: 'Atual',
    description: 'Criativos, copy, publicação e acompanhamento de campanhas.',
  },

  // Cursos e certificações
  { group: 'curso', title: 'Curso de C#', place: 'Itera360', year: '2026', status: 'Concluído' },
  { group: 'curso', title: 'BluePex Cybersecurity Framework Professional', place: 'BluePex Cybersecurity', year: '2026', description: '9 h: firewall/UTM, antivírus/EDR, backup, gestão de credenciais, atualizações e inventário de TI.' },

  // MODELO — preencha e remova `hidden: true`
  { group: 'curso', title: 'TODO: nome do certificado', place: 'TODO: emissor', year: 'TODO', url: 'TODO', hidden: true },
]

export const visibleTimeline = timeline.filter((t) => !t.hidden)

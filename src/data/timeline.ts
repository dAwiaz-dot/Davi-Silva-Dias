/**
 * TRAJETÓRIA
 * Ordem: o primeiro da lista aparece no topo (coloque o mais recente primeiro).
 * `hidden: true` esconde o item. `year` vazio = data não aparece.
 * `projectId` liga o item ao case da seção Projetos (botão "Ver projeto" + detalhes expansíveis
 * puxados de src/data/projects.ts, sem repetir informação aqui).
 */
export type TimelineCategory = 'formacao' | 'projeto' | 'curso' | 'experiencia' | 'marketing' | 'conquista' | 'certificado'

export const timelineLabels: Record<TimelineCategory, string> = {
  formacao: 'Formação',
  projeto: 'Projeto de desenvolvimento',
  curso: 'Curso',
  experiencia: 'Experiência',
  marketing: 'Marketing',
  conquista: 'Conquista',
  certificado: 'Certificado',
}

export interface TimelineItem {
  year: string
  category: TimelineCategory
  title: string
  place?: string
  description?: string
  /** Mostra o item com mais destaque. */
  featured?: boolean
  /** id do projeto em projects.ts: ativa "Ver projeto" e os detalhes expansíveis. */
  projectId?: string
  /** Link externo opcional (certificado, site etc.). */
  url?: string
  hidden?: boolean
}

export const timeline: TimelineItem[] = [
  {
    year: '2026',
    category: 'projeto',
    title: 'Programa-Loja',
    place: 'Nana Modas',
    description: 'Desenvolvimento e manutenção do sistema de gestão da loja em C# / .NET, com impressão de etiquetas em impressora térmica.',
    featured: true,
    projectId: 'programa-loja',
  },
  {
    year: 'Atual',
    category: 'marketing',
    title: 'Gestão de tráfego pago para clientes',
    description: 'Copy, criativos, publicação e acompanhamento de campanhas para outros negócios.',
  },
  {
    year: '2026',
    category: 'marketing',
    title: 'Presença digital e marketing',
    place: 'Nana Modas',
    description: 'Materiais de divulgação, comunicação com clientes e estratégias de anúncios e tráfego pago.',
  },
  {
    year: '2026',
    category: 'experiencia',
    title: 'Site e gestão de anúncios',
    place: 'Dr. Gutto Vilhena',
    description: 'Site institucional da clínica, anúncios (copy, criativos, campanhas) e textos para página de vendas.',
    projectId: 'dr-gutto',
  },
  {
    year: '2026',
    category: 'experiencia',
    title: 'Sites para empresas (freelance)',
    description: '15 sites desenvolvidos para clientes: clínicas, comércio local e prestadores de serviço.',
  },
  {
    year: '2026',
    category: 'formacao',
    title: 'Ciência da Computação',
    place: 'Unifenas',
    description: 'Em andamento, 3º semestre.',
  },
  {
    year: '2026',
    category: 'formacao',
    title: 'Engenharia de Software',
    place: 'Cruzeiro do Sul',
    description: 'Cursado até o 2º semestre.',
  },
  {
    year: '2026',
    category: 'curso',
    title: 'Curso de C#',
    place: 'Itero',
    description: 'Concluído.',
  },
  {
    year: '2026',
    category: 'curso',
    title: 'Cybersecurity',
    place: 'BluePex',
  },

  // MODELOS — preencha e remova `hidden: true` para aparecer no site
  { year: 'TODO', category: 'certificado', title: 'TODO: nome do certificado', place: 'TODO: emissor', url: 'TODO', hidden: true },
  { year: 'TODO', category: 'curso', title: 'TODO: nome do curso', place: 'TODO: instituição', description: 'TODO', hidden: true },
  { year: 'TODO', category: 'conquista', title: 'TODO: conquista', description: 'TODO', hidden: true },
]

export const visibleTimeline = timeline.filter((t) => !t.hidden)

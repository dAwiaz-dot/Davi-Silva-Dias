/**
 * TRAJETÓRIA
 * Ordem: o primeiro da lista aparece no topo (coloque o mais recente primeiro).
 * `hidden: true` esconde o item. `period` vazio = data não aparece.
 */
export type TimelineType = 'formacao' | 'projeto' | 'curso' | 'experiencia' | 'trabalho' | 'certificado'

export const timelineLabels: Record<TimelineType, string> = {
  formacao: 'Formação',
  projeto: 'Projeto',
  curso: 'Curso',
  experiencia: 'Experiência',
  trabalho: 'Trabalho realizado',
  certificado: 'Certificado',
}

export interface TimelineItem {
  type: TimelineType
  title: string
  place?: string
  period?: string
  description?: string
  url?: string
  hidden?: boolean
}

export const timeline: TimelineItem[] = [
  {
    type: 'projeto',
    title: 'Desenvolvimento e manutenção do Programa-Loja',
    place: 'Nana Modas',
    period: '2026',
    description: 'Sistema de gestão da loja em C# / .NET, com impressão de etiquetas em impressora térmica.',
    url: 'https://github.com/dAwiaz-dot/Programa-Loja',
  },
  {
    type: 'trabalho',
    title: 'Presença digital e marketing',
    place: 'Nana Modas',
    period: '2026',
    description: 'Materiais de divulgação, comunicação com clientes e estratégias de anúncios e tráfego pago.',
  },
  {
    type: 'trabalho',
    title: 'Produção de ebooks para clientes',
    place: 'Protocolo Áureo · Tráfego que Vende',
    period: '2026',
    description: 'Ebooks produzidos com Gamma e IA para a Dra. Jessica Daniela e para o Método PERFORM.',
  },
  {
    type: 'trabalho',
    title: 'Gestão de anúncios (encerrado)',
    place: 'Dr. Gutto Vilhena',
    period: '2026',
    description: 'Copy, criativos, publicação e acompanhamento de campanhas, e textos para página de vendas.',
  },

  {
    type: 'trabalho',
    title: 'Gestão de tráfego pago para clientes',
    period: 'Atual',
    description: 'Copy, criativos, publicação e acompanhamento de campanhas para outros negócios.',
  },
  {
    type: 'trabalho',
    title: 'Sites para empresas (freelance)',
    period: '2026',
    description: 'Cerca de 15 sites desenvolvidos para empresas.', // TODO: confirmar número
  },
  {
    type: 'formacao',
    title: 'Ciência da Computação',
    place: 'Unifenas',
    period: '2026 · em andamento, 3º semestre',
  },
  {
    type: 'formacao',
    title: 'Engenharia de Software',
    place: 'Cruzeiro do Sul',
    period: '2026',
    description: 'Cursado até o 2º semestre.',
  },
  {
    type: 'curso',
    title: 'Curso de C#',
    place: 'Itero',
    period: '2026',
    description: 'Concluído.',
  },
  {
    type: 'curso',
    title: 'Cybersecurity',
    place: 'BluePex',
    period: '2026',
  },

  // MODELO de certificado — remova `hidden: true` depois de preencher
  { type: 'certificado', title: 'TODO: nome do certificado', place: 'TODO: emissor', period: 'TODO', url: 'TODO', hidden: true },
]

export const visibleTimeline = timeline.filter((t) => !t.hidden)

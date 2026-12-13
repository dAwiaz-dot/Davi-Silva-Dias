/**
 * PROJETOS
 * Para adicionar um projeto: copie um dos modelos comentados no fim do arquivo,
 * cole dentro da lista `projects` e edite.
 * Imagens: coloque em /public/images/projetos/ e use '/images/projetos/arquivo.webp'
 * (prefira .webp, ~1200x750). Sem imagem, o card gera uma capa automática.
 * Categorias sem nenhum projeto têm o filtro escondido automaticamente.
 */
export type Category = 'sites' | 'programacao' | 'marketing' | 'conteudo' | 'outros'

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sites', label: 'Sites' },
  { id: 'programacao', label: 'Programação' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'conteudo', label: 'Conteúdo Digital' },
  { id: 'outros', label: 'Outros' },
]

export type ProjectStatus = 'concluido' | 'em-andamento'

export interface Project {
  id: string
  title: string
  category: Category
  /** Cliente ou negócio atendido. */
  client?: string
  /** Frase curta que aparece no card. */
  summary: string
  /** Texto completo (aparece ao clicar em "Ver projeto"). */
  description?: string
  goal?: string
  /** Tecnologias ou ferramentas usadas. */
  tech: string[]
  features?: string[]
  /** Itens ainda em estudo/desenvolvimento (aparecem marcados como tal). */
  inDevelopment?: string[]
  /** Resultados para divulgar. Deixe vazio enquanto não tiver números. */
  results?: string[]
  status?: ProjectStatus
  /** Aparece primeiro na lista e com selo "Destaque". */
  featured?: boolean
  image?: string
  liveUrl?: string
  /** Texto do botão do link (padrão: "Acessar projeto"). */
  liveLabel?: string
  /** Observação mostrada junto do link. */
  liveNote?: string
  codeUrl?: string
  instagramUrl?: string
  year?: string
  hidden?: boolean
}

export const projects: Project[] = [
  {
    id: 'programa-loja',
    title: 'Programa-Loja',
    category: 'programacao',
    client: 'Nana Modas',
    summary: 'Sistema de gestão da Nana Modas, com impressão de etiquetas de produtos em impressora térmica.',
    description:
      'Sistema de gestão desenvolvido para a Nana Modas, loja de roupas da minha família. Ajuda na operação do dia a dia da loja e sigo mantendo e evoluindo o sistema.',
    tech: ['C#', '.NET', 'HTML', 'CSS'],
    features: [
      'Páginas web servidas pelo próprio sistema (.NET / wwwroot)',
      'Integração com impressora térmica ESC/POS de 58 mm via USB para imprimir etiquetas de produtos',
    ],
    status: 'em-andamento', // sistema em uso e manutenção contínua
    featured: true,
    image: '/images/projetos/programa-loja.jpg', // loja online servida pelo sistema
    liveUrl: 'https://www.nanamodas.com.br',
    liveLabel: 'Ver loja online',
    codeUrl: 'https://github.com/dAwiaz-dot/Programa-Loja',
    year: '2026',
  },
  {
    id: 'nana-modas-marketing',
    title: 'Nana Modas — Presença digital e marketing',
    category: 'marketing',
    client: 'Nana Modas',
    summary: 'Tráfego pago, marketing nas redes sociais da loja e automação de atendimento no WhatsApp.',
    description:
      'Cuido da presença digital da Nana Modas, loja de roupas: tráfego pago, marketing das redes sociais, materiais de divulgação, comunicação com clientes e divulgação de novidades.',
    tech: ['Meta Ads', 'Canva', 'CapCut', 'Automação', 'IA'],
    features: [
      'Criação de materiais para divulgação',
      'Comunicação com clientes',
      'Divulgação de novidades',
      'Gestão de tráfego pago',
      'Marketing das redes sociais da loja',
      'Automação de atendimento no WhatsApp',
    ],
    inDevelopment: ['Agente de atendimento com IA no WhatsApp para contato com clientes e controle de estoque'],
    status: 'em-andamento',
    image: '/images/projetos/nana-marketing.jpg',
    year: '2026',
  },
  {
    id: 'dr-gutto',
    title: 'Dr. Gutto Vilhena — Site e tráfego pago',
    category: 'sites',
    client: 'Dr. Gutto Jordão Vilhena, cirurgião-dentista',
    summary: 'Site institucional da clínica, gestão de anúncios e textos para página de vendas.',
    description:
      'Desenvolvi o site institucional da clínica do Dr. Gutto Jordão Vilhena, cirurgião-dentista em Alfenas-MG. Também fiz a gestão dos anúncios (copy, criativos, publicação e acompanhamento das campanhas) e escrevi os textos para a página de vendas no Facebook.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Meta Ads', 'Copywriting'],
    features: [
      'Site institucional com agendamento pelo WhatsApp',
      'Gestão de anúncios: copy, criativos, publicação e acompanhamento',
      'Textos para página de vendas no Facebook',
    ],
    results: [], // opcional — preencher só quando tiver métricas para divulgar
    image: '/images/projetos/dr-gutto.jpg',
    liveUrl: 'https://drguttovilhena.com.br',
    liveLabel: 'Ver site',
    codeUrl: 'https://github.com/dAwiaz-dot/dr-gutto-vilhena',
    instagramUrl: 'https://instagram.com/dr.guttovilhena',
    year: '2026',
  },
  {
    id: 'du-bebidas',
    title: 'Du Bebidas',
    category: 'sites',
    client: 'Adega em Alfenas-MG',
    summary: 'Site com pedidos online e painel administrativo completo para uma adega.',
    description:
      'Site da Du Bebidas, adega em Alfenas-MG: catálogo de produtos com pedidos online e, por trás, um painel para a gestão da loja.',
    tech: ['Next.js', 'TypeScript'],
    features: [
      'Landing page com catálogo de produtos',
      'Pedidos online',
      'Painel admin: produtos, estoque, PDV, caixa e fiado',
    ],
    image: '/images/projetos/site-du-adega.jpg',
    liveUrl: 'https://du-adega-production.up.railway.app',
    liveLabel: 'Ver site',
    year: '2026',
  },
  {
    id: 'mac-climatizacao',
    title: 'Mac Climatização',
    category: 'sites',
    client: 'Ar-condicionado em Alfenas-MG',
    summary: 'Site institucional para empresa de climatização, focado em pedidos de orçamento.',
    description:
      'Site da Mac Climatização, que vende, instala e faz manutenção de ar-condicionado em Alfenas e região. Pensado para levar o visitante direto ao pedido de orçamento.',
    tech: ['Next.js', 'TypeScript'],
    features: ['Orçamento pelo WhatsApp', 'Páginas de serviços e produtos', 'Trabalhos realizados e avaliações'],
    image: '/images/projetos/site-mac-climatizacao.jpg',
    liveUrl: 'https://macclimatizacao.vercel.app',
    liveLabel: 'Ver site',
    codeUrl: 'https://github.com/dAwiaz-dot/macclimatizacao',
    year: '2026',
  },
  {
    id: 'dra-jessica',
    title: 'Dra. Jessica Daniela',
    category: 'sites',
    client: 'Dentista em Varginha-MG',
    summary: 'Site institucional para consultório odontológico especializado em facetas e harmonização.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Páginas de tratamentos', 'Casos e antes/depois', 'Agendamento pelo WhatsApp'],
    image: '/images/projetos/site-dra-jessica.jpg',
    liveUrl: 'https://s-ite-clinica-jessica.vercel.app',
    liveLabel: 'Ver site',
    codeUrl: 'https://github.com/dAwiaz-dot/Site-Dra-Jessica',
    year: '2026',
  },
  {
    id: 'dra-bianca',
    title: 'Dra. Bianca Pietrosante',
    category: 'sites',
    client: 'Endodontista em São Bernardo do Campo-SP',
    summary: 'Landing page para dentista especialista em tratamento de canal.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Tratamentos e avaliações', 'Localização do consultório', 'Agendamento pelo WhatsApp'],
    image: '/images/projetos/site-dra-bianca.jpg',
    liveUrl: 'https://site-dra-bianca.vercel.app',
    liveLabel: 'Ver site',
    codeUrl: 'https://github.com/dAwiaz-dot/Site-Dra-Bianca',
    year: '2026',
  },
  {
    id: 'andrea-malta',
    title: 'Andréa Malta',
    category: 'sites',
    client: 'Nutricionista em Campinas-SP',
    summary: 'Site para nutricionista com atendimento presencial e online.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Apresentação dos atendimentos', 'Agendamento de avaliação'],
    image: '/images/projetos/site-dra-andrea.jpg',
    liveUrl: 'https://dra-andrea-malta.vercel.app',
    liveLabel: 'Ver site',
    codeUrl: 'https://github.com/dAwiaz-dot/Dra-andrea-malta',
    year: '2026',
  },

  /* ------------------------------------------------------------------
   * MODELOS — não aparecem no site. Para usar: copie para cima,
   * descomente e preencha.
   * ------------------------------------------------------------------
  {
    id: 'nome-do-site',
    title: 'Nome do site',
    category: 'sites',
    client: 'Nome do cliente',
    summary: 'Uma frase sobre o que é o site.',
    description: 'Descrição completa do projeto.',
    goal: 'Qual problema o site resolve.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Funcionalidade 1', 'Funcionalidade 2'],
    status: 'concluido',
    image: '/images/projetos/nome-do-site.webp',
    liveUrl: 'https://...',
    codeUrl: 'https://github.com/dAwiaz-dot/...',
    year: '2025',
  },
  {
    id: 'nome-do-programa',
    title: 'Nome do sistema/programa',
    category: 'programacao',
    summary: 'O que o programa faz, em uma frase.',
    description: 'Descrição completa.',
    tech: ['C#', '.NET'],
    features: ['Funcionalidade 1'],
    codeUrl: 'https://github.com/dAwiaz-dot/...',
    year: '2025',
  },
  */
]

/** Projetos publicados, com os "featured" primeiro. */
export const visibleProjects = projects
  .filter((p) => !p.hidden)
  .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

/** Linha "Negócios com os quais já trabalhei" (somente texto). */
export const clients = ['Nana Modas', 'Dr. Gutto Vilhena', 'Du Bebidas', 'Mac Climatização', 'Dra. Jessica Daniela', 'Dra. Bianca Pietrosante', 'Andréa Malta']

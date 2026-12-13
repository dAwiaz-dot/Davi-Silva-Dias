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
    year: '2026'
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
    year: '2026'
  },
  {
    id: 'dr-gutto-trafego',
    title: 'Dr. Gutto Vilhena — Tráfego pago e página de vendas',
    category: 'marketing',
    client: 'Dr. Gutto Jordão Vilhena, cirurgião-dentista',
    summary: 'Gestão dos anúncios da clínica — copy, criativos, publicação e acompanhamento — e textos para página de vendas.',
    description:
      'Trabalho encerrado. Gestão de anúncios da clínica do Dr. Gutto Jordão Vilhena: criação da copy, criativos, publicação e acompanhamento das campanhas. Também escrevi os textos para a página de vendas no Facebook.',
    tech: ['Tráfego Pago', 'Copywriting', 'Meta Ads'],
    features: [
      'Criação da copy dos anúncios',
      'Criação dos criativos',
      'Publicação e acompanhamento das campanhas',
      'Textos para página de vendas no Facebook',
    ],
    results: [], // opcional — preencher só quando tiver métricas para divulgar
    image: '/images/projetos/dr-gutto.jpg',
    liveUrl: 'https://drguttovilhena.com.br',
    liveLabel: 'Site do cliente',
    liveNote: 'Site do cliente — não foi desenvolvido por mim.', // TODO: confirmar (se o site for seu, apague esta linha)
    instagramUrl: 'https://instagram.com/dr.guttovilhena',
    status: 'concluido',
    year: '2026'
  },
  {
    id: 'ebook-protocolo-aureo',
    title: 'Ebook "Protocolo Áureo"',
    category: 'conteudo',
    client: 'Dra. Jessica Daniela',
    summary: 'Ebook premium sobre facetas de resina composta para dentistas recém-formados, com identidade preta e dourada.',
    description:
      'Ebook premium para uma marca da área odontológica especializada em facetas de resina composta, voltado para dentistas recém-formados. Conteúdo técnico organizado em capítulos e identidade visual escura em preto e dourado.',
    tech: ['Gamma', 'IA'],
    features: [
      'Conteúdo técnico organizado em capítulos',
      'Identidade visual escura em preto e dourado',
      'Público: dentistas recém-formados',
    ],
    image: '/images/projetos/protocolo-aureo.jpg', // TODO: trocar pela capa real
    year: '2026'
  },
  {
    id: 'ebook-trafego-que-vende',
    title: 'Ebook "Tráfego que Vende"',
    category: 'marketing',
    client: 'Renney Gusmão — Método PERFORM',
    summary: 'Ebook sobre tráfego pago: estrutura de funil, criativos, estratégia comercial e métricas de campanha.',
    description:
      'Ebook para o Método PERFORM, marca de assessoria em tráfego pago de Renney Gusmão. Cobre estrutura de funil, criativos, estratégia comercial e métricas de campanha.',
    tech: ['Gamma', 'IA'],
    features: ['Estrutura de funil', 'Criativos', 'Estratégia comercial', 'Métricas de campanha'],
    image: '/images/projetos/trafego-que-vende.jpg', // TODO: trocar pela capa real
    year: '2026'
  },

  {
    id: 'ebook-resin-code',
    title: 'Ebook "Resin Code" — vendas',
    category: 'marketing',
    client: 'Dra. Jessica Daniela',
    summary: 'Venda online do ebook Resin Code, sobre facetas em resina, para dentistas.',
    description:
      'Cuido da venda do ebook Resin Code, da Dra. Jessica Daniela, dentista: um guia sobre facetas em resina composta voltado para outros dentistas.', // TODO: detalhar o que você faz (anúncios, página de vendas etc.)
    tech: ['Tráfego Pago', 'Meta Ads'], // TODO: confirmar ferramentas
    status: 'em-andamento',
    image: '/images/projetos/resin-code.jpg',
    year: '2026'
  },
  {
    id: 'sites-freelance',
    title: 'Sites para empresas (freelance)',
    category: 'sites',
    summary: 'Cerca de 15 sites desenvolvidos para empresas como freelancer.', // TODO: confirmar número
    description:
      'Sites institucionais desenvolvidos como freelancer para empresas.', // TODO: adicionar prints e links dos principais
    tech: ['HTML', 'CSS', 'JavaScript'], // TODO: confirmar tecnologias
    image: '', // TODO: preencher (print de um dos sites)
    year: '2026'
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
export const clients = ['Nana Modas', 'Dr. Gutto Vilhena', 'Dra. Jessica Daniela', 'Método PERFORM', 'Empresas atendidas como freelancer']

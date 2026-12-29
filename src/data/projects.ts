/**
 * PROJETOS
 * Para adicionar um projeto: copie um dos modelos comentados no fim do arquivo,
 * cole dentro da lista `projects` e edite. Nada mais precisa mudar.
 *
 * Imagens: /public/images/projetos/ (prefira .jpg/.webp com ~1200x750).
 * Galeria: lista de imagens que aparecem no case do projeto.
 * Campo vazio ou ausente = não aparece no site.
 */
export const categoryLabels = {
  sistemas: 'Sistemas e aplicações',
  web: 'Desenvolvimento web',
  academicos: 'Projetos acadêmicos',
  pessoais: 'Projetos pessoais',
}

export type Category = keyof typeof categoryLabels

export interface GalleryImage {
  src: string
  alt: string
  shape?: 'square' | 'wide'
  caption?: string
  width?: number
  height?: number
}

export interface Project {
  id: string
  /** Nome simples do projeto/cliente. */
  title: string
  /** Linha curta abaixo do nome (tipo de negócio, cidade). */
  client: string
  category: Category
  /** Meu papel no projeto (o que EU fiz). */
  role?: string
  /** Rótulo da categoria no card, ex.: 'Desenvolvimento de Software'. */
  label: string
  summary: string
  description?: string
  /** Problema que o projeto resolve. */
  problem?: string
  goal?: string
  /** "O que foi feito" no case. */
  work?: string[]
  features?: string[]
  /** Itens em estudo/desenvolvimento. */
  inDevelopment?: string[]
  challenges?: string[]
  lessons?: string[]
  nextSteps?: string[]
  tech: string[]
  status?: string
  year?: string
  image: string
  imageAlt: string
  imageCaption?: string
  /** Domínio mostrado na barra do navegador da imagem. */
  domain?: string
  gallery?: GalleryImage[]
  liveUrl?: string
  liveLabel?: string
  codeUrl?: string
  instagramUrl?: string
  /** Resultados para divulgar. Deixe vazio enquanto não tiver números. */
  results?: string[]
  /** Projeto em destaque: aparece em bloco grande acima da lista. */
  featured?: boolean
  hidden?: boolean
}

export const projects: Project[] = [
  {
    id: 'programa-loja',
    title: 'Naná Modas · Sistema de gestão',
    client: 'Naná Modas · loja de roupas da família',
    role: 'Desenvolvimento e manutenção do sistema',
    category: 'sistemas',
    label: 'Desenvolvimento de Software',
    summary: 'Painel de produtos e estoque, ponto de venda e loja online integrados em um sistema em C# e .NET.',
    description: 'Desenvolvi e mantenho o sistema da Naná Modas, loja de roupas da minha família. O painel atende a operação da loja física, e a mesma aplicação serve as páginas da loja online.',
    problem: 'O atendimento no balcão, o controle das peças e o catálogo online precisavam compartilhar as informações de produto e estoque.',
    goal: 'Centralizar os cadastros, acompanhar o estoque por variação e usar os mesmos dados no atendimento presencial e online.',
    features: [
      'Cadastro de produtos, categorias e variações por cor e tamanho.',
      'Entradas, baixas e histórico de movimentações de estoque.',
      'Ponto de venda para registrar vendas presenciais e emitir comprovantes.',
      'Catálogo, sacola e pedidos online com baixa de estoque.',
      'Geração de etiquetas de produto e impressão térmica. O projeto também teve integração de impressão ESC/POS por USB.',
    ],
    challenges: [
      'Relacionar o estoque de cada tamanho e cor às vendas no caixa e aos pedidos online.',
      'Gerar códigos de barras legíveis e ajustar o layout ao formato físico da etiqueta.',
    ],
    lessons: [
      'Modelar produtos e movimentações com C# e SQLite para manter o histórico de estoque.',
      'Conectar telas em HTML, CSS e JavaScript às rotas da aplicação ASP.NET Core.',
    ],
    nextSteps: [
      'Cobrir com testes os fluxos de venda, devolução e movimentação de estoque.',
      'Melhorar a conferência de variações e a prévia da etiqueta antes de imprimir.',
    ],
    tech: ['C#', 'ASP.NET Core', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    status: 'Em uso na loja · em evolução',
    year: '2026',
    image: '/images/projetos/nana-painel-demo.jpg',
    imageAlt: 'Painel da Naná Modas com formulário de produto, preço, estoque e variações',
    imageCaption: 'Painel em um ambiente local de demonstração.',
    gallery: [
      {
        src: '/images/projetos/nana-etiquetas-demo.jpg',
        alt: 'Prévia de duas etiquetas com nome e código de barras da Camiseta Demonstração',
        caption: 'Etiquetas geradas no painel para um produto fictício.',
        shape: 'wide',
        width: 715,
        height: 270,
      },
      {
        src: '/images/projetos/programa-loja.jpg',
        alt: 'Vitrine pública da Naná Modas servida pela aplicação',
        caption: 'Vitrine online servida pelo mesmo sistema.',
        shape: 'wide',
      },
    ],
    liveUrl: 'https://www.nanamodas.com.br',
    liveLabel: 'Ver loja online',
    featured: true,
  },
  {
    id: 'dr-gutto',
    title: 'Dr. Gutto',
    client: 'Cirurgião-dentista em Alfenas-MG',
    role: 'Site, criativos e gestão dos anúncios',
    category: 'web',
    label: 'Site institucional',
    summary: 'Site institucional da clínica com apresentação de tratamentos e acesso ao agendamento pelo WhatsApp.',
    description:
      'Desenvolvi o site institucional da clínica do Dr. Gutto Jordão Vilhena e fiz a gestão dos anúncios: copy, criativos, publicação e acompanhamento das campanhas. Também escrevi os textos da página de vendas no Facebook.',
    goal: 'Levar pacientes interessados em implantes dentários até o agendamento pelo WhatsApp.',
    work: [
      'Site institucional com agendamento pelo WhatsApp',
      'Copy dos anúncios',
      'Criativos para as campanhas',
      'Publicação e acompanhamento das campanhas',
      'Textos para página de vendas no Facebook',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Meta Ads', 'Copywriting'],
    status: 'Concluído',
    year: '2026',
    image: '/images/projetos/dr-gutto.jpg',
    imageAlt: 'Página inicial do site do Dr. Gutto Jordão Vilhena',
    domain: 'drguttovilhena.com.br',
    gallery: [
      { src: '/images/projetos/dr-gutto/criativo-1.jpg', alt: 'Criativo de anúncio sobre implantes', shape: 'square' },
      { src: '/images/projetos/dr-gutto/criativo-2.jpg', alt: 'Criativo de anúncio com o Dr. Gutto', shape: 'square' },
      { src: '/images/projetos/dr-gutto/criativo-3.jpg', alt: 'Criativo de anúncio para familiares', shape: 'square' },
      { src: '/images/projetos/dr-gutto/criativo-4.jpg', alt: 'Criativo de anúncio sobre idade e implantes', shape: 'square' },
      { src: '/images/projetos/dr-gutto/criativo-5.jpg', alt: 'Primeiro slide de carrossel para Instagram', shape: 'square' },
    ],
    liveUrl: 'https://drguttovilhena.com.br',
    liveLabel: 'Ver site',
    instagramUrl: 'https://instagram.com/dr.guttovilhena',
    results: [], // opcional — preencher só quando tiver métricas para divulgar
  },
  {
    id: 'du-bebidas',
    title: 'Du Bebidas',
    client: 'Adega em Alfenas-MG',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Site · Pedidos online',
    summary: 'Site com catálogo, pedidos online e painel administrativo para a gestão da adega.',
    goal: 'Receber pedidos pela internet e organizar a gestão da loja num só lugar.',
    features: ['Landing page com catálogo de produtos', 'Pedidos online', 'Painel admin: produtos, estoque, PDV, caixa e fiado'],
    tech: ['Next.js', 'TypeScript'],
    year: '2026',
    image: '/images/projetos/site-du-adega.jpg',
    imageAlt: 'Página inicial do site da Du Bebidas',
    domain: 'du-adega-production.up.railway.app',
    liveUrl: 'https://du-adega-production.up.railway.app',
    liveLabel: 'Ver site',
  },
  {
    id: 'mac-climatizacao',
    title: 'Mac Climatização',
    client: 'Ar-condicionado em Alfenas-MG',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Site institucional',
    summary: 'Site institucional focado em levar o visitante direto ao pedido de orçamento.',
    goal: 'Transformar visitas em pedidos de orçamento pelo WhatsApp.',
    features: ['Orçamento pelo WhatsApp', 'Páginas de serviços e produtos', 'Trabalhos realizados e avaliações'],
    tech: ['Next.js', 'TypeScript'],
    year: '2026',
    image: '/images/projetos/site-mac-climatizacao.jpg',
    imageAlt: 'Página inicial do site da Mac Climatização',
    domain: 'macclimatizacao.vercel.app',
    liveUrl: 'https://macclimatizacao.vercel.app',
    liveLabel: 'Ver site',
  },
  {
    id: 'dra-jessica',
    title: 'Dra. Jessica Daniela',
    client: 'Dentista em Varginha-MG',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Site institucional',
    summary: 'Site para consultório odontológico especializado em facetas e harmonização.',
    features: ['Páginas de tratamentos', 'Casos e antes/depois', 'Agendamento pelo WhatsApp'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2026',
    image: '/images/projetos/site-dra-jessica.jpg',
    imageAlt: 'Página inicial do site da Dra. Jessica Daniela',
    domain: 's-ite-clinica-jessica.vercel.app',
    liveUrl: 'https://s-ite-clinica-jessica.vercel.app',
    liveLabel: 'Ver site',
  },
  {
    id: 'dra-bianca',
    title: 'Dra. Bianca Pietrosante',
    client: 'Endodontista em São Bernardo do Campo-SP',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Landing page',
    summary: 'Landing page para dentista especialista em tratamento de canal.',
    features: ['Tratamentos e avaliações', 'Localização do consultório', 'Agendamento pelo WhatsApp'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2026',
    image: '/images/projetos/site-dra-bianca.jpg',
    imageAlt: 'Página inicial do site da Dra. Bianca Pietrosante',
    domain: 'site-dra-bianca.vercel.app',
    liveUrl: 'https://site-dra-bianca.vercel.app',
    liveLabel: 'Ver site',
  },
  {
    id: 'andrea-malta',
    title: 'Andréa Malta',
    client: 'Nutricionista em Campinas-SP',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Site institucional',
    summary: 'Site para nutricionista com atendimento presencial e online.',
    features: ['Apresentação dos atendimentos', 'Agendamento de avaliação'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2026',
    image: '/images/projetos/site-dra-andrea.jpg',
    imageAlt: 'Página inicial do site da nutricionista Andréa Malta',
    domain: 'dra-andrea-malta.vercel.app',
    liveUrl: 'https://dra-andrea-malta.vercel.app',
    liveLabel: 'Ver site',
  },

  /* ------------------------------------------------------------------
   * MODELOS — não aparecem no site. Para usar: copie para cima,
   * descomente e preencha.
   * ------------------------------------------------------------------
  {
    id: 'nome-do-site',
    title: 'Nome do cliente',
    client: 'Tipo de negócio em Cidade-UF',
    role: 'Desenvolvimento do site',
    category: 'web',
    label: 'Site institucional',
    summary: 'Uma frase sobre o projeto.',
    goal: 'Qual problema o site resolve.',
    features: ['Funcionalidade 1', 'Funcionalidade 2'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2026',
    image: '/images/projetos/nome-do-site.jpg',
    imageAlt: 'Página inicial do site X',
    domain: 'exemplo.com.br',
    liveUrl: 'https://exemplo.com.br',
    liveLabel: 'Ver site',
  },
  {
    id: 'nome-do-sistema',
    title: 'Nome do sistema',
    client: 'Para quem é',
    role: 'Desenvolvimento do site',
    category: 'sistemas',
    label: 'Desenvolvimento de Software',
    summary: 'O que o sistema faz, em uma frase.',
    problem: 'Que problema ele resolve.',
    features: ['Funcionalidade 1'],
    tech: ['C#', '.NET'],
    status: 'Concluído',
    year: '2026',
    image: '/images/projetos/nome-do-sistema.jpg',
    imageAlt: 'Tela do sistema X',
    codeUrl: 'https://github.com/dAwiaz-dot/...',
  },
  */
]

export const visibleProjects = projects.filter((p) => !p.hidden)
export const featuredProject = visibleProjects.find((p) => p.featured)

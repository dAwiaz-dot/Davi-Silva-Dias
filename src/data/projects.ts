/**
 * PROJETOS
 * Para adicionar um projeto: copie um dos modelos comentados no fim do arquivo,
 * cole dentro da lista `projects` e edite. Nada mais precisa mudar.
 *
 * Imagens: /public/images/projetos/ (prefira .jpg/.webp com ~1200x750).
 * Galeria: lista de imagens que aparecem no case do projeto.
 * Campo vazio ou ausente = não aparece no site.
 */
export type Category = 'sistemas' | 'sites' | 'trafego'

export const categoryLabels: Record<Category, string> = {
  sistemas: 'Sistemas',
  sites: 'Sites',
  trafego: 'Tráfego & Marketing',
}

export interface GalleryImage {
  src: string
  alt: string
  /** 'square' para criativos 1:1, 'wide' para telas. Padrão: 'wide'. */
  shape?: 'square' | 'wide'
}

export interface Project {
  id: string
  /** Nome simples do projeto/cliente. */
  title: string
  /** Linha curta abaixo do nome (tipo de negócio, cidade). */
  client: string
  categories: Category[]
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
  tech: string[]
  status?: string
  year?: string
  image: string
  imageAlt: string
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
    title: 'Nana Modas',
    client: 'Nana Modas · loja de roupas da família',
    role: 'Desenvolvimento e manutenção do sistema',
    categories: ['sistemas'],
    label: 'Desenvolvimento de Software',
    summary: 'Sistema de gestão desenvolvido para a operação do dia a dia de uma loja de roupas.',
    description:
      'Sistema de gestão desenvolvido para a Nana Modas, loja de roupas da minha família. O próprio sistema serve as páginas web da loja, e sigo mantendo e evoluindo o projeto.',
    problem: 'A loja precisava modernizar a gestão e o atendimento aos clientes.',
    features: [
      'Páginas web servidas pelo próprio sistema (.NET / wwwroot)',
      'Impressão de etiquetas de produtos em impressora térmica ESC/POS de 58 mm via USB',
      'Atendimento automatizado aos clientes pelo WhatsApp',
      // TODO: adicionar outras funcionalidades
    ],
    tech: ['C#', '.NET', 'HTML', 'CSS', 'JavaScript', 'Git/GitHub', 'ESC/POS'],
    status: 'Em uso na loja · em evolução',
    year: '2026',
    image: '/images/projetos/programa-loja.jpg',
    imageAlt: 'Loja online da Nana Modas, servida pelo sistema da loja',
    domain: 'nanamodas.com.br',
    gallery: [], // TODO: prints do painel do sistema
    liveUrl: 'https://www.nanamodas.com.br',
    liveLabel: 'Ver loja online',
    codeUrl: '', // opcional
    featured: true,
  },
  {
    id: 'dr-gutto',
    title: 'Dr. Gutto',
    client: 'Cirurgião-dentista em Alfenas-MG',
    role: 'Site, criativos e gestão dos anúncios',
    categories: ['sites', 'trafego'],
    label: 'Site · Tráfego Pago & Anúncios',
    summary: 'Site institucional da clínica e campanhas de anúncios para levar pacientes até o agendamento.',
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
    categories: ['sites'],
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
    categories: ['sites'],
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
    categories: ['sites'],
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
    categories: ['sites'],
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
    categories: ['sites'],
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
    categories: ['sites'],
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
    categories: ['sistemas'],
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
export const gridProjects = visibleProjects.filter((p) => !p.featured)

/** Linha "Negócios com os quais já trabalhei" (somente texto). */
export const clients = ['Nana Modas', 'Dr. Gutto', 'Du Bebidas', 'Mac Climatização', 'Dra. Jessica Daniela', 'Dra. Bianca Pietrosante', 'Andréa Malta']

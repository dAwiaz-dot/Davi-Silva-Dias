/**
 * PERFIL
 * Nome, textos de apresentação, foto, currículo e localização.
 * Contatos e redes ficam em socials.ts.
 */
export const profile = {
  name: 'Davi Silva Dias',
  firstName: 'Davi',
  role: 'Estudante de Ciência da Computação | Desenvolvedor de Software em Formação',
  /** Versão curta (rodapé, selos). */
  roleShort: 'Estudante de Ciência da Computação',
  city: 'Alfenas, MG',
  country: 'Brasil',

  /** Selo no topo da primeira tela. Vazio = some. */
  availability: '',

  /** Foto vertical da primeira tela. Vazio = monograma "DS" no lugar. */
  photo: '/images/davi.jpg',
  photoSmall: '/images/davi-480.jpg',
  /** Foto da seção "Sobre" (pode ser horizontal). Vazio = usa a mesma de cima. */
  photoAbout: '/images/davi-escritorio.jpg',
  /** Ponto da foto que fica sempre visível no recorte (CSS object-position). */
  photoFocus: 'center 22%',
  photoAboutFocus: '24% center',

  /**
   * CURRÍCULO — coloque o PDF em /public/curriculo.pdf e preencha:
   *   resume: '/curriculo.pdf'
   * Enquanto estiver vazio, os botões "Baixar currículo" / "Ver currículo" ficam escondidos.
   */
  resume: '/curriculo.pdf',

  /** Primeira tela */
  headline: 'Transformando conhecimento em soluções reais.',
  description: 'Estudante do 3º semestre de Ciência da Computação na Unifenas, com experiência prática em desenvolvimento web, programação e criação de soluções digitais para pequenos negócios. Busco aprimorar meus conhecimentos por meio de projetos reais e novos desafios.',

  /** Provas rápidas abaixo dos botões (somente fatos). */
  highlights: ['3º semestre de Ciência da Computação', 'Sistema em C# em uso numa loja', 'Sites desenvolvidos para clientes reais'],

  /** Seção "Sobre mim" */
  about: [
    'Sou Davi Silva Dias, de Alfenas-MG. Na faculdade, estudo programação e desenvolvimento de software e aplico o que aprendo em sites e aplicações web para pequenos negócios.',
    'Desenvolvi e mantenho o sistema de gestão da loja de roupas da minha família, em C# e .NET. Também fiz sites para clínicas, comércios e prestadores de serviços, com soluções que vão de agendamento a pedidos online.',
    'Hoje estudo programação orientada a objetos, bancos de dados e tecnologias web para entender melhor como projetar e manter esses sistemas.',
    'Utilizo ferramentas de inteligência artificial como apoio aos estudos, à pesquisa técnica, à documentação e ao desenvolvimento de projetos, buscando compreender, revisar e validar as soluções implementadas.',
  ],
}

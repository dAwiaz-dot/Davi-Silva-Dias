/**
 * PERFIL
 * Nome, textos de apresentação, foto, currículo e localização.
 * Contatos e redes ficam em socials.ts.
 */
export const profile = {
  name: 'Davi Silva Dias',
  firstName: 'Davi',
  role: 'Estudante de Ciência da Computação | Desenvolvimento de Software',
  /** Versão curta (rodapé, selos). */
  roleShort: 'Estudante de Ciência da Computação',
  city: 'Alfenas, MG',
  country: 'Brasil',

  /** Selo no topo da primeira tela. Vazio = some. */
  availability: 'Aberto a oportunidades de estágio',

  /** Foto vertical da primeira tela. Vazio = monograma "DS" no lugar. */
  photo: '/images/davi.jpg',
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
  description: 'Construo projetos e soluções digitais enquanto desenvolvo minhas habilidades em programação e desenvolvimento de software.',

  /** Provas rápidas abaixo dos botões (somente fatos). */
  highlights: ['3º semestre de Ciência da Computação', 'Sistema em C# em uso numa loja', 'Sites desenvolvidos para clientes reais'],

  /** Seção "Sobre mim" */
  about: [
    'Sou o Davi, de Alfenas-MG, e estou no 3º semestre de Ciência da Computação na Unifenas. O que me puxa para a área é o desenvolvimento de software: pegar um problema real e transformar em algo que funciona.',
    'Boa parte do que sei veio da prática. Desenvolvi e mantenho o sistema de gestão da loja da minha família, em C# / .NET, e fiz sites para clínicas, comércio local e prestadores de serviço.',
    'Hoje estou aprofundando os fundamentos de programação, principalmente em C#, e uso ferramentas de IA como apoio no dia a dia para estudar, testar ideias e desenvolver com mais agilidade.',
  ],

  /** Números da seção Sobre — só dados reais. `value` vazio esconde o item. */
  stats: [
    { value: '3º', label: 'semestre de Ciência da Computação' },
    { value: '1', label: 'sistema em C# em uso numa loja' },
  ],

  facts: [
    { label: 'Formação', value: 'Ciência da Computação · Unifenas' },
    { label: 'Base', value: 'Alfenas, MG' },
    { label: 'Foco', value: 'Desenvolvimento de software' },
  ],
}

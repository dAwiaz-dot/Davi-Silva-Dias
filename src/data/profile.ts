/**
 * PERFIL
 * Nome, textos de apresentação, foto e localização.
 * Contatos e redes ficam em socials.ts.
 */
export const profile = {
  name: 'Davi Silva Dias',
  firstName: 'Davi',
  role: 'Desenvolvedor Web & Soluções Digitais',
  city: 'Alfenas, MG',
  country: 'Brasil',

  /** Foto vertical (ex.: 900x1125). Coloque em /public/images/ e troque para '/images/davi.jpg'.
   *  Vazio = monograma "DS" no lugar. */
  photo: '', // TODO: preencher

  /** Primeira tela */
  headline: 'Transformo ideias em sites, sistemas e soluções digitais.',
  description:
    'Desenvolvo sites, sistemas e aplicações web para empresas — e cuido do marketing digital e do tráfego pago que levam clientes até eles.',

  /** Provas rápidas abaixo dos botões (somente fatos). */
  highlights: ['15 sites entregues para clientes', 'Sistema próprio em uso numa loja', 'Tráfego pago para negócios locais'],

  /** Seção "Um pouco sobre mim" */
  about: [
    'Sou o Davi, de Alfenas-MG, estudante de Ciência da Computação. Me interesso por tecnologia, desenvolvimento web e programação — e principalmente por usar isso para resolver problemas reais de negócio.',
    'Já desenvolvi projetos próprios e trabalhos para empresas: sites para clínicas, comércio local e prestadores de serviço, um sistema de gestão que roda na loja da minha família e campanhas de anúncios para negócios locais.',
    'Trabalho do código ao marketing. Uso ferramentas de inteligência artificial no processo para entregar com mais agilidade, sem abrir mão do cuidado com cada detalhe.',
  ],

  facts: [
    { label: 'Formação', value: 'Ciência da Computação · Unifenas' },
    { label: 'Base', value: 'Alfenas, MG' },
    { label: 'Atuação', value: 'Sites, sistemas e tráfego pago' },
  ],
}

/**
 * INFORMAÇÕES PESSOAIS E LINKS
 * Tudo que é seu (nome, textos, foto, contatos) fica aqui.
 * Campo vazio ('') = item escondido no site publicado.
 */
export const profile = {
  name: 'Davi Silva Dias',
  firstName: 'Davi',
  role: 'Desenvolvedor Web & Soluções Digitais',

  country: 'Brasil',
  city: 'Alfenas, MG',

  /** Foto: coloque em /public/images/davi.jpg e troque para '/images/davi.jpg'.
   *  Vazio = placeholder com as iniciais "DS". */
  photo: '', // TODO: preencher

  heroDescription:
    'Crio sites, sistemas e materiais digitais para negócios reais — e cuido do marketing que leva tudo isso até o cliente: anúncios, tráfego pago e páginas de vendas.',

  about: [
    'Sou o Davi, estudante de Ciência da Computação. Atendo clientes reais, principalmente negócios locais e profissionais liberais — da área odontológica, do marketing digital e do varejo de moda.',
    'Meu trabalho vai do código até o marketing: crio sistemas e sites — já fiz sites para empresas como freelancer —, cuido de anúncios e tráfego pago, e produzo materiais digitais como ebooks e páginas de vendas.',
    'Gosto de resolver problemas práticos de negócio com tecnologia — controle de estoque, impressão de etiquetas, atendimento automatizado. E uso ferramentas de inteligência artificial no processo, como na criação de ebooks e em automações, para entregar com mais velocidade e qualidade.',
  ],

  /** Áreas exibidas em destaque na seção "Sobre". */
  focusAreas: [
    'Sites e landing pages',
    'Sistemas para pequenos negócios',
    'Tráfego pago e anúncios',
    'Copy e páginas de vendas',
    'Ebooks e materiais digitais',
    'Automação com IA',
  ],

  contact: {
    /** Só números, com DDI e DDD. Ex.: '5535999999999' */
    whatsapp: '5535998731086',
    whatsappMessage: 'Olá, Davi! Vi seu portfólio e quero conversar sobre um projeto.',
    email: 'davl.diassocial@gmail.com',
    instagram: 'https://instagram.com/davl_sllva',
    github: 'https://github.com/dAwiaz-dot',
    linkedin: 'https://www.linkedin.com/in/davi-silva-dias-6b5a16394/',
  },
}

/** Texto de localização: "Cidade, Brasil" ou só "Brasil". */
export const locationLabel = [profile.city, profile.country].filter(Boolean).join(' · ')

export const whatsappUrl = (message = profile.contact.whatsappMessage) =>
  profile.contact.whatsapp
    ? `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(message)}`
    : ''

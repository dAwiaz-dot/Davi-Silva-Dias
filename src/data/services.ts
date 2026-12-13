import type { IconName } from '../components/ui/Icon'

export interface Service {
  title: string
  description: string
  icon: IconName
}

export const services: Service[] = [
  {
    title: 'Criação de Sites',
    description: 'Sites institucionais rápidos, bem resolvidos no celular e fáceis de encontrar no Google.',
    icon: 'globe',
  },
  {
    title: 'Landing Pages',
    description: 'Páginas com um objetivo só: transformar visita em contato, com chamada clara para o WhatsApp.',
    icon: 'target',
  },
  {
    title: 'Desenvolvimento Web',
    description: 'Aplicações e páginas web feitas sob medida, com código organizado e fácil de manter.',
    icon: 'code',
  },
  {
    title: 'Sistemas sob Medida',
    description: 'Sistemas para pequenos negócios, como gestão de loja, controle de estoque e impressão de etiquetas.',
    icon: 'box',
  },
  {
    title: 'Gestão de Tráfego Pago',
    description: 'Copy, criativos, publicação e acompanhamento de campanhas.',
    icon: 'chart',
  },
  {
    title: 'Marketing Digital',
    description: 'Materiais de divulgação, comunicação com clientes e estratégia para manter a marca presente.',
    icon: 'megaphone',
  },
  {
    title: 'Copy para Páginas de Vendas',
    description: 'Textos persuasivos para páginas, anúncios e redes sociais.',
    icon: 'pen',
  },
  {
    title: 'Ebooks e Materiais Digitais',
    description: 'Ebooks profissionais e materiais de venda com design premium.',
    icon: 'book',
  },
  {
    title: 'Automação com IA',
    description: 'Atendimento e processos automatizados, por exemplo no WhatsApp.',
    icon: 'bot',
  },
  {
    title: 'Soluções Digitais',
    description: 'Site, sistema e divulgação trabalhando juntos para o mesmo objetivo do negócio.',
    icon: 'spark',
  },
]

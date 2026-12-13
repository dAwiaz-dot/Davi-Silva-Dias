import type { IconName } from '../components/ui/Icon'

/** SEÇÃO "O QUE EU FAÇO" */
export interface Service {
  title: string
  description: string
  icon: IconName
  /** Exemplos concretos do que entra no serviço. */
  items: string[]
}

export const services: Service[] = [
  {
    title: 'Desenvolvimento Web',
    description: 'Criação de sites modernos, responsivos e personalizados.',
    icon: 'globe',
    items: ['Sites institucionais', 'Landing pages', 'Pedidos online'],
  },
  {
    title: 'Sistemas & Aplicações',
    description: 'Desenvolvimento de sistemas e soluções digitais de acordo com as necessidades do projeto.',
    icon: 'box',
    items: ['Gestão de loja', 'Controle de estoque', 'Automação no WhatsApp'],
  },
  {
    title: 'Marketing Digital',
    description: 'Criação de estratégias e materiais para fortalecer a presença digital de empresas.',
    icon: 'megaphone',
    items: ['Redes sociais', 'Criativos', 'Copy para páginas de vendas'],
  },
  {
    title: 'Tráfego Pago',
    description: 'Criação, configuração e gerenciamento de campanhas de anúncios.',
    icon: 'chart',
    items: ['Meta Ads', 'Google Ads', 'Acompanhamento de campanhas'],
  },
]

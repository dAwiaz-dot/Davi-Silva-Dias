import type { IconName } from '../components/ui/Icon'

/**
 * CONTATOS E REDES
 * Campo vazio ('') = item escondido no site.
 */
export const contact = {
  /** Só números, com DDI e DDD. Ex.: '5535999999999' */
  whatsapp: '5535998731086',
  whatsappMessage: 'Olá, Davi! Vi seu portfólio e quero conversar sobre um projeto.',
  email: 'davl.diassocial@gmail.com',
  instagram: 'https://instagram.com/davl_sllva',
  linkedin: 'https://www.linkedin.com/in/davi-silva-dias-6b5a16394/',
  github: 'https://github.com/dAwiaz-dot',
}

export const whatsappUrl = (message = contact.whatsappMessage) =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}` : ''

export type SocialKey = 'whatsapp' | 'email' | 'instagram' | 'linkedin' | 'github'

export interface SocialLink {
  key: SocialKey
  label: string
  href: string
  icon: IconName
  /** Texto exibido no card de contato. */
  display: string
}

const handle = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '').replace(/^instagram\.com\//, '@')

/** Lista só os contatos preenchidos, na ordem pedida. */
export function getSocials(keys: SocialKey[] = ['whatsapp', 'email', 'instagram', 'linkedin', 'github']): SocialLink[] {
  const all: Record<SocialKey, SocialLink | null> = {
    whatsapp: contact.whatsapp
      ? { key: 'whatsapp', label: 'WhatsApp', href: whatsappUrl(), icon: 'whatsapp', display: 'Resposta mais rápida' }
      : null,
    email: contact.email
      ? { key: 'email', label: 'E-mail', href: `mailto:${contact.email}`, icon: 'mail', display: contact.email }
      : null,
    instagram: contact.instagram
      ? { key: 'instagram', label: 'Instagram', href: contact.instagram, icon: 'instagram', display: handle(contact.instagram) }
      : null,
    linkedin: contact.linkedin
      ? { key: 'linkedin', label: 'LinkedIn', href: contact.linkedin, icon: 'linkedin', display: 'Davi Silva Dias' }
      : null,
    github: contact.github
      ? { key: 'github', label: 'GitHub', href: contact.github, icon: 'github', display: handle(contact.github) }
      : null,
  }
  return keys.map((k) => all[k]).filter((s): s is SocialLink => s !== null)
}

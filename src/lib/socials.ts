import { profile, whatsappUrl } from '../data/profile'
import type { IconName } from '../components/ui/Icon'

export interface SocialLink {
  label: string
  href: string
  icon: IconName
  /** Texto exibido no card de contato. */
  display: string
}

const handle = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

/** Lista só os contatos preenchidos em src/data/profile.ts */
export function getSocials(): SocialLink[] {
  const c = profile.contact
  const all: (SocialLink | null)[] = [
    c.whatsapp ? { label: 'WhatsApp', href: whatsappUrl(), icon: 'whatsapp', display: 'Conversar agora' } : null,
    c.email ? { label: 'E-mail', href: `mailto:${c.email}`, icon: 'mail', display: c.email } : null,
    c.instagram ? { label: 'Instagram', href: c.instagram, icon: 'instagram', display: handle(c.instagram) } : null,
    c.linkedin ? { label: 'LinkedIn', href: c.linkedin, icon: 'linkedin', display: handle(c.linkedin) } : null,
    c.github ? { label: 'GitHub', href: c.github, icon: 'github', display: handle(c.github) } : null,
  ]
  return all.filter((s): s is SocialLink => s !== null)
}

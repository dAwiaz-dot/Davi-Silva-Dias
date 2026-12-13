import Icon from '../ui/Icon'
import { whatsappUrl } from '../../data/profile'

/** Botão flutuante. Só aparece se o WhatsApp estiver preenchido em profile.ts */
export default function WhatsAppFloat() {
  const href = whatsappUrl()
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-105"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  )
}

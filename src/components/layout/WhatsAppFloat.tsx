import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import { whatsappUrl } from '../../data/socials'

/** Botão flutuante. Só aparece se o WhatsApp estiver preenchido em socials.ts,
 *  e se esconde quando a seção de contato (que já tem o botão) está na tela. */
export default function WhatsAppFloat() {
  const href = whatsappUrl()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = document.getElementById('contato')
    if (!el) return
    const observer = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      tabIndex={hidden ? -1 : 0}
      className={`fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/40 transition-all duration-300 hover:scale-105 ${
        hidden ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
      }`}
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  )
}

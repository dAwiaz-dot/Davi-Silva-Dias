import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import { profile } from '../../data/profile'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#trajetoria', label: 'Trajetória' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Principal"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5 ${
          scrolled || open ? 'glass shadow-2xl shadow-black/40' : 'border border-transparent'
        }`}
      >
        <a href="#inicio" className="flex items-center gap-2.5 font-display text-sm font-semibold text-zinc-50">
          <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-xs">
            DS
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-zinc-400 transition-colors hover:text-zinc-50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="hidden rounded-full bg-zinc-50 px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-white md:inline-flex"
        >
          Contato
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="grid size-10 place-items-center rounded-xl text-zinc-200 md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </nav>

      {/* Menu mobile: tela cheia, links grandes e fáceis de tocar */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-3 top-[4.75rem] bottom-3 rounded-2xl glass bg-ink-950/90 p-6 transition-all duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {[...links, { href: '#contato', label: 'Contato' }].map((l, i) => (
            <li key={l.href} className="border-b border-white/5">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="flex items-center justify-between py-5 font-display text-2xl text-zinc-100"
              >
                {l.label}
                <span className="font-mono text-xs text-zinc-600">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

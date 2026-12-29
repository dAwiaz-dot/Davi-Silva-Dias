import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import { profile } from '../../data/profile'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre mim' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#formacao', label: 'Formação' },
  { href: '#contato', label: 'Contato' },
]

/** Descobre qual seção está na tela para destacar o link certo. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = links.map((link) => link.href.slice(1))

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Principal"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 transition-all duration-500 sm:px-4 ${
          scrolled || open ? 'glass bg-ink-950/60 shadow-2xl shadow-black/40' : 'border border-transparent'
        }`}
      >
        <a href="#inicio" aria-label={`${profile.name}, início`} className="flex items-center gap-2.5 font-display text-sm font-semibold text-zinc-50">
          <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-xs">DS</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                    isActive ? 'bg-white/[0.06] text-zinc-50' : 'text-zinc-400 hover:text-zinc-50'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="grid size-11 place-items-center rounded-xl text-zinc-200 md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>

        {/* Os mesmos destinos do menu desktop. */}
        <div
          id="menu-mobile"
          data-open={open}
          onBlur={(event) => {
            if (event.relatedTarget !== menuButton.current && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
          }}
          className={`glass fixed inset-x-3 top-[4.75rem] max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl bg-ink-950/95 p-4 transition-all duration-300 md:hidden ${
            open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-white/5 last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  aria-current={active === link.href.slice(1) ? 'location' : undefined}
                  className="block rounded-lg px-2 py-4 font-display text-xl text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

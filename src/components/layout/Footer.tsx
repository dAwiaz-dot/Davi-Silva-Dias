import Icon from '../ui/Icon'
import { profile } from '../../data/profile'
import { getSocials } from '../../lib/socials'

export default function Footer() {
  const socials = getSocials()
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-semibold text-zinc-50">{profile.name}</p>
          <p className="mt-1 text-sm">{profile.role}</p>
        </div>

        {socials.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-50"
                >
                  <Icon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="container-page mt-10 flex flex-col gap-2 text-xs text-zinc-600 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.</p>
        <a href="#inicio" className="transition-colors hover:text-zinc-300">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}

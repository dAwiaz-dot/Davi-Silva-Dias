import Icon from './Icon'
import { getSocials, type SocialKey } from '../../data/socials'

interface Props {
  keys?: SocialKey[]
  className?: string
}

/** Fileira de ícones de redes (só as preenchidas em socials.ts). */
export default function SocialIcons({ keys, className = '' }: Props) {
  const socials = getSocials(keys)
  if (socials.length === 0) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target={s.key === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={s.label}
            className="grid size-11 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-zinc-50"
          >
            <Icon name={s.icon} className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}

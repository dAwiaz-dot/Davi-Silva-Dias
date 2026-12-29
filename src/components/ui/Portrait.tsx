import { profile } from '../../data/profile'

/** Foto vertical do Davi. Sem foto definida, mostra um monograma elegante. */
interface Props {
  className?: string
  priority?: boolean
  /** Outra foto (padrão: profile.photo). */
  src?: string
  /** CSS object-position do recorte. */
  focus?: string
}

export default function Portrait({ className = '', priority = false, src = profile.photo, focus = profile.photoFocus }: Props) {
  const responsivePhoto = src === profile.photo && profile.photoSmall

  return (
    <div className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-800 ${className}`}>
      {src ? (
        <img
          src={src}
          srcSet={responsivePhoto ? `${profile.photoSmall} 480w, ${src} 900w` : undefined}
          sizes={responsivePhoto ? '(min-width: 1024px) 420px, (min-width: 400px) 352px, calc(100vw - 40px)' : undefined}
          alt={`Foto de ${profile.name}`}
          width={900}
          height={1125}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          style={{ objectPosition: focus }}
          className="size-full object-cover"
        />
      ) : (
        <div className="relative grid size-full place-items-center bg-gradient-to-b from-ink-700 to-ink-900" role="img" aria-label="Espaço para a foto de Davi Silva Dias">
          <div className="hero-grid absolute inset-0 opacity-70" aria-hidden="true" />
          <span className="relative font-display text-8xl font-semibold tracking-tight text-zinc-700" aria-hidden="true">
            DS
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/70 to-transparent" />
    </div>
  )
}

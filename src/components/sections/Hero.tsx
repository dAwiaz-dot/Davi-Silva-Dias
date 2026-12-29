import { useEffect, useRef, type CSSProperties } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Portrait from '../ui/Portrait'
import { getSocials } from '../../data/socials'
import { profile } from '../../data/profile'

const d = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

/** Parallax bem sutil no fundo (desligado no celular e para quem prefere menos movimento). */
function useParallax(factor: number) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(0, ${window.scrollY * factor}px, 0)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [factor])
  return ref
}

export default function Hero() {
  const bg = useParallax(0.18)
  const socials = getSocials(['github', 'linkedin'])

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-40 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div ref={bg} className="absolute inset-0 will-change-transform">
          <div className="hero-grid absolute inset-0" />
          <div className="animate-drift absolute -top-48 left-[10%] size-[40rem] rounded-full bg-accent/[0.09] blur-[130px]" />
          <div className="animate-drift-slow absolute top-1/3 -right-40 size-[34rem] rounded-full bg-zinc-300/[0.06] blur-[130px]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
        <div>
          {profile.availability && (
            <p className="animate-fade-up glass mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-xs text-zinc-300" style={d(0)}>
              <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </p>
          )}

          <p className="animate-fade-up mb-2 font-display text-2xl font-semibold text-zinc-50 sm:text-3xl" style={d(80)}>
            {profile.name}
          </p>
          <p className="animate-fade-up mb-5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base" style={d(120)}>
            {profile.role}
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up max-w-[16ch] text-[clamp(2.35rem,5.3vw,4.2rem)] font-semibold leading-[1.04] text-zinc-50"
            style={d(160)}
          >
            {profile.headline}
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={d(240)}>
            {profile.description}
          </p>

          <div className="animate-fade-up mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap" style={d(320)}>
            <Button href="#projetos" className="min-w-0 text-center max-sm:px-2 lg:px-4">
              Ver meus projetos
              <Icon name="arrowRight" className="hidden size-4 shrink-0 sm:block" />
            </Button>
            {profile.resume && (
              <Button href={profile.resume} download variant="ghost" className="min-w-0 text-center max-sm:px-2 lg:px-4">
                <Icon name="arrowDown" className="size-4 shrink-0" />
                Baixar currículo
              </Button>
            )}
            {socials.map((social) => (
              <Button key={social.key} href={social.href} variant="ghost" className="min-w-0 text-center max-sm:px-2 lg:px-4">
                <Icon name={social.icon} className="size-4" />
                {social.label}
              </Button>
            ))}
          </div>

          <ul className="animate-fade-up mt-12 grid gap-3 border-t border-white/5 pt-8 sm:grid-cols-3" style={d(440)}>
            {profile.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Foto com selos */}
        <div className="animate-fade-up relative mx-auto w-full max-w-[22rem] lg:max-w-none" style={d(300)}>
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-b from-accent/15 via-transparent to-transparent blur-2xl" />
          <Portrait priority className="relative" />
          <span className="animate-float glass absolute left-5 top-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-100">
            <Icon name="code" className="size-4 text-accent" /> C# · .NET
          </span>
          <span className="animate-float-late glass absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-100">
            <Icon name="book" className="size-4 text-accent" /> Unifenas
          </span>
          <span className="glass absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-200">
            <Icon name="pin" className="size-3.5 text-accent" /> {profile.city}
          </span>
        </div>
      </div>
    </section>
  )
}

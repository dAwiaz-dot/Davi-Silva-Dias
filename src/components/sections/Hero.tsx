import { useEffect, useRef, type CSSProperties } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Portrait from '../ui/Portrait'
import SocialIcons from '../ui/SocialIcons'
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
  const [first, ...rest] = profile.headline.split(' em ')
  const highlighted = rest.join(' em ')

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-32 pb-20 md:pt-40 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-28">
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
          <p className="animate-fade-up glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-xs text-zinc-300" style={d(0)}>
            <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.role}
          </p>

          <h1 id="hero-title" className="mt-8">
            <span className="animate-fade-up block font-display text-lg font-medium text-zinc-400 sm:text-xl" style={d(80)}>
              {profile.name}
            </span>
            <span
              className="animate-fade-up mt-3 block text-[2.6rem] font-semibold leading-[1.04] text-zinc-50 sm:text-6xl lg:text-[3.9rem] xl:text-[4.35rem]"
              style={d(160)}
            >
              {highlighted ? (
                <>
                  {first} em <span className="text-gradient">{highlighted}</span>
                </>
              ) : (
                profile.headline
              )}
            </span>
          </h1>

          <p className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed sm:text-lg" style={d(260)}>
            {profile.description}
          </p>

          <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(340)}>
            <Button href="#projetos">
              Ver meus projetos
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#contato" variant="ghost">
              Entrar em contato
            </Button>
            <SocialIcons keys={['github', 'instagram', 'linkedin']} className="justify-center sm:ml-3" />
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

        {/* Foto com selos flutuantes */}
        <div className="animate-fade-up relative mx-auto w-full max-w-[22rem] lg:max-w-none" style={d(300)}>
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-b from-accent/15 via-transparent to-transparent blur-2xl" />
          <Portrait priority className="relative" />
          <span className="animate-float glass absolute left-5 top-5 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-100 sm:inline-flex">
            <Icon name="code" className="size-4 text-accent" /> Sites & sistemas
          </span>
          <span className="animate-float-late glass absolute bottom-5 right-5 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-100 sm:inline-flex">
            <Icon name="chart" className="size-4 text-accent" /> Tráfego pago
          </span>
          <span className="glass absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-zinc-200">
            <Icon name="pin" className="size-3.5 text-accent" /> {profile.city}
          </span>
        </div>
      </div>
    </section>
  )
}

import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { profile } from '../../data/profile'

const tags = ['Sites', 'Landing pages', 'Sistemas', 'Tráfego pago', 'Marketing digital']

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* Fundo: grade + luzes suaves em movimento lento */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0" />
        <div className="animate-drift absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        <div className="animate-drift-slow absolute -bottom-40 -right-20 size-[30rem] rounded-full bg-zinc-400/10 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-page relative">
        <p
          className="animate-fade-up glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-xs text-zinc-300"
          style={{ '--delay': '0ms' } as React.CSSProperties}
        >
          <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Desenvolvimento web · Marketing digital
        </p>

        <h1
          id="hero-title"
          className="animate-fade-up text-gradient text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl"
          style={{ '--delay': '100ms' } as React.CSSProperties}
        >
          Olá, eu sou {profile.firstName}.
        </h1>

        <p
          className="animate-fade-up mt-5 font-display text-xl text-zinc-200 sm:text-3xl"
          style={{ '--delay': '200ms' } as React.CSSProperties}
        >
          {profile.role.split('&')[0]}
          <span className="text-accent">&amp;</span>
          {profile.role.split('&')[1]}
        </p>

        <p
          className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
          style={{ '--delay': '300ms' } as React.CSSProperties}
        >
          {profile.heroDescription}
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
          style={{ '--delay': '400ms' } as React.CSSProperties}
        >
          <Button href="#projetos">
            Ver meus projetos
            <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button href="#contato" variant="ghost">
            Entre em contato
          </Button>
        </div>

        <ul
          className="animate-fade-up mt-14 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-zinc-500"
          style={{ '--delay': '550ms' } as React.CSSProperties}
          aria-label="Áreas de atuação"
        >
          {tags.map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-zinc-600" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-zinc-600 transition-colors hover:text-zinc-300 sm:block"
      >
        <Icon name="arrowDown" className="size-5 animate-bounce" />
      </a>
    </section>
  )
}

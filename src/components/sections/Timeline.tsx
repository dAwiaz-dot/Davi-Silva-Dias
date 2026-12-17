import type { ReactNode } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { visibleAreas, visibleExperiences, type Area, type AreaIcon, type Experience } from '../../data/timeline'
import { visibleProjects } from '../../data/projects'

/* Ícones das frentes (traço, mesmo estilo do Icon do site). */
const glyphs: Record<AreaIcon, ReactNode> = {
  web: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18" /><path d="M10 13.5l-2 2 2 2M14 13.5l2 2-2 2" /></>,
  system: <><rect x="3" y="3" width="7.5" height="7.5" rx="1.8" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" /><path d="M17.25 14v6.5M14 17.25h6.5" /></>,
  marketing: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  automation: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><path d="M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2z" /></>,
  study: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" /></>,
  spark: <><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /></>,
}

function Glyph({ name }: { name: AreaIcon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      {glyphs[name]}
    </svg>
  )
}

function Tags({ tags, label }: { tags: string[]; label: string }) {
  if (!tags.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {tags.map((t) => (
        <li key={t} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-300">
          {t}
        </li>
      ))}
    </ul>
  )
}

function AreaCard({ area, index }: { area: Area; index: number }) {
  return (
    <Reveal delay={index * 60} className={`h-full ${area.wide ? 'md:col-span-2' : ''}`}>
      <article className="tj-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 sm:p-7">
        <span aria-hidden="true" className="tj-glow pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10 blur-3xl" />
        <div className="flex items-start justify-between gap-6">
          <span className="tj-icon grid size-11 place-items-center rounded-xl border border-white/10 bg-ink-950/60 text-accent">
            <Glyph name={area.icon} />
          </span>
          {area.stat && (
            <p className="text-right">
              <span className="block font-display text-4xl font-semibold leading-none tabular-nums text-zinc-50 sm:text-5xl">{area.stat.value}</span>
              <span className="mt-1.5 block text-xs text-zinc-400">{area.stat.label}</span>
            </p>
          )}
        </div>
        <h3 className="mt-6 text-xl font-semibold text-zinc-50">{area.title}</h3>
        <p className={`mt-2.5 text-sm leading-relaxed text-zinc-400 ${area.wide ? 'max-w-xl' : ''}`}>{area.description}</p>
        <div className="mt-auto pt-6">
          <Tags tags={area.tags} label={`Tecnologias e áreas de ${area.title}`} />
        </div>
      </article>
    </Reveal>
  )
}

/** Fecha as linhas do grid sem buraco: no desktop (6 colunas) e no tablet (2 colunas). */
function spanClass(i: number, n: number) {
  const rest = n % 3
  const lg = (rest === 2 && i < 2) || (rest === 1 && i < 4) ? 'lg:col-span-3' : 'lg:col-span-2'
  const sm = n % 2 === 1 && i === 0 ? 'sm:col-span-2' : ''
  return `${lg} ${sm}`
}

function ExperienceCard({ item, index, total }: { item: Experience; index: number; total: number }) {
  const project = item.projectId ? visibleProjects.find((p) => p.id === item.projectId) : undefined
  const href = project ? `#case/${project.id}` : item.url
  const external = !project && !!item.url

  return (
    <Reveal as="li" delay={(index % 3) * 60} className={`h-full ${spanClass(index, total)}`}>
      <article className="tj-card group relative flex h-full flex-col rounded-2xl border border-white/[0.07] bg-ink-900/40 p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="truncate text-zinc-400">{item.place || ' '}</span>
          {item.period && <span className="shrink-0 text-accent">{item.period}</span>}
        </div>
        <h4 className="mt-3 font-semibold text-zinc-100">{item.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <Tags tags={item.tags} label={`Áreas de ${item.title}`} />
          {href && (
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Ver projeto <Icon name={external ? 'arrowUpRight' : 'arrowRight'} className="size-3.5" />
              <span className="sr-only">: {item.title}</span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function Timeline() {
  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="trajetoria-title"
            eyebrow="Trajetória"
            title="O que venho construindo"
            description="Projetos para clientes, sistemas em uso e estudo andando juntos. O que aprendo vira projeto, e cada projeto puxa o próximo aprendizado."
          />
          <Reveal className="mb-10 lg:mb-12">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-400 sm:gap-3 sm:px-4 sm:text-[11px] sm:tracking-[0.16em]">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="animate-pulse-dot absolute inset-0 rounded-full bg-accent" />
              </span>
              Aprender <span className="text-zinc-600" aria-hidden="true">/</span> Construir <span className="text-zinc-600" aria-hidden="true">/</span> Evoluir
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleAreas.map((a, i) => (
            <AreaCard key={a.title} area={a} index={i} />
          ))}
        </div>

        {visibleExperiences.length > 0 && (
          <div className="mt-16">
            <Reveal className="mb-6 flex items-center gap-4">
              <h3 className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">Projetos e experiências</h3>
              <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {visibleExperiences.map((e, i) => (
                <ExperienceCard key={e.title} item={e} index={i} total={visibleExperiences.length} />
              ))}
            </ul>
          </div>
        )}

        <DevHint className="mt-8">Trajetória: edite src/data/timeline.ts (frentes em `areas`, coleção em `experiences`).</DevHint>
      </div>
    </section>
  )
}

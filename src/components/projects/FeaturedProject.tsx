import BrowserFrame from '../ui/BrowserFrame'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import { categoryLabels, type Project } from '../../data/projects'

interface Props {
  project: Project
  onOpen: (p: Project) => void
}

/** Bloco grande para o projeto em destaque (o sistema). */
export default function FeaturedProject({ project, onOpen }: Props) {
  return (
    <Reveal>
      <article className="group glass relative overflow-hidden rounded-[2rem] p-4 sm:p-6 lg:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-accent/[0.08] blur-[100px]" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <button type="button" onClick={() => onOpen(project)} tabIndex={-1} aria-label={`Abrir case: ${project.title}`} className="block text-left">
            <BrowserFrame src={project.image} alt={project.imageAlt} domain={project.domain} />
          </button>

          <div className="px-2 pb-2 sm:px-0 sm:pb-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              <Icon name="star" className="size-3.5" />
              {categoryLabels[project.category]}
            </p>
            <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">{project.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">
              {project.client}
            </p>
            <p className="mt-5 leading-relaxed">{project.description ?? project.summary}</p>

            <dl className="mt-7 grid gap-4 text-sm sm:grid-cols-2">
              {project.status && (
                <div className="rounded-2xl border border-white/5 bg-ink-950/40 p-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-zinc-100">
                    <span className="animate-pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {project.status}
                  </dd>
                </div>
              )}
              {project.role && (
                <div className="rounded-2xl border border-white/5 bg-ink-950/40 p-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">Meu papel</dt>
                  <dd className="mt-1.5 text-zinc-100">{project.role}</dd>
                </div>
              )}
              <div className="rounded-2xl border border-white/5 bg-ink-950/40 p-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">Tecnologias</dt>
                <dd className="mt-1.5 text-zinc-100">{project.tech.join(' · ')}</dd>
              </div>
            </dl>

            {project.problem && (
              <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">Problema · </span>
                {project.problem}
              </p>
            )}

            {project.features && project.features.length > 0 && (
              <ul className="mt-6 space-y-2.5 text-sm">
                {project.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
              >
                Ver case completo
                <Icon name="arrowRight" className="size-4" />
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm text-zinc-100 transition-colors hover:border-white/25"
                >
                  {project.liveLabel ?? 'Ver online'}
                  <Icon name="arrowUpRight" className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

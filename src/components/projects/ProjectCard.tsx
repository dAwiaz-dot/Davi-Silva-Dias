import Icon from '../ui/Icon'
import BrowserFrame from '../ui/BrowserFrame'
import Spotlight from '../ui/Spotlight'
import type { Project } from '../../data/projects'

interface Props {
  project: Project
  onOpen: (p: Project) => void
}

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <Spotlight as="article" className="group glass card-hover flex h-full flex-col rounded-[1.75rem] p-3 sm:p-4">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full rounded-2xl text-left"
        aria-label={`Abrir case: ${project.title}`}
        tabIndex={-1}
      >
        <BrowserFrame src={project.image} alt={project.imageAlt} domain={project.domain} />
      </button>

      <div className="flex flex-1 flex-col px-3 pt-6 pb-3 sm:px-4">
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-accent/90">{project.label}</span>
          {project.year && <span className="text-zinc-500">{project.year}</span>}
        </div>

        <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-zinc-400">Cliente: {project.client}</p>
        {project.role && (
          <p className="mt-3 text-sm text-zinc-300">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">Meu papel · </span>
            {project.role}
          </p>
        )}
        <p className="mt-4 text-[15px] leading-relaxed">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias e áreas">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-50 px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
          >
            Ver projeto
            <Icon name="arrowUpRight" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </Spotlight>
  )
}

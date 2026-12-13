import Icon from '../ui/Icon'
import ProjectCover from './ProjectCover'
import { categories, type Project } from '../../data/projects'

interface Props {
  project: Project
  onOpen: (p: Project) => void
}

export default function ProjectCard({ project, onOpen }: Props) {
  const category = categories.find((c) => c.id === project.category)?.label
  return (
    <article className={`group glass card-hover ${project.featured ? 'ring-1 ring-accent/20' : ''} flex h-full flex-col overflow-hidden rounded-3xl`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/5">
        <ProjectCover project={project} />
        {project.featured && (
          <span className="glass absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-zinc-100">
            <Icon name="star" className="size-3.5 text-accent" />
            Destaque
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-400">{category}</span>
          {project.status === 'em-andamento' && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 px-2.5 py-1 font-mono text-[11px] text-amber-200/80">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-amber-300" aria-hidden="true" />
              Em andamento
            </span>
          )}
          {project.year && <span className="ml-auto font-mono text-xs text-zinc-600">{project.year}</span>}
        </div>

        <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
        {project.client && <p className="mt-1 text-xs text-zinc-500">Cliente: {project.client}</p>}
        <p className="mt-2 text-sm leading-relaxed">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-400">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-50 px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
          >
            Ver projeto
            <Icon name="arrowUpRight" className="size-4" />
          </button>
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-5 text-sm text-zinc-200 transition-colors hover:border-white/25"
            >
              <Icon name="github" className="size-4" />
              Ver código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

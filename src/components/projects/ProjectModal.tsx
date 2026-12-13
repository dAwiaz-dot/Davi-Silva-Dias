import { useEffect, useRef } from 'react'
import Icon from '../ui/Icon'
import ProjectCover from './ProjectCover'
import { categories, type Project } from '../../data/projects'

interface Props {
  project: Project | null
  onClose: () => void
}

/** Detalhes completos do projeto, usando <dialog> nativo (foco e Esc acessíveis). */
export default function ProjectModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="modal-title"
      className="m-auto max-h-[92svh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-ink-900 p-0 text-zinc-400 shadow-2xl"
    >
      {project && (
        <div>
          <div className="relative aspect-[16/9] max-h-72 w-full overflow-hidden">
            <ProjectCover project={project} bare />
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="glass absolute right-4 top-4 grid size-10 place-items-center rounded-full text-zinc-100"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <div className="p-6 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              {categories.find((c) => c.id === project.category)?.label}
              {project.year && ` · ${project.year}`}
            </p>
            <h3 id="modal-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
              {project.title}
            </h3>
            {project.client && <p className="mt-2 text-sm text-zinc-300">Cliente: {project.client}</p>}
            {project.status === 'em-andamento' && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 px-3 py-1 font-mono text-xs text-amber-200/80">
                <span className="size-1.5 rounded-full bg-amber-300" aria-hidden="true" />
                Em andamento
              </p>
            )}
            <p className="mt-4 leading-relaxed">{project.description ?? project.summary}</p>

            {project.goal && (
              <div className="mt-8 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                <h4 className="font-mono text-xs font-normal uppercase tracking-[0.2em] text-accent">Objetivo</h4>
                <p className="mt-2 text-zinc-200">{project.goal}</p>
              </div>
            )}

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {project.features && project.features.length > 0 && (
                <div>
                  <h4 className="mb-3 text-sm font-medium">Principais funcionalidades</h4>
                  <ul className="space-y-2 text-sm">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h4 className="mb-3 text-sm font-medium">Tecnologias e ferramentas</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-zinc-300">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.inDevelopment && project.inDevelopment.length > 0 && (
              <div className="mt-8 rounded-2xl border border-dashed border-amber-300/20 p-5">
                <h4 className="font-mono text-xs font-normal uppercase tracking-[0.2em] text-amber-200/80">Em desenvolvimento</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {project.inDevelopment.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.results && project.results.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-3 text-sm font-medium">Resultados</h4>
                <ul className="space-y-2 text-sm">
                  {project.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            {(project.liveUrl || project.codeUrl || project.instagramUrl) && (
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-medium text-ink-950 hover:bg-white"
                  >
                    {project.liveLabel ?? 'Acessar projeto'}
                    <Icon name="arrowUpRight" className="size-4" />
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm text-zinc-100 hover:border-white/25"
                  >
                    <Icon name="github" className="size-4" />
                    Ver código
                  </a>
                )}
                {project.instagramUrl && (
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm text-zinc-100 hover:border-white/25"
                  >
                    <Icon name="instagram" className="size-4" />
                    Instagram do cliente
                  </a>
                )}
              </div>
            )}
            {project.liveNote && project.liveUrl && <p className="mt-3 text-xs text-zinc-500">{project.liveNote}</p>}
          </div>
        </div>
      )}
    </dialog>
  )
}

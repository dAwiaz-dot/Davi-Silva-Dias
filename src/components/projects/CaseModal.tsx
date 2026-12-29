import { useEffect, useRef, type ReactNode } from 'react'
import BrowserFrame from '../ui/BrowserFrame'
import Icon from '../ui/Icon'
import { categoryLabels, type Project } from '../../data/projects'

interface Props {
  project: Project | null
  onClose: () => void
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/5 py-8">
      <h3 className="mb-4 font-mono text-xs font-normal uppercase tracking-[0.2em] text-zinc-400">{title}</h3>
      {children}
    </section>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((f) => (
        <li key={f} className="flex gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-zinc-200">
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
          {f}
        </li>
      ))}
    </ul>
  )
}

/** Página de case do projeto, em <dialog> nativo (foco, Esc e leitor de tela). */
export default function CaseModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }
    if (!project && dialog.open) dialog.close()
  }, [project])

  const p = project
  const meta = p
    ? [
        { label: 'Categoria', value: categoryLabels[p.category] },
        { label: 'Cliente', value: p.client },
        p.role ? { label: 'Meu papel', value: p.role } : null,
        p.year ? { label: 'Ano', value: p.year } : null,
        p.status ? { label: 'Status', value: p.status } : null,
      ].filter((m): m is { label: string; value: string } => m !== null)
    : []

  return (
    <dialog
      ref={ref}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="case-title"
      className="m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-ink-950 p-0 text-zinc-400 sm:m-auto sm:h-auto sm:max-h-[92svh] sm:w-[calc(100%-2rem)] sm:max-w-4xl sm:rounded-[2rem] sm:border sm:border-white/10 sm:bg-ink-900"
    >
      {p && (
        <article>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-ink-950/80 px-5 py-3 backdrop-blur-xl sm:bg-ink-900/80 sm:px-8">
            <span className="min-w-0 truncate pr-4 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Case · {p.label}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar case"
              autoFocus
              className="grid size-10 place-items-center rounded-full border border-white/10 text-zinc-200 transition-colors hover:border-white/25"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <div className="px-5 pt-8 pb-10 sm:px-10">
            <h2 id="case-title" className="text-3xl font-semibold sm:text-5xl">
              {p.title}
            </h2>
            <p className="mt-3 text-zinc-400">{p.client}</p>

            <figure className="mt-8">
              <BrowserFrame src={p.image} alt={p.imageAlt} domain={p.domain} priority />
              {p.imageCaption && <figcaption className="mt-2 text-sm text-zinc-400">{p.imageCaption}</figcaption>}
            </figure>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 lg:grid-cols-4">
              {meta.map((m) => (
                <div key={m.label} className="bg-ink-950 p-4 sm:bg-ink-900">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">{m.label}</dt>
                  <dd className="mt-1.5 text-sm text-zinc-100">{m.value}</dd>
                </div>
              ))}
            </dl>

            {(p.description || p.goal) && (
              <Block title="Sobre o projeto">
                {p.description && <p className="leading-relaxed text-zinc-300">{p.description}</p>}
                {p.goal && (
                  <p className="mt-5 rounded-2xl border border-accent/15 bg-accent/[0.04] p-5 text-zinc-200">
                    <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Objetivo</span>
                    {p.goal}
                  </p>
                )}
              </Block>
            )}

            {p.problem && (
              <Block title="Problema">
                <p className="leading-relaxed text-zinc-300">{p.problem}</p>
              </Block>
            )}

            {p.work && p.work.length > 0 && (
              <Block title="O que foi feito">
                <CheckList items={p.work} />
              </Block>
            )}

            {p.features && p.features.length > 0 && (
              <Block title="Funcionalidades">
                <CheckList items={p.features} />
              </Block>
            )}

            {p.challenges?.length ? (
              <Block title="Desafios técnicos"><CheckList items={p.challenges} /></Block>
            ) : null}

            {p.lessons?.length ? (
              <Block title="O que aprendi"><CheckList items={p.lessons} /></Block>
            ) : null}

            {p.nextSteps?.length ? (
              <Block title="Possíveis melhorias"><CheckList items={p.nextSteps} /></Block>
            ) : null}

            {p.inDevelopment && p.inDevelopment.length > 0 && (
              <Block title="Em desenvolvimento">
                <ul className="space-y-2 text-sm text-zinc-300">
                  {p.inDevelopment.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Block>
            )}

            <Block title="Tecnologias e áreas">
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-zinc-200">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>

            {p.gallery && p.gallery.length > 0 && (
              <Block title="Capturas de tela">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {p.gallery.map((image) => (
                    <li key={image.src} className={image.shape === 'square' ? '' : 'col-span-full'}>
                      <figure>
                        <a
                          href={image.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block overflow-hidden rounded-xl border border-white/10"
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            decoding="async"
                            width={image.width ?? 800}
                            height={image.height ?? (image.shape === 'square' ? 800 : 500)}
                            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </a>
                        {image.caption && <figcaption className="mt-2 text-sm text-zinc-400">{image.caption}</figcaption>}
                      </figure>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {p.results && p.results.length > 0 && (
              <Block title="Resultados">
                <CheckList items={p.results} />
              </Block>
            )}

            {(p.liveUrl || p.codeUrl || p.instagramUrl) && (
              <div className="flex flex-col gap-3 border-t border-white/5 pt-8 sm:flex-row">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-zinc-50 px-6 text-sm font-medium text-ink-950 hover:bg-white"
                  >
                    {p.liveLabel ?? 'Ver online'}
                    <Icon name="arrowUpRight" className="size-4" />
                  </a>
                )}
                {p.codeUrl && (
                  <a
                    href={p.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm text-zinc-100 hover:border-white/25"
                  >
                    <Icon name="github" className="size-4" />
                    GitHub
                  </a>
                )}
                {p.instagramUrl && (
                  <a
                    href={p.instagramUrl}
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
          </div>
        </article>
      )}
    </dialog>
  )
}

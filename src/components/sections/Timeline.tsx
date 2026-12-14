import { useEffect, useRef, useState, type ReactNode } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { timelineLabels, visibleTimeline, type TimelineCategory, type TimelineItem } from '../../data/timeline'
import { visibleProjects } from '../../data/projects'

/* Ícones da trajetória (traço, mesmo estilo do Icon do site). */
const glyphs: Record<TimelineCategory, ReactNode> = {
  formacao: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" /></>,
  projeto: <><path d="M8 8l-4 4 4 4" /><path d="M16 8l4 4-4 4" /><path d="M13.5 5l-3 14" /></>,
  curso: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
  experiencia: <><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><path d="M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14z" /><circle cx="15" cy="9" r="1.6" /></>,
  marketing: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  conquista: <><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" /><path d="M12 13v4M8 21h8M9 17h6" /></>,
  certificado: <><circle cx="12" cy="9" r="5" /><path d="M9 13.5L8 21l4-2 4 2-1-7.5" /></>,
}

function Glyph({ category }: { category: TimelineCategory }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="size-[18px]" aria-hidden="true">
      {glyphs[category]}
    </svg>
  )
}

/** Preenche a linha conforme a rolagem (só transform, um rAF por frame). */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el?.style.setProperty('--progress', '1')
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const mid = innerHeight * 0.6
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height))
      el.style.setProperty('--progress', p.toFixed(3))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return ref
}

function Entry({ item, index }: { item: TimelineItem; index: number }) {
  const [open, setOpen] = useState(false)
  const project = item.projectId ? visibleProjects.find((p) => p.id === item.projectId) : undefined
  const detailsId = `tl-details-${index}`

  return (
    <Reveal as="li" delay={(index % 4) * 80} className="tl-item relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 sm:gap-x-6 md:grid-cols-[5.5rem_2.5rem_minmax(0,1fr)]">
      {/* Ano (desktop/tablet) */}
      <div className="hidden pt-5 text-right md:block">
        <span className="font-display text-lg font-semibold tabular-nums text-zinc-200">{item.year}</span>
      </div>

      {/* Nó */}
      <div className="relative flex justify-center pt-3.5">
        <span className="tl-node relative z-10 grid size-10 place-items-center rounded-xl border border-white/10 bg-ink-900 text-accent shadow-[0_0_0_6px_var(--color-ink-950)]">
          <Glyph category={item.category} />
        </span>
      </div>

      {/* Card */}
      <article
        className={`tl-card group relative overflow-hidden rounded-2xl border p-5 sm:p-6 ${
          item.featured ? 'border-accent/25 bg-gradient-to-br from-accent/[0.07] via-ink-900/80 to-ink-900/60' : 'border-white/[0.07] bg-ink-900/60'
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-zinc-300 md:hidden">{item.year}</span>
          <span className="text-accent">{timelineLabels[item.category]}</span>
          {item.featured && <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[10px] text-accent">Destaque</span>}
        </div>
        <h3 className="mt-2.5 text-lg font-semibold text-zinc-50 sm:text-xl">{item.title}</h3>
        {item.place && <p className="mt-1 text-sm text-zinc-400">{item.place}</p>}
        {item.description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">{item.description}</p>}

        {project && (
          <>
            <div id={detailsId} hidden={!open} className="mt-5 border-t border-white/[0.07] pt-5">
              {project.image && (
                <img src={project.image} alt={project.imageAlt} loading="lazy" className="aspect-[16/9] w-full rounded-xl border border-white/[0.07] object-cover object-top" />
              )}
              {!!project.features?.length && (
                <ul className="mt-4 space-y-1.5 text-sm text-zinc-400">
                  {project.features!.map((f) => (
                    <li key={f} className="flex gap-2"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />{f}</li>
                  ))}
                </ul>
              )}
              {project.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
                  {project.tech.map((t) => (
                    <li key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-300">{t}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={detailsId}
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
              >
                {open ? 'Ver menos' : 'Ver detalhes'}
                <Icon name="arrowDown" className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
              <a href={`#case/${project.id}`} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline underline-offset-4">
                Ver projeto <Icon name="arrowRight" className="size-3.5" />
              </a>
            </div>
          </>
        )}

        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-zinc-200 underline-offset-4 hover:underline">
            Ver mais <Icon name="arrowUpRight" className="size-3.5" />
          </a>
        )}
      </article>
    </Reveal>
  )
}

export default function Timeline() {
  const lineRef = useScrollProgress<HTMLOListElement>()

  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="trajetoria-title"
          eyebrow="Trajetória"
          title="Minha trajetória"
          description="Formação, aprendizado e projetos que fazem parte da minha evolução profissional."
        />

        <ol ref={lineRef} className="tl-list relative mx-auto mt-14 max-w-4xl md:mt-20">
          {visibleTimeline.map((item, i) => (
            <Entry key={`${item.title}-${i}`} item={item} index={i} />
          ))}
        </ol>
        <DevHint className="mx-auto mt-8 max-w-4xl">Trajetória: edite src/data/timeline.ts (modelos escondidos no fim do arquivo).</DevHint>
      </div>
    </section>
  )
}

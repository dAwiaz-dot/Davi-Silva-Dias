import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { timelineLabels, visibleTimeline } from '../../data/timeline'

export default function Timeline() {
  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="py-24 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="trajetoria-title"
            eyebrow="Trajetória"
            title="Minha trajetória"
            description="Formação, cursos e trabalhos que fazem parte do meu caminho."
          />
        </div>

        <div>
          <ol className="relative border-l border-white/10">
            {visibleTimeline.map((item, i) => (
              <Reveal as="li" key={`${item.title}-${i}`} delay={(i % 4) * 70} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-accent shadow-[0_0_0_4px_var(--color-ink-950),0_0_14px_var(--color-accent)]"
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-accent">{timelineLabels[item.type]}</span>
                  {item.period && <span className="text-zinc-600">{item.period}</span>}
                </div>
                <h3 className="mt-2 text-lg font-semibold sm:text-xl">{item.title}</h3>
                {item.place && <p className="mt-1 text-sm text-zinc-300">{item.place}</p>}
                {item.description && <p className="mt-2 max-w-xl text-sm leading-relaxed">{item.description}</p>}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm text-zinc-200 underline-offset-4 hover:underline"
                  >
                    Ver mais <Icon name="arrowUpRight" className="size-3.5" />
                  </a>
                )}
              </Reveal>
            ))}
          </ol>
          <DevHint className="mt-8">Trajetória: edite src/data/timeline.ts (modelo de certificado no fim do arquivo).</DevHint>
        </div>
      </div>
    </section>
  )
}

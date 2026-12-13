import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { timelineLabels, visibleTimeline } from '../../data/timeline'

export default function Timeline() {
  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="trajetoria-title"
          eyebrow="Trajetória"
          title="Evolução, um projeto de cada vez."
          description="Trabalhos, cursos e experiências que fazem parte do meu caminho."
        />

        <ol className="relative ml-2 max-w-3xl border-l border-white/10 sm:ml-4">
          {visibleTimeline.map((item, i) => (
            <Reveal as="li" key={`${item.title}-${i}`} delay={i * 80} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-accent shadow-[0_0_0_4px_var(--color-ink-950),0_0_16px_var(--color-accent)]"
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                <span className="text-accent">{timelineLabels[item.type]}</span>
                {item.period && <span className="text-zinc-600">{item.period}</span>}
              </div>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              {item.place && <p className="mt-1 text-sm text-zinc-300">{item.place}</p>}
              {item.description && <p className="mt-3 max-w-xl text-sm leading-relaxed">{item.description}</p>}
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

          <Reveal as="li" className="relative pl-8 pt-12 sm:pl-12">
            <span aria-hidden="true" className="absolute -left-[5px] top-[3.4rem] size-[9px] rounded-full border border-white/20 bg-ink-950" />
            <p className="text-sm text-zinc-500">Próximos capítulos em construção.</p>
          </Reveal>
        </ol>

        <DevHint className="mt-8 max-w-3xl">
          Adicione cursos, certificados e experiências em src/data/timeline.ts (modelos no fim do arquivo).
        </DevHint>
      </div>
    </section>
  )
}

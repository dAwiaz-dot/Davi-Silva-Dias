import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon, { type IconName } from '../ui/Icon'
import { groupLabels, groupOrder, visibleTimeline, type TimelineGroup, type TimelineItem } from '../../data/timeline'
import { visibleProjects } from '../../data/projects'

const groupIcons: Record<TimelineGroup, IconName> = {
  formacao: 'book',
  projeto: 'code',
  experiencia: 'target',
  curso: 'star',
}

function Item({ item }: { item: TimelineItem }) {
  const project = item.projectId ? visibleProjects.find((p) => p.id === item.projectId) : undefined
  return (
    <li className="relative pl-6">
      <span aria-hidden="true" className="absolute left-0 top-2 size-[7px] rounded-full bg-zinc-600 ring-4 ring-ink-900" />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
        {item.year && <span className="text-zinc-300">{item.year}</span>}
        {item.status && <span className="rounded-full border border-accent/30 px-2 py-0.5 text-[10px] text-accent">{item.status}</span>}
      </div>
      <h4 className="mt-1.5 font-semibold text-zinc-50">{item.title}</h4>
      {item.place && <p className="text-sm text-zinc-400">{item.place}</p>}
      {item.description && <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>}
      {project && (
        <a href={`#case/${project.id}`} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline">
          Ver projeto <Icon name="arrowRight" className="size-3.5" />
          <span className="sr-only">: {item.title}</span>
        </a>
      )}
      {item.url && (
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-zinc-200 underline-offset-4 hover:underline">
          Ver certificado <Icon name="arrowUpRight" className="size-3.5" />
        </a>
      )}
    </li>
  )
}

export default function Timeline() {
  const groups = groupOrder
    .map((g) => ({ id: g, items: visibleTimeline.filter((t) => t.group === g) }))
    .filter((g) => g.items.length > 0)

  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="trajetoria-title"
          eyebrow="Trajetória"
          title="Formação e experiência"
          description="Estudo e prática andando juntos: o que aprendo na faculdade e nos cursos vira projeto, e cada projeto mostra o que preciso aprender a seguir."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((g, gi) => (
            <Reveal key={g.id} delay={(gi % 2) * 80} className="tj-card rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="tj-icon grid size-10 place-items-center rounded-xl border border-white/10 bg-ink-950/60 text-accent">
                  <Icon name={groupIcons[g.id]} className="size-[18px]" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-50">{groupLabels[g.id]}</h3>
              </div>
              <ul className="relative mt-6 space-y-6 before:absolute before:bottom-2 before:left-[3px] before:top-2 before:w-px before:bg-white/[0.08]">
                {g.items.map((it) => (
                  <Item key={it.title} item={it} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <DevHint className="mt-8">Trajetória: edite src/data/timeline.ts (modelo de certificado escondido no fim).</DevHint>
      </div>
    </section>
  )
}

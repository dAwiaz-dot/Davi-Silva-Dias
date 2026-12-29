import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { courses, education } from '../../data/timeline'

const groups = [
  { title: 'Graduação', icon: 'book', items: education },
  { title: 'Cursos e certificações', icon: 'star', items: courses },
] as const

export default function Education() {
  return (
    <section id="formacao" aria-labelledby="formacao-title" className="py-24 md:py-32">
      <div className="container-page">
        {/* Mantém o destino de links antigos compartilhados. */}
        <span id="trajetoria" />
        <SectionHeading id="formacao-title" title="Formação acadêmica" />
        <div className="grid gap-4 md:grid-cols-2">
          {groups.filter((group) => group.items.length > 0).map((group) => (
            <Reveal key={group.title} className="tj-card rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="tj-icon grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-950/60 text-accent">
                  <Icon name={group.icon} className="size-[18px]" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-50">{group.title}</h3>
              </div>
              <ul className="mt-6 space-y-6">
                {group.items.map((item) => (
                  <li key={item.title} className="border-l border-white/10 pl-4">
                    <h4 className="font-semibold text-zinc-50">{item.title}</h4>
                    <p className="mt-1 text-sm text-zinc-300">{item.place}</p>
                    {item.description && <p className="mt-2 text-sm text-zinc-400">{item.description}</p>}
                    {(item.status || item.year) && (
                      <p className="mt-2 text-sm text-accent">{[item.status, item.year].filter(Boolean).join(' · ')}</p>
                    )}
                    {item.url && (
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-zinc-200 underline underline-offset-4">
                        Ver certificado <Icon name="arrowUpRight" className="size-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

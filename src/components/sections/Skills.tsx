import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Spotlight from '../ui/Spotlight'
import Icon from '../ui/Icon'
import { skillGroups, skillNotes } from '../../data/skills'

export default function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="habilidades-title" eyebrow="Habilidades" title="Código e marketing, no mesmo lugar." />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 100}>
              <Spotlight className="glass h-full rounded-3xl p-7 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-accent">
                    <Icon name={g.icon} />
                  </span>
                  <h3 className="text-2xl font-semibold">{g.title}</h3>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/10 bg-ink-950/40 px-4 py-2 text-sm text-zinc-200 transition-colors duration-300 hover:border-accent/40 hover:text-zinc-50"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <Reveal as="ul" className="mt-6 flex flex-wrap gap-x-8 gap-y-2 px-1 text-sm text-zinc-500">
          {skillNotes.map((n) => (
            <li key={n} className="flex items-center gap-2.5">
              <span className="size-1 rounded-full bg-zinc-600" aria-hidden="true" />
              {n}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

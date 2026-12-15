import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups, skillNotes, type Skill } from '../../data/skills'
import { brandIcons } from '../../data/brandIcons'

function SkillChip({ skill }: { skill: Skill }) {
  const icon = skill.icon ? brandIcons[skill.icon] : undefined
  return (
    <li
      className="skill-chip flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-ink-950/50 px-3.5 py-2.5 text-sm text-zinc-200"
      style={icon ? ({ '--brand': icon.color } as React.CSSProperties) : undefined}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" className="skill-icon size-[18px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="grid size-[18px] shrink-0 place-items-center" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-zinc-600" />
        </span>
      )}
      {skill.name}
    </li>
  )
}

export default function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="habilidades-title" eyebrow="Habilidades" title="Código e marketing, no mesmo lugar." />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={(gi % 3) * 80} className={`bg-ink-950 p-6 sm:p-7 ${gi === skillGroups.length - 1 ? 'sm:col-span-2' : ''}`}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <SkillChip key={s.name} skill={s} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal as="ul" className="mt-6 flex flex-wrap gap-x-8 gap-y-2 px-1 text-sm text-zinc-400">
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

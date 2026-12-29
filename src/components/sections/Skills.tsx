import type { CSSProperties } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { skillGroups, type Skill } from '../../data/skills'
import { brandIcons } from '../../data/brandIcons'

function SkillChip({ skill }: { skill: Skill }) {
  const icon = skill.icon ? brandIcons[skill.icon] : undefined

  return (
    <li
      className="skill-chip flex max-w-full items-center gap-2 rounded-xl border border-white/[0.08] bg-ink-950/50 px-3 py-2 text-sm text-zinc-200"
      style={icon ? ({ '--brand': icon.color } as CSSProperties) : undefined}
    >
      {icon ? (
        <svg viewBox="0 0 24 24" className="skill-icon size-[18px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <Icon name="code" className="size-4 shrink-0 text-zinc-400" />
      )}
      {skill.name}
    </li>
  )
}

export default function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="habilidades-title" title="Habilidades" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="rounded-3xl border border-white/[0.07] bg-ink-900/50 p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-zinc-50">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => <SkillChip key={skill.name} skill={skill} />)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

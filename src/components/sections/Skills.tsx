import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { currentSkills, learning, otherSkills, type Skill } from '../../data/skills'
import { brandIcons } from '../../data/brandIcons'

function SkillChip({ skill }: { skill: Skill }) {
  const icon = skill.icon ? brandIcons[skill.icon] : undefined
  return (
    <li
      className={`skill-chip flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm text-zinc-200 ${
        skill.note === 'mais avançado' ? 'border-accent/30 bg-accent/[0.05]' : 'border-white/[0.08] bg-ink-950/50'
      }`}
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
      {skill.note && <span className={`font-mono text-[10px] uppercase tracking-[0.12em] ${skill.note === 'mais avançado' ? 'text-accent' : 'text-zinc-500'}`}>{skill.note}</span>}
    </li>
  )
}

export default function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="habilidades-title"
          eyebrow="Habilidades"
          title="O que uso hoje e o que estou aprendendo."
          description="Sem porcentagens: só o que aparece nos meus projetos e o que estou estudando agora."
        />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="rounded-3xl border border-white/[0.07] bg-ink-900/50 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-zinc-50">Conhecimentos atuais</h3>
            <p className="mt-1.5 text-sm text-zinc-400">Usados nos projetos que estão neste portfólio.</p>
            {currentSkills.map((g) => (
              <div key={g.title} className="mt-7">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{g.title}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <SkillChip key={s.name} skill={s} />
                  ))}
                </ul>
              </div>
            ))}
            {otherSkills.length > 0 && (
              <div className="mt-7 border-t border-white/[0.06] pt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Também</h4>
                <p className="mt-2 text-sm text-zinc-400">{otherSkills.join(' · ')}</p>
              </div>
            )}
          </Reveal>

          <Reveal delay={100} className="rounded-3xl border border-dashed border-white/[0.12] p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-semibold text-zinc-50">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="animate-pulse-dot absolute inset-0 rounded-full bg-accent" />
              </span>
              Em aprendizado
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">O que estou estudando e aprofundando agora.</p>
            <ul className="mt-7 space-y-3">
              {learning.map((l) => (
                <li key={l.name} className="flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <Icon name="book" className="mt-0.5 size-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{l.name}</p>
                    <p className="mt-0.5 text-sm text-zinc-400">{l.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

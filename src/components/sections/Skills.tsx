import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups } from '../../data/skills'

export default function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="habilidades-title"
          eyebrow="Habilidades"
          title="Código e estratégia, no mesmo lugar."
          description="As ferramentas e áreas que uso para tirar um projeto do papel e fazer ele dar resultado."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100} className="glass card-hover rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs text-zinc-600">0{gi + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{group.title}</h3>
              <p className="mt-2 text-sm">{group.description}</p>

              <ul className="mt-8 space-y-2.5">
                {group.skills.map((s) => (
                  <li key={s.name} className="rounded-xl border border-white/5 bg-ink-950/40 px-4 py-3">
                    <div className="flex items-center justify-between gap-3 text-sm text-zinc-100">
                      {s.name}
                      {s.level !== undefined && <span className="font-mono text-xs text-zinc-500">{s.level}%</span>}
                    </div>
                    {s.level !== undefined && (
                      <div
                        className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/5"
                        role="meter"
                        aria-label={`Nível em ${s.name}`}
                        aria-valuenow={s.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="h-full rounded-full bg-gradient-to-r from-zinc-400 to-accent" style={{ width: `${s.level}%` }} />
                      </div>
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

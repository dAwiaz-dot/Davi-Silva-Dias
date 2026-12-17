import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Portrait from '../ui/Portrait'
import DevHint from '../ui/DevHint'
import { profile } from '../../data/profile'
import { visibleProjects } from '../../data/projects'

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-24 md:py-32">
      <div className="container-page grid items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:mx-0">
          <Portrait src={profile.photoAbout || profile.photo} focus={profile.photoAboutFocus} />
          {!profile.photo && <DevHint className="mt-4">Foto: preencha `photo` em src/data/profile.ts</DevHint>}
        </Reveal>

        <div>
          <SectionHeading id="sobre-title" eyebrow="Sobre mim" title="Um pouco sobre mim" />
          {profile.about.map((p, i) => (
            <Reveal key={i} as="p" delay={i * 80} className="mb-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {p}
            </Reveal>
          ))}

          <Reveal as="dl" delay={160} className="mt-10 grid grid-cols-3 gap-4 border-y border-white/[0.07] py-7">
            {[...profile.stats, { value: String(visibleProjects.length), label: 'projetos reais no portfólio' }]
              .filter((s) => s.value)
              .map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-xs leading-snug text-zinc-400 sm:text-sm">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold tabular-nums text-zinc-50 sm:text-4xl">
                    {s.value}
                  </dd>
                </div>
              ))}
          </Reveal>

          <Reveal as="dl" delay={200} className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-3">
            {profile.facts.map((f) => (
              <div key={f.label} className="bg-ink-950 p-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">{f.label}</dt>
                <dd className="mt-2 text-sm text-zinc-100">{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

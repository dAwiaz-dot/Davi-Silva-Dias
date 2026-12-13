import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Portrait from '../ui/Portrait'
import DevHint from '../ui/DevHint'
import { profile } from '../../data/profile'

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

          <Reveal as="dl" delay={200} className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-3">
            {profile.facts.map((f) => (
              <div key={f.label} className="bg-ink-950 p-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">{f.label}</dt>
                <dd className="mt-2 text-sm text-zinc-100">{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

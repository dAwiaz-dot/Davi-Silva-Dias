import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { profile, locationLabel } from '../../data/profile'

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          id="sobre-title"
          eyebrow="Sobre mim"
          title={
            <>
              Tecnologia que funciona <span className="text-zinc-500">no negócio real.</span>
            </>
          }
        />

        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          {/* Foto */}
          <Reveal className="relative mx-auto w-full max-w-sm md:mx-0">
            <div className="glass relative aspect-[4/5] overflow-hidden rounded-3xl">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={`Foto de ${profile.name}`}
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={600}
                  className="size-full object-cover grayscale-[20%]"
                />
              ) : (
                <div className="grid size-full place-items-center bg-gradient-to-br from-ink-700 to-ink-900">
                  <span className="font-display text-7xl font-semibold text-zinc-700" aria-hidden="true">
                    DS
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
            </div>
            {locationLabel && (
              <p className="glass absolute -bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-zinc-200">
                <Icon name="pin" className="size-4 text-accent" />
                {locationLabel}
              </p>
            )}
            {!profile.photo && (
              <DevHint className="mt-4">Foto: coloque em public/images/ e preencha `photo` em src/data/profile.ts</DevHint>
            )}
          </Reveal>

          {/* Texto */}
          <div>
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p" className="mb-5 text-base leading-relaxed sm:text-lg">
                {p}
              </Reveal>
            ))}

            <Reveal delay={250} className="mt-10">
              <h3 className="mb-4 font-mono text-xs font-normal uppercase tracking-[0.2em] text-zinc-500">
                Onde eu atuo
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {profile.focusAreas.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-zinc-200">
                    <Icon name="check" className="size-4 shrink-0 text-accent" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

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
          <SectionHeading id="sobre-title" title="Sobre mim" />
          {profile.about.map((p, i) => (
            <Reveal key={i} as="p" delay={i * 80} className="mb-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {p}
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  )
}

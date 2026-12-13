import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { services } from '../../data/services'

export default function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-4xl rounded-full bg-accent/[0.04] blur-[120px]" />
      <div className="container-page relative">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="O que eu posso fazer pelo seu negócio."
          description="Do site ao anúncio: cada peça pensada para trazer resultado, não só para ficar bonita."
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80} className="group bg-ink-950 p-7 transition-colors duration-500 hover:bg-ink-900 sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors duration-500 group-hover:border-accent/40 group-hover:text-accent">
                <Icon name={s.icon} className="size-5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed">{s.description}</p>
            </Reveal>
          ))}
          <Reveal className="flex flex-col items-start justify-center gap-5 bg-ink-950 p-7 sm:p-9 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-display text-xl text-zinc-100">Tem um projeto em mente?</p>
            <Button href="#contato">
              Falar sobre um projeto
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

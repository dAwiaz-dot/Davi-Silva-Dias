import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import Spotlight from '../ui/Spotlight'
import Icon from '../ui/Icon'
import { services } from '../../data/services'

export default function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="O que eu faço"
          description="Do site ao anúncio: o que um negócio precisa para estar bem na internet e receber clientes por ela."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80}>
              <Spotlight className="glass card-hover group flex h-full flex-col rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors duration-500 group-hover:border-accent/40 group-hover:text-accent">
                    <Icon name={s.icon} />
                  </span>
                  <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 mb-6 text-sm leading-relaxed">{s.description}</p>
                <ul className="mt-auto space-y-2 border-t border-white/5 pt-5 text-sm text-zinc-300">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="size-1 rounded-full bg-accent/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

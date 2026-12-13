import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { contact, getSocials, whatsappUrl } from '../../data/socials'

export default function Contact() {
  const wa = whatsappUrl()
  const channels = getSocials()

  return (
    <section id="contato" aria-labelledby="contato-title" className="py-24 md:py-32">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-ink-800 to-ink-950 p-7 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.1] blur-[120px]" />

          <div className="relative mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">Contato</p>
            <h2 id="contato-title" className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-6xl">
              Vamos trabalhar juntos?
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed sm:text-lg">
              Tem uma ideia, projeto ou negócio que precisa de uma solução digital? Entre em contato comigo.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              {wa && (
                <Button href={wa} className="min-h-14 px-8 text-base">
                  <Icon name="whatsapp" className="size-5" />
                  Falar comigo pelo WhatsApp
                </Button>
              )}
              {contact.email && (
                <Button href={`mailto:${contact.email}`} variant="ghost" className="min-h-14 px-8 text-base">
                  <Icon name="mail" className="size-5" />
                  Enviar e-mail
                </Button>
              )}
            </div>
          </div>

          <ul className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {channels.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target={s.key === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-3 rounded-2xl border border-white/5 bg-ink-950/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 text-zinc-300 transition-colors group-hover:text-accent">
                    <Icon name={s.icon} className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-zinc-100">{s.label}</span>
                    <span className="block truncate text-xs text-zinc-500">{s.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

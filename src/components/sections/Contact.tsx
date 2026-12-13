import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import DevHint from '../ui/DevHint'
import Icon from '../ui/Icon'
import { profile, whatsappUrl } from '../../data/profile'
import { getSocials } from '../../lib/socials'

export default function Contact() {
  const socials = getSocials()
  const wa = whatsappUrl()

  return (
    <section id="contato" aria-labelledby="contato-title" className="py-24 md:py-36">
      <div className="container-page">
        <Reveal className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
                Contato
              </p>
              <h2 id="contato-title" className="text-3xl font-semibold leading-tight sm:text-5xl">
                Vamos tirar seu projeto do papel?
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed sm:text-lg">
                Conta o que você precisa — um site, um sistema ou mais clientes chegando. Eu respondo e a gente vê o melhor caminho.
              </p>
              {wa && (
                <Button href={wa} className="mt-8 w-full sm:w-auto">
                  <Icon name="whatsapp" className="size-5" />
                  Chamar no WhatsApp
                </Button>
              )}
              {!wa && profile.contact.email && (
                <Button href={`mailto:${profile.contact.email}`} className="mt-8 w-full sm:w-auto">
                  <Icon name="mail" className="size-5" />
                  Enviar e-mail
                </Button>
              )}
            </div>

            <div className="content-start">
            <ul className="grid gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-ink-950/50 p-4 transition-all duration-300 hover:border-white/15 hover:bg-ink-950/80"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-zinc-300 transition-colors group-hover:text-accent">
                      <Icon name={s.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-zinc-100">{s.label}</span>
                      <span className="block truncate text-xs text-zinc-500">{s.display}</span>
                    </span>
                    <Icon name="arrowUpRight" className="size-4 text-zinc-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                  </a>
                </li>
              ))}
              </ul>
              <DevHint className="mt-3">
                Contatos vazios ficam escondidos. Preencha WhatsApp, e-mail, Instagram e LinkedIn em src/data/profile.ts
              </DevHint>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

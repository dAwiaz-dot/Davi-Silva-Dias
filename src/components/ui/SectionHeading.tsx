import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props {
  eyebrow?: string
  title: ReactNode
  description?: string
  id?: string
}

export default function SectionHeading({ eyebrow, title, description, id }: Props) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      {eyebrow && <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        {eyebrow}
      </p>}
      <h2 id={id} tabIndex={-1} className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed sm:text-lg">{description}</p>}
    </Reveal>
  )
}

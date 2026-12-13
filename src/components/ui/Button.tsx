import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'ghost'
  children: ReactNode
}

const styles = {
  primary:
    'bg-zinc-50 text-ink-950 hover:bg-white shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_8px_30px_-8px_rgb(110_231_183/0.35)]',
  ghost: 'glass text-zinc-100 hover:bg-white/[0.07]',
}

/** Botão em forma de link. Links externos abrem em nova aba automaticamente. */
export default function Button({ variant = 'primary', className = '', children, href = '', ...rest }: Props) {
  const external = /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

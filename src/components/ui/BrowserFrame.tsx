interface Props {
  src: string
  alt: string
  domain?: string
  className?: string
  /** Imagem principal da página: carrega antes. */
  priority?: boolean
}

/** Print de site dentro de uma moldura de navegador. */
export default function BrowserFrame({ src, alt, domain, className = '', priority = false }: Props) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/5 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        {domain && (
          <span className="min-w-0 flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 text-center font-mono text-[11px] text-zinc-400">
            {domain}
          </span>
        )}
      </div>
      <div className="aspect-[16/10] overflow-hidden bg-ink-900">
        <img
          src={src}
          alt={alt}
          width={1200}
          height={750}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

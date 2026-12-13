import type { ReactNode } from 'react'

/**
 * Aviso que só aparece enquanto você edita (npm run dev).
 * No site publicado ele some sozinho.
 */
export default function DevHint({ children, className = '' }: { children: ReactNode; className?: string }) {
  if (!import.meta.env.DEV) return null
  return (
    <div
      className={`rounded-xl border border-dashed border-amber-400/30 bg-amber-400/5 px-4 py-3 font-mono text-xs leading-relaxed text-amber-200/80 ${className}`}
    >
      {children}
    </div>
  )
}

import type { ElementType, PointerEvent, ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  as?: ElementType
}

/** Card com um brilho discreto que acompanha o mouse (só em telas com mouse). */
export default function Spotlight({ children, className = '', as: Tag = 'div' }: Props) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag onPointerMove={onMove} className={`spotlight ${className}`}>
      {children}
    </Tag>
  )
}

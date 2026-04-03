import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type RevealOnScrollProps = {
  children: ReactNode
  className?: string
  /** Extra delay after the element becomes visible (ms). */
  delayMs?: number
  rootMargin?: string
  threshold?: number
}

export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
  rootMargin = '0px 0px -6% 0px',
  threshold = 0.08,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { rootMargin, threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [reducedMotion, rootMargin, threshold])

  return (
    <div
      ref={ref}
      className={`motion-reveal ${visible ? 'motion-reveal-visible' : ''} ${className}`.trim()}
      style={
        visible && delayMs > 0 ? ({ transitionDelay: `${delayMs}ms` } satisfies CSSProperties) : undefined
      }
    >
      {children}
    </div>
  )
}

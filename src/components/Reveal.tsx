import { useEffect, useRef, useState, type ReactNode } from 'react'
import styled from 'styled-components'

const RevealFrame = styled.div<{ $visible: boolean; $delay: number }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'translateY(0)' : 'translateY(20px)')};
  content-visibility: ${({ $visible }) => ($visible ? 'visible' : 'auto')};
  contain-intrinsic-size: auto 420px;
  transition:
    opacity 360ms cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => `${$delay}ms`},
    transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${({ $delay }) => `${$delay}ms`};
  will-change: ${({ $visible }) => ($visible ? 'auto' : 'opacity, transform')};

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (typeof IntersectionObserver === 'undefined') return true
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return false
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <RevealFrame
      ref={ref}
      $visible={visible}
      $delay={delay}
      data-reveal-visible={visible}
      className={className}
    >
      {children}
    </RevealFrame>
  )
}

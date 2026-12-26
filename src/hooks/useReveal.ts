import { useEffect, type RefObject } from 'react'
import { useReducedMotion } from './useReducedMotion'

export function useReveal(ref: RefObject<HTMLElement | null>, resetKey?: string) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const nodes = [...root.querySelectorAll<HTMLElement>('.reveal')]
    if (reduced) {
      nodes.forEach((node) => {
        node.classList.add('is-in')
        node.style.removeProperty('transition-delay')
      })
      return
    }

    nodes.forEach((node, index) => {
      node.classList.remove('is-in')
      node.style.transitionDelay = `${index * 60}ms`
    })

    const frame = requestAnimationFrame(() => {
      nodes.forEach((node) => node.classList.add('is-in'))
    })

    return () => cancelAnimationFrame(frame)
  }, [reduced, ref, resetKey])
}

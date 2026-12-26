import { useLayoutEffect } from 'react'
import { initScrollStory } from '../motion/timelines'

export function useScrollStory(reducedMotion) {
  useLayoutEffect(() => {
    if (reducedMotion) return undefined
    return initScrollStory()
  }, [reducedMotion])
}

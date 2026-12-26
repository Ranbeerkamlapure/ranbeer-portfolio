import { useLayoutEffect } from 'react'
import { playHeroIntro } from '../motion/timelines'

export function useHeroIntro(reducedMotion) {
  useLayoutEffect(() => {
    if (reducedMotion) return undefined

    const hero = document.getElementById('signal')
    if (!hero) return undefined

    return playHeroIntro(hero)
  }, [reducedMotion])
}

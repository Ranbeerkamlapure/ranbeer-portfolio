import { useLayoutEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Evolution from './components/sections/Evolution'
import Contact from './components/sections/Contact'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useHeroIntro } from './hooks/useHeroIntro'
import { useScrollStory } from './hooks/useScrollStory'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()

  // The initial fragment can arrive before React mounts its target.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useHeroIntro(reducedMotion)
  useScrollStory(reducedMotion)

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Evolution />
        <Contact />
      </main>
    </>
  )
}

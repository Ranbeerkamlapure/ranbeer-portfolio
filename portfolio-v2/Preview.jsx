import { useEffect, useLayoutEffect, useRef } from 'react'
import { Download } from 'lucide-react'
import { profile, navLinks } from '../src/data/content'
import { GitHubIcon, LinkedInIcon } from '../src/components/Icons'
import { useLenis } from '../src/hooks/useLenis'
import { usePrefersReducedMotion } from '../src/hooks/usePrefersReducedMotion'
import { gsap } from '../src/motion/timelines'
import Portrait from './Portrait'
import Projects from './Projects'
import foldPoster from './assets/fold.webp'
import './styles.css'

const resume = 'Ranbeer_Kamlapure_Resume.pdf'
const reviewSections = ['signal', 'human', 'proof']
const reviewLinks = navLinks.filter(({ id }) => reviewSections.includes(id))
const stillPreview = new URLSearchParams(window.location.search).get('still') === '1'

function ResumeLink({ className }) {
  return (
    <a className={className} href={`/${resume}`} download={resume}>
      <Download size={16} aria-hidden /> Download Resume
    </a>
  )
}

function Hero({ reducedMotion }) {
  const artwork = useRef(null)

  useEffect(() => {
    if (reducedMotion) return undefined
    const host = artwork.current
    const connection = navigator.connection
    if (!window.IntersectionObserver || !window.ResizeObserver || connection?.saveData
      || (navigator.deviceMemory && navigator.deviceMemory <= 2)) return undefined

    let active = true
    let setup
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import('./sculpture').then(({ mountSculpture }) => {
        if (!active) return
        const compact = window.matchMedia('(pointer: coarse), (max-width: 720px)').matches
        setup = mountSculpture(host, { compact })
      }).catch(() => {
        host.dataset.rendering = 'fallback'
      })
    })
    observer.observe(host)

    return () => {
      active = false
      observer.disconnect()
      setup?.()
    }
  }, [reducedMotion])

  return (
    <section className="hero" id="signal" aria-labelledby="signal-title">
      <div className="hero-inner shell">
        <div className="hero-copy">
          <p className="eyebrow"><span />The Signal</p>
          <h1 id="signal-title">{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proof">View projects</a>
            <a className="button" href="/#contact">Contact</a>
            <ResumeLink className="button button-resume" />
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="sculpture" ref={artwork} data-rendering="fallback" aria-hidden="true">
            <img src={foldPoster} alt="" width="960" height="750" fetchPriority="high" />
          </div>
          <div className="hero-identity">
            <p>{profile.identity}</p>
            <p>{profile.secondary}</p>
            <p>Solapur · WIT · Graduating 2027</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Preview() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const reducedMotion = prefersReducedMotion || stillPreview
  const root = useRef(null)
  const lenis = useLenis({ enabled: !reducedMotion })

  useLayoutEffect(() => {
    if (reducedMotion) return undefined
    const scope = gsap.context(() => {
      const portrait = root.current.querySelector('[data-portrait-frame]')
      gsap.fromTo(portrait, { '--print-cut': '-8%' }, {
        '--print-cut': '122%',
        ease: 'none',
        scrollTrigger: { trigger: portrait, start: 'top 33%', end: 'top -16%', scrub: 0.28 },
      })

      root.current.querySelectorAll('[data-project-art]').forEach((frame) => {
        const art = frame.querySelector('[data-project-art-inner]')
        gsap.fromTo(frame, { '--image-cut': '18%' }, {
          '--image-cut': '0%',
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top 91%', end: 'top 56%', scrub: 0.28 },
        })
        gsap.fromTo(art, { yPercent: -3 }, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.35 },
        })
      })
    }, root)
    return () => scope.revert()
  }, [reducedMotion])

  // Anchors retain native hash and keyboard behaviour in all render tiers.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!reviewSections.includes(id)) return undefined
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  function onAnchor(event) {
    const hash = event.target.closest('a')?.getAttribute('href')
    if (!hash?.startsWith('#') || !reviewSections.includes(hash.slice(1))
      || !lenis.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      || event.defaultPrevented || event.button !== 0) return
    const target = document.getElementById(hash.slice(1))
    event.preventDefault()
    if (hash !== window.location.hash) history.pushState(null, '', hash)
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    lenis.current.scrollTo(target)
  }

  return (
    <div className={reducedMotion ? 'preview' : 'preview preview-motion'} ref={root} onClick={onAnchor}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#signal" aria-label="Portfolio, back to Signal">Portfolio</a>
          <nav aria-label="Preview sections">
            {reviewLinks.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <ResumeLink className="header-resume" />
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Hero reducedMotion={reducedMotion} />
        <Portrait reducedMotion={reducedMotion} />
        <Projects />
      </main>
      <footer className="shell site-footer">
        <a href="/">Full portfolio</a>
        <nav aria-label="More from the portfolio">
          {navLinks.filter(({ id }) => !reviewSections.includes(id)).map(({ id, label }) => (
            <a key={id} href={`/#${id}`}>{label}</a>
          ))}
        </nav>
      </footer>
    </div>
  )
}

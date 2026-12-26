import gsap from 'gsap'
import { duration, ease } from './tokens'
import { splitWords } from './split'

const registry = {
  timelines: new Set(),
}

function track(tl) {
  registry.timelines.add(tl)
  const prevComplete = tl.eventCallback('onComplete')
  const prevInterrupt = tl.eventCallback('onInterrupt')
  const remove = () => registry.timelines.delete(tl)
  tl.eventCallback('onComplete', () => {
    remove()
    if (typeof prevComplete === 'function') prevComplete()
  })
  tl.eventCallback('onInterrupt', () => {
    remove()
    if (typeof prevInterrupt === 'function') prevInterrupt()
  })
  return tl
}

export function createNamedTimeline(name, vars = {}) {
  const tl = gsap.timeline({
    ...vars,
    defaults: { ease: ease.out, ...(vars.defaults || {}) },
  })
  tl.data = { id: name }
  return track(tl)
}

export function playLoaderTimeline(
  {
    root,
    bar,
    percent,
    label,
    theme,
  },
  { reducedMotion = false, onComplete } = {},
) {
  const finish = () => onComplete?.()

  if (reducedMotion) {
    if (percent) percent.textContent = '100'
    if (bar) gsap.set(bar, { scaleX: 1 })
    const tl = createNamedTimeline('loader:reduced')
    tl.to(root, { opacity: 0, duration: 0.25, ease: ease.soft }).add(finish)
    return tl
  }

  const state = { value: 0 }
  gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })
  gsap.set([label, theme, percent], { opacity: 0, y: 12 })

  const tl = createNamedTimeline('loader:cinematic')

  tl.to([label, theme], {
    opacity: 1,
    y: 0,
    duration: 0.55,
    stagger: 0.08,
    ease: ease.out,
  })
    .to(
      percent,
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: ease.out,
      },
      '-=0.35',
    )
    .to(
      state,
      {
        value: 100,
        duration: duration.loader,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(state.value)
          if (percent) percent.textContent = String(v)
          if (bar) gsap.set(bar, { scaleX: state.value / 100 })
        },
      },
      '-=0.15',
    )
    .to(root, {
      yPercent: -110,
      duration: 0.95,
      ease: ease.cinematic,
    })
    .set(root, { autoAlpha: 0 })
    .add(finish)

  // Hard failsafe — never leave user stuck on loader
  const failsafe = window.setTimeout(() => {
    if (tl.isActive()) {
      tl.progress(1)
    }
  }, 5000)

  const prevComplete = tl.eventCallback('onComplete')
  tl.eventCallback('onComplete', () => {
    window.clearTimeout(failsafe)
    if (typeof prevComplete === 'function') prevComplete()
  })

  return tl
}

export function playHeroIntro(hero) {
  const intro = gsap.context(() => {
    if (window.scrollY < hero.offsetHeight) {
      gsap.from(hero.querySelectorAll('[data-hero="name"]'), {
        opacity: 0.45, y: 12, duration: 0.48, stagger: 0.065, ease: ease.out,
        clearProps: 'transform,opacity',
      })
      gsap.from(hero.querySelector('[data-hero="portrait"]'), {
        opacity: 0.55, duration: 0.6, ease: ease.out, clearProps: 'opacity',
      })
    }

    // Only the two hero actions follow a mouse. Measure once on entry.
    const media = gsap.matchMedia()
    media.add('(hover: hover) and (pointer: fine)', () => {
      const listeners = new AbortController()
      hero.querySelectorAll('.hero-action').forEach((button) => {
        const moveX = gsap.quickTo(button, 'x', { duration: 0.24, ease: ease.out })
        const moveY = gsap.quickTo(button, 'y', { duration: 0.24, ease: ease.out })
        let bounds
        const reset = () => {
          bounds = null
          moveX(0)
          moveY(0)
        }
        const options = { signal: listeners.signal }
        button.addEventListener('pointerenter', (event) => {
          if (event.pointerType === 'mouse') bounds = button.getBoundingClientRect()
        }, options)
        button.addEventListener('pointermove', (event) => {
          if (!bounds || event.pointerType !== 'mouse') return
          moveX(gsap.utils.clamp(-3, 3, ((event.clientX - bounds.left) / bounds.width - 0.5) * 6))
          moveY(gsap.utils.clamp(-2, 2, ((event.clientY - bounds.top) / bounds.height - 0.5) * 4))
        }, options)
        button.addEventListener('pointerleave', reset, options)
        button.addEventListener('pointercancel', reset, options)
        button.addEventListener('focus', reset, options)
      })
      return () => listeners.abort()
    })
    return () => media.revert()
  }, hero)

  return () => intro.revert()
}

export function initScrollStory() {
  // Leave offscreen content intact. Only headings and screenshots animate on entry.
  const context = gsap.context(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        context.add(() => {
          if (target.hasAttribute('data-project-image')) {
            gsap.fromTo(target,
              { clipPath: 'inset(0% 0% 10% 0%)', opacity: 0.6 },
              {
                clipPath: 'inset(0% 0% 0% 0%)', opacity: 1,
                duration: 0.55, ease: ease.out, clearProps: 'clipPath,opacity',
              },
            )
            return
          }

          const text = target.textContent
          const words = splitWords(target)
          gsap.from(words, {
            yPercent: 40, opacity: 0.4, duration: 0.42, stagger: 0.045,
            ease: ease.out, clearProps: 'transform,opacity',
          })
          return () => {
            target.textContent = text
            target.removeAttribute('aria-label')
          }
        })
      }
    })

    document.querySelectorAll('[data-split-title], [data-project-image]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })

  return () => context.revert()
}

export { gsap }
export { ScrollTrigger } from 'gsap/ScrollTrigger'

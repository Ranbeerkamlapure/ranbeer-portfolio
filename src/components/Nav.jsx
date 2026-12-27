import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(navLinks[0].id)
  const toggle = useRef(null)
  const progress = useRef(null)

  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id))
    let positions
    let bottom
    let activeId
    let frame = 0

    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const ratio = Math.min(1, y / bottom)
      progress.current.style.transform = `scaleX(${ratio})`

      // The final section may be too short to cross the usual active-link line.
      const index = y >= bottom - 2 ? positions.length - 1 : positions.findLastIndex(top => top <= y)
      const id = navLinks[Math.max(0, index)].id
      if (id !== activeId) {
        activeId = id
        setActive(id)
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Only remeasure on layout changes, including fonts and the learning disclosure.
    function measure() {
      const marker = Math.max(74, window.innerHeight / 3)
      positions = sections.map(el => el.getBoundingClientRect().top + window.scrollY - marker)
      bottom = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      schedule()
    }

    const observer = new ResizeObserver(measure)
    sections.forEach(section => observer.observe(section))
    observer.observe(document.body)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setOpen(false)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', close)
    return () => {
      desktop.removeEventListener('change', close)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-void"
    >
      {open && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full h-dvh bg-black/60 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <nav
        aria-label="Primary"
        className="section-pad relative mx-auto flex h-(--header-height) max-w-7xl items-center justify-between"
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            toggle.current?.focus()
          }
        }}
        onBlur={(event) => {
          if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false)
          }
        }}
      >
        <a
          href="#signal"
          onClick={() => setOpen(false)}
          className="nav-brand font-display text-[1.4rem] font-semibold tracking-[-0.055em] text-soft"
        >
          Portfolio
        </a>
        <button
          ref={toggle}
          type="button"
          className="flex size-11 items-center justify-center text-soft lg:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
        </button>
        <div
          id="nav-links"
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain border-y border-rule bg-graphite px-5 pb-6 sm:px-8 lg:contents ${open ? 'block' : 'hidden'}`}
        >
          <ul className="lg:absolute lg:top-0 lg:left-1/2 lg:flex lg:h-full lg:-translate-x-1/2 lg:gap-6 xl:gap-10">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className="nav-link"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/Ranbeer_Kamlapure_Resume.pdf"
            download="Ranbeer_Kamlapure_Resume.pdf"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex min-h-11 items-center gap-2.5 border border-rule px-4 font-mono text-xs text-chrome transition-colors hover:border-electric hover:text-soft motion-reduce:transition-none lg:mt-0"
          >
            <Download size={15} aria-hidden />
            Download Resume
          </a>
        </div>
      </nav>
      <div ref={progress} className="scroll-progress" aria-hidden />
    </header>
  )
}

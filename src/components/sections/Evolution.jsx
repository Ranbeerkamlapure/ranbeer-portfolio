import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { gsap } from 'gsap'
import { education, achievements, certifications } from '../../data/content'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { duration, ease } from '../../motion/tokens'

const dateStyle = 'mt-3 font-mono text-xs leading-5 text-silver md:mt-1 md:text-right md:text-[13px]'
const rowStyle = 'md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-8'

function useEducationReveals(section) {
  const reducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reducedMotion) return

    const context = gsap.context(() => {}, section)
    const observer = new IntersectionObserver((entries) => {
      const rows = entries.filter(entry => entry.isIntersecting).map(entry => entry.target)
      if (!rows.length) return
      rows.forEach(row => observer.unobserve(row))

      context.add(() => {
        gsap.from(rows, {
          opacity: 0.45, y: 8, stagger: 0.055, duration: duration.short,
          ease: ease.out, clearProps: 'transform,opacity',
        })
        for (const row of rows) {
          const line = row.querySelector('[data-timeline-line]')
          if (line) {
            gsap.from(line, {
              scaleY: 0, transformOrigin: 'top', duration: duration.medium,
              ease: ease.out, clearProps: 'transform,transformOrigin',
            })
          }
        }
      })
    })

    section.current.querySelectorAll('li').forEach(row => observer.observe(row))
    return () => {
      observer.disconnect()
      context.revert()
    }
  }, [section, reducedMotion])
}

function Certificate({ item }) {
  const [date, ...details] = item.when.split(' \u00b7 ')
  const linked = item.url?.startsWith('https://')

  return (
    <li className="grid gap-1.5 py-5 lg:grid-cols-[minmax(0,1fr)_15rem_12rem] lg:items-baseline lg:gap-6">
      <h4 className="font-display text-lg leading-snug tracking-tight text-balance text-soft">
        {linked ? (
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-ice focus-visible:text-ice motion-reduce:transition-none"
          >
            {item.title}
            <ArrowUpRight aria-hidden size={15} className="shrink-0" />
          </a>
        ) : item.title}
      </h4>
      <p className="text-sm text-silver">{item.org}</p>
      <p className="font-mono text-xs leading-5 text-silver lg:text-right">
        {date}
        {details.length > 0 && <span className="mt-1 block">{details.join(' \u00b7 ')}</span>}
      </p>
    </li>
  )
}

export default function Evolution() {
  const section = useRef(null)
  useEducationReveals(section)

  return (
    <section
      ref={section}
      id="evolution"
      data-section
      aria-labelledby="education-title"
      className="section-pad section-rule py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 sm:mb-14">
          <span className="about-number" data-reveal-heading aria-hidden>04</span>
          <h2 id="education-title" className="section-title" data-reveal-heading data-split-title>
            Education
          </h2>
        </header>

        <ol aria-label="Qualifications">
          {education.map((item, index) => {
            const [date, ...details] = item.meta.split(' \u00b7 ')
            const current = date.startsWith('Expected')
            return (
              <li key={item.title} className="relative pb-10 pl-7 last:pb-0 sm:pl-10">
                {index < education.length - 1 && (
                  <span aria-hidden data-timeline-line className="absolute top-3.5 left-[5px] h-full w-px bg-rule" />
                )}
                <span
                  aria-hidden
                  className={`absolute top-2 left-0 size-[11px] rounded-full border-2 ${
                    current ? 'border-electric bg-electric ring-4 ring-ambient/40' : 'border-silver/60 bg-void'
                  }`}
                />
                <div className={rowStyle}>
                  <div>
                    <h3 className="font-display text-xl leading-snug tracking-tight text-balance sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-pretty text-chrome sm:text-base">{item.place}</p>
                    {details.length > 0 && (
                      <p className="mt-2 text-sm leading-relaxed text-pretty text-silver">{details.join(' \u00b7 ')}</p>
                    )}
                  </div>
                  <p className={dateStyle}>{date}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-12 border-t border-rule pt-9 sm:mt-14 sm:pt-11">
          <h3 className="font-display text-2xl tracking-tight sm:text-3xl">Achievements</h3>
          <ul className="mt-6 space-y-6">
            {achievements.map(item => (
              <li key={item.title} className="relative pl-7 sm:pl-10">
                <Trophy aria-hidden size={18} strokeWidth={1.5} className="absolute top-1 left-0 text-silver" />
                <div className={rowStyle}>
                  <div>
                    <h4 className="font-display text-xl tracking-tight text-balance">{item.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-silver">{item.detail}</p>
                  </div>
                  <p className={dateStyle}>{item.year}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 sm:mt-14">
          <h3 className="mb-5 font-display text-2xl tracking-tight sm:text-3xl">Certifications</h3>
          <ul className="divide-y divide-rule border-y border-rule">
            {certifications.map(item => <Certificate key={item.title} item={item} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}

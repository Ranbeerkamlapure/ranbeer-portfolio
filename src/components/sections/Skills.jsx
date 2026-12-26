import { ChevronDown } from 'lucide-react'
import { skillGroups, interests } from '../../data/content'
import SkillIcon from '../SkillIcon'

export default function Skills() {
  return (
    <section id="craft" data-section aria-labelledby="stack-title" className="section-pad pb-20 sm:pb-28">
      <div className="about-spread border-t border-rule pt-12 sm:pt-16">
        <header>
          <span className="about-number" data-reveal-heading aria-hidden>02</span>
          <h2 id="stack-title" className="section-title" data-reveal-heading data-split-title>
            Tech stack
          </h2>
        </header>

        <div>
          <a href="#practice" className="sr-only focus:not-sr-only">Skip technology list</a>
          {skillGroups.map(({ label, items }) => (
            <div key={label} data-reveal-block className="grid gap-2 border-b border-rule py-4 first-of-type:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-5">
              <h3 className="text-sm font-medium leading-8 text-silver">{label}</h3>
              <ul aria-label={label} className="grid grid-cols-2 items-start gap-x-3 gap-y-1 sm:flex sm:flex-wrap sm:gap-x-5">
                {items.map((item) => (
                  <li key={item} tabIndex={0} className="stack-item">
                    <SkillIcon name={item} size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <details className="group pt-4">
            <summary id="practice" className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-sm text-chrome hover:text-ice focus-visible:text-ice">
              What I’m learning
              <ChevronDown size={16} className="text-iris group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-3 pt-3 text-base leading-relaxed text-silver">
              {interests.map((item) => <p key={item}>{item}</p>)}
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}

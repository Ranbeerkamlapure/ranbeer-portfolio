import { ArrowDownRight, MapPin } from 'lucide-react'
import { profile } from '../../data/content'

export default function About() {
  const [intro, ...background] = profile.about

  return (
    <section id="human" data-section aria-labelledby="about-title" className="section-pad section-rule pt-20 sm:pt-28">
      <div className="about-spread pb-12 sm:pb-16">
        <header>
          <span className="about-number" data-reveal-heading aria-hidden>01</span>
          <h2 id="about-title" className="section-title" data-reveal-heading data-split-title>
            About me
          </h2>
          <p data-reveal-heading className="mt-3 flex items-center gap-2 text-sm text-silver">
            <MapPin size={15} aria-hidden />
            {profile.location}
          </p>
        </header>

        <div className="space-y-5 text-base leading-relaxed text-silver sm:text-lg">
          <p data-reveal className="font-display text-xl leading-snug tracking-tight text-balance text-soft sm:text-2xl">
            {intro}
          </p>
          {background.map((para) => (
            <p key={para} data-reveal>{para}</p>
          ))}
          <a
            href="#evolution"
            data-reveal
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-chrome underline decoration-electric underline-offset-8 transition-colors hover:text-ice focus-visible:text-ice motion-reduce:transition-none"
          >
            Education, achievements &amp; certifications
            <ArrowDownRight size={16} className="shrink-0 text-iris" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}

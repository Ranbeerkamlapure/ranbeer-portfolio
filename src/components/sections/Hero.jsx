import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/content'
import HeroPortrait from '../HeroPortrait'
import { GitHubIcon, LinkedInIcon } from '../Icons'

export default function Hero() {
  return (
    <section
      id="signal"
      data-section
      className="chrome-gradient flex min-h-[100svh] items-center overflow-hidden pt-28 sm:pt-32 lg:pt-[4.5rem]"
    >
      <div className="section-pad mx-auto grid w-full max-w-7xl items-center lg:grid-cols-[56%_44%]">
        <div className="relative z-10 min-w-0 lg:py-16">
          <h1 className="display-title" aria-label={profile.name}>
            {profile.name.split(' ').map((word) => (
              <span key={word} data-hero="name" className="block">{word}</span>
            ))}
          </h1>

          <p
            data-hero="headline"
            className="mt-6 max-w-[39ch] text-balance text-base leading-relaxed text-silver sm:text-xl lg:mt-8"
          >
            {profile.headline}
          </p>

          <div data-hero="ctas" className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <a href="#proof" className="hero-action primary-action">
              View Projects <ArrowUpRight size={18} aria-hidden />
            </a>
            <a
              href="/Ranbeer_Kamlapure_Resume.pdf"
              download="Ranbeer_Kamlapure_Resume.pdf"
              className="hero-action border border-white/20 hover:border-iris hover:text-ice"
            >
              Download Resume <ArrowDown size={18} aria-hidden />
            </a>
          </div>

          <div data-hero="socials" className="mt-5 flex gap-6 sm:mt-7">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hero-social">
              <GitHubIcon /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hero-social">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>

        <HeroPortrait />
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import { projects } from '../../data/content'
import { GitHubIcon } from '../Icons'

function ProjectLinks({ project }) {
  const { title, github, demo } = project
  return (
    <div className="flex flex-wrap items-center gap-x-6">
      <a href={github} target="_blank" rel="noreferrer" className="project-link" aria-label={`${title} on GitHub`}>
        <GitHubIcon /> GitHub
      </a>
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer" className="project-link project-demo" aria-label={`${title} live demo`}>
          Live demo <ArrowUpRight size={17} aria-hidden />
        </a>
      )}
    </div>
  )
}

function ProjectPreview({ project }) {
  const dialog = useRef(null)
  const { title, screenshot } = project
  const image = (
    <img
      src={screenshot.src}
      alt={screenshot.alt}
      width={screenshot.width}
      height={screenshot.height}
      loading="lazy"
      decoding="async"
    />
  )

  return (
    <div className="project-preview">
      <button
        type="button"
        className="project-zoom"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${title} screenshot`}
        onClick={() => dialog.current.showModal()}
      >
        <span data-project-image className="block">{image}</span>
        <span className="mt-4 flex items-center justify-between gap-2 text-sm text-silver">
          {screenshot.caption}
          <Maximize2 size={15} aria-hidden />
        </span>
      </button>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-label={`${title} screenshot`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close()
        }}
      >
        <div className="flex items-center justify-between gap-3 py-2 pl-3 text-sm text-chrome">
          {title} · {screenshot.caption}
          <form method="dialog">
            <button className="grid size-11 place-items-center hover:text-ice" aria-label="Close screenshot">
              <X size={20} aria-hidden />
            </button>
          </form>
        </div>
        {image}
      </dialog>
    </div>
  )
}

function FeaturedProject({ project, number }) {
  return (
    <article className="project-feature" aria-labelledby={project.id}>
      <header className="project-heading">
        <h3 id={project.id} className="flex items-center gap-4 font-display text-4xl tracking-[-0.05em] sm:text-5xl">
          <span className="project-index" aria-hidden>{String(number).padStart(2, '0')}</span>
          {project.title}
        </h3>
        <p className="mt-3 text-base text-chrome sm:text-lg">{project.role}</p>
      </header>

      <ProjectPreview project={project} />

      <div className="project-copy">
        <p className="leading-relaxed text-silver">{project.problem}</p>
        <h4 className="mt-6 text-sm font-semibold text-soft">Engineering decisions</h4>
        <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-silver">
          {project.decisions.map((decision) => <li key={decision} className="project-decision">{decision}</li>)}
        </ul>
        <ul className="project-stack" aria-label="Technology stack">
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section id="proof" data-section aria-labelledby="projects-title" className="section-pad section-rule py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 sm:mb-14">
          <span className="about-number" data-reveal-heading aria-hidden>03</span>
          <h2 id="projects-title" className="section-title" data-reveal-heading data-split-title>
            Selected projects
          </h2>
        </header>

        <div>
          {featured.map((project, index) => (
            <FeaturedProject key={project.id} project={project} number={index + 1} />
          ))}
        </div>

        <h3 className="mt-16 mb-6 font-display text-2xl tracking-tight sm:text-3xl">Other projects</h3>
        <ul className="divide-y divide-rule border-y border-rule">
          {others.map((project) => (
            <li key={project.id} className="grid items-center gap-3 py-5 lg:grid-cols-[14rem_1fr_13rem] lg:gap-8">
              <div>
                <h4 className="font-display text-xl tracking-tight">{project.title}</h4>
                <p className="mt-1 font-mono text-xs text-silver">{project.status}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-silver">{project.summary}</p>
              <div className="lg:justify-self-end"><ProjectLinks project={project} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

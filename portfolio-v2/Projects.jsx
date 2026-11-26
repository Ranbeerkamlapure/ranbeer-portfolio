import { ExternalLink } from 'lucide-react'
import { projects } from '../src/data/content'
import { GitHubIcon } from '../src/components/Icons'

function ProjectArtwork({ id }) {
  return (
    <div className={`project-art project-art--${id}`} data-project-art aria-hidden="true">
      <div className="project-art-inner" data-project-art-inner>
        {id === 'orbit' ? (
          <div className="architecture">
            <div className="architecture-back" />
            <div className="architecture-front" />
            <div className="architecture-side" />
          </div>
        ) : (
          <div className="paper-stack">
            <div className="paper paper-back" />
            <div className="paper paper-mid" />
            <div className="paper paper-front"><span /><span /><span /><span /><span /></div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="chapter projects shell" id="proof" aria-labelledby="project-title">
      <div className="chapter-rule"><span>The Proof</span></div>
      <div className="project-heading">
        <h2 id="project-title">Projects that show how I think in code.</h2>
        <p>Accurate status only. Missing demos and repos are flagged — nothing invented.</p>
      </div>
      <div className="projects-list">
        {projects.map((project) => (
          <article className={project.featured ? 'project project-featured' : 'project'} key={project.id}>
            {project.featured && <ProjectArtwork id={project.id} />}
            <div className="project-content">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                <span className="project-status">{project.status}</span>
              </div>
              <p className="project-role">{project.role}</p>
              <p className="project-summary">{project.summary}</p>
              <ul className="project-stack" aria-label="Technology stack">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <ul className="project-notes">
                {project.notes.map((note) => <li key={note}>{note}</li>)}
              </ul>
              <div className="project-links">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} repository`}>
                    <GitHubIcon /> Repo
                  </a>
                ) : <span>Repo pending</span>}
                {project.demo ? (
                  <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} demo`}>
                    <ExternalLink size={15} aria-hidden /> Demo
                  </a>
                ) : <span>No live demo</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import projects from '../data/projects'
import './Project.css'

function Project() {
  return (
    <main className="project">
      <div className="project-container">
        <div className="project-header">
          <p className="project-subtitle">MY WORKS</p>
          <h1 className="project-title">Projects</h1>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <span className="project-semester">{project.semester}</span>
              <h2 className="project-card-title">{project.name}</h2>
              <p className="project-card-desc">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="project-tech-badge">{t}</span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Lihat Project &rarr;
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Project

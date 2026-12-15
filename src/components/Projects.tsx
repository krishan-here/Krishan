import { projects, type Project } from '../data/portfolio';

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className={`project-preview preview-${project.id}`}
      role='img'
      aria-label={`${project.previewLabel} preview placeholder`}>
      <div className='preview-window'>
        <div className='preview-top'>
          <span />
          <span />
          <span />
        </div>
        <div className='preview-layout'>
          {project.imageUrl ? (
            <img
              className='preview-image'
              src={`/${project.imageUrl}`}
              alt=''
            />
          ) : (
            <>
              <div className='preview-nav' />
              <div className='preview-main'>
                <span className='preview-pill'>
                  {project.category.split('/')[0]}
                </span>
                <strong>{project.previewLabel}</strong>
                <i />
                <i />
              </div>
              <div className='preview-side' />
            </>
          )}
        </div>
      </div>
      <span className='preview-caption'>{project.previewLabel}</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`project-card ${project.featured ? 'project-featured' : ''}`}>
      <ProjectPreview project={project} />
      <div className='project-content'>
        <div className='project-meta'>
          <span>{project.category}</span>
          <span className='project-status'>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p className='project-description'>{project.description}</p>
        <p className='project-contribution'>
          <strong>Contribution:</strong> {project.contribution}
        </p>
        <div
          className='technology-list'
          aria-label='Technologies'>
          {project.technologies.length > 0 ? (
            project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))
          ) : (
            <span className='technology-pending'>{project.technologyNote}</span>
          )}
        </div>
        <div className='project-links'>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target='_blank'
              rel='noreferrer'>
              View Demo <span aria-hidden='true'>↗</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target='_blank'
              rel='noreferrer'>
              GitHub <span aria-hidden='true'>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      className='section'
      id='work'>
      <div className='section-heading section-heading-row'>
        <div>
          <p className='section-kicker'>Selected work</p>
          <h2>Selected Work</h2>
        </div>
        <p>
          A selection of projects that demonstrate my approach to building
          useful, thoughtful digital experiences.
        </p>
      </div>
      <div className='projects-grid'>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

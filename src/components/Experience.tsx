import { experience } from '../data/portfolio'

export function Experience() {
  return (
    <section className="section experience-section">
      <div className="section-heading">
        <p className="section-kicker">Experience</p>
        <h2>Experience</h2>
      </div>
      {experience.map((entry) => (
        <article
          className="experience-entry"
          key={`${entry.company}-${entry.duration}`}
        >
          <div>
            <p className="experience-role">{entry.role}</p>
            <p className="experience-company">{entry.company}</p>
          </div>
          <p className="experience-duration">{entry.duration}</p>
          <p>{entry.description}</p>
        </article>
      ))}
    </section>
  )
}

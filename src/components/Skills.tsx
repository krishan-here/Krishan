import { skillGroups } from '../data/portfolio'

export function Skills() {
  return (
    <section className="section skills-section">
      <div className="section-heading">
        <p className="section-kicker">Capabilities</p>
        <h2>Tools I Work With</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

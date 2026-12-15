import { processSteps } from '../data/portfolio'

export function Process() {
  return (
    <section className="section process-section">
      <div className="section-heading">
        <p className="section-kicker">Process</p>
        <h2>A Clear Process, From Idea to Launch</h2>
      </div>
      <div className="process-grid">
        {processSteps.map((step) => (
          <article key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

import { services } from '../data/portfolio'

export function Services() {
  return (
    <section className="section section-bordered" id="services">
      <div className="section-heading">
        <p className="section-kicker">Services</p>
        <h2>How I Can Help</h2>
        <p>
          From a business website to a custom web application, I can help turn
          your requirements into a useful, polished product.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article className="service-item" key={service.number}>
            <div className="service-number">{service.number}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

import { personal } from '../data/portfolio';

export function About() {
  return (
    <section
      className='section about-section'
      id='about'>
      <div className='about-statement'>
        <p className='section-kicker'>About</p>
        <h2>A Little About Me</h2>
        <p className='about-lead'>
          I&apos;m a web developer with more than 3+ years of professional
          experience building web experiences.
        </p>
      </div>
      <div className='about-copy'>
        <p>
          My work spans frontend development, backend functionality, and turning
          ideas or requirements into practical digital products.
        </p>
        <p>
          I enjoy solving problems, improving existing products, and building
          tools that make things simpler for the people using them.
        </p>
        <div className='about-details'>
          <span>{personal.location}</span>
          <span>Frontend · Backend · Product thinking</span>
        </div>
      </div>
    </section>
  );
}

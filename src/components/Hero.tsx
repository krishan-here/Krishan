import { useEffect, useState } from 'react';
import { heroPhrases, personal } from '../data/portfolio';

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((current) => (current + 1) % heroPhrases.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section
      className='hero section'
      id='top'>
      <div className='hero-copy'>
        <p className='eyebrow'>
          <span
            className='status-dot'
            aria-hidden='true'
          />
          {personal.availability}
        </p>
        <h1
          aria-label={`I build modern websites and web applications that ${heroPhrases[0]}`}>
          <span className='hero-fixed-line'>
            I build modern websites and web applications that
          </span>
          <span
            className='rotating-text'
            aria-hidden='true'>
            <span
              key={phraseIndex}
              className='rotating-text-inner'>
              {heroPhrases[phraseIndex]}
            </span>
          </span>
        </h1>
        <p className='hero-intro'>
          Full-stack developer focused on building thoughtful, reliable digital
          experiences — from business websites to web applications.
        </p>
        <div className='hero-actions'>
          <a
            className='button'
            href='#work'>
            View My Work
          </a>
          <a
            className='text-link'
            href='#contact'>
            Let&apos;s Work Together <span aria-hidden='true'>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

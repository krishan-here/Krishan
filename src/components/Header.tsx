import { useEffect, useState } from 'react';
import { navigation, personal } from '../data/portfolio';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='site-header'>
      <a
        className='brand'
        href='#top'
        onClick={closeMenu}
        aria-label='Go to top'>
        <span
          className='brand-mark'
          aria-hidden='true'>
          K
        </span>
        <span>{personal.brand}</span>
      </a>

      <button
        className='menu-button'
        type='button'
        aria-expanded={menuOpen}
        aria-controls='primary-navigation'
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}>
        <span />
        <span />
      </button>

      <nav
        id='primary-navigation'
        className={`primary-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label='Primary navigation'>
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <ThemeSwitcher />
        <a
          className='button button-small'
          href='#contact'
          onClick={closeMenu}>
          Let&apos;s Talk
        </a>
      </nav>
    </header>
  );
}

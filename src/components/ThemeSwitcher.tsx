import { useTheme, type Theme } from '../ThemeContext'

const icons = {
  modern: (
    <svg viewBox='0 0 16 16' aria-hidden='true'>
      <path d='M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z' fill='currentColor' />
    </svg>
  ),
  retro: (
    <svg viewBox='0 0 16 16' aria-hidden='true'>
      <rect x='1.5' y='2' width='13' height='10' fill='none' stroke='currentColor' />
      <path d='M5 14h6M8 12v2M4 5h8M4 7h5' fill='none' stroke='currentColor' />
    </svg>
  ),
  newspaper: (
    <svg viewBox='0 0 16 16' aria-hidden='true'>
      <path d='M2 3h12v10H2zM4 5h3v3H4zM9 5h3M9 8h3M4 10h8' fill='none' stroke='currentColor' />
    </svg>
  ),
}

const options: { value: Theme; label: string }[] = [
  { value: 'modern', label: 'Modern' },
  { value: 'retro', label: '90s' },
  { value: 'newspaper', label: 'News' },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className='theme-switcher' role='group' aria-label='Switch site theme' title='Switch site theme'>
      <svg className='theme-palette-icon' viewBox='0 0 16 16' aria-hidden='true'>
        <path d='M8 1.5a6.5 6.5 0 1 0 0 13h1.1a1.7 1.7 0 0 0 1.2-2.9 1.1 1.1 0 0 1 .8-1.9H12A3 3 0 0 0 15 6.8 6.5 6.5 0 0 0 8 1.5Z' fill='none' stroke='currentColor' />
        <circle cx='5' cy='6' r='.8' fill='currentColor' />
        <circle cx='8' cy='4.5' r='.8' fill='currentColor' />
        <circle cx='11' cy='6' r='.8' fill='currentColor' />
      </svg>
      <div className='theme-options'>
        {options.map((option) => (
          <button
            key={option.value}
            type='button'
            className={`theme-option ${theme === option.value ? 'is-active' : ''}`}
            aria-label={`${option.label} theme`}
            aria-pressed={theme === option.value}
            onClick={() => setTheme(option.value)}>
            <span className='theme-option-icon'>{icons[option.value]}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

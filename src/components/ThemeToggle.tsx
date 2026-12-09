import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../theme'

type ThemeToggleProps = {
  className?: string
  withLabel?: boolean
}

/** Accessible dark/light switch used in the desktop bar and the mobile menu. */
export function ThemeToggle({ className = '', withLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className={`theme-toggle${withLabel ? ' theme-toggle-labeled' : ''} ${className}`.trim()}
      onClick={toggleTheme}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        <Moon className="icon-moon" size={17} />
        <Sun className="icon-sun" size={17} />
      </span>
      {withLabel && <span className="theme-toggle-text">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  )
}

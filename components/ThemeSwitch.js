import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

const themes = [
  {
    id: 'dark',
    label: 'Dark',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20 15.2A8.4 8.4 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'dusk',
    label: 'Dusk',
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M6 15a6 6 0 0 1 12 0M2 15h20M5 19h14M12 3v2M4 7l1.5 1.5M20 7l-1.5 1.5" />
      </svg>
    ),
  },
  {
    id: 'light',
    label: 'Light',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 2v2.3M12 19.7V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.3M19.7 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  const current = mounted ? theme || resolvedTheme || 'light' : 'light'

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Reading theme">
      {themes.map((item) => (
        <label key={item.id} title={item.label}>
          <input
            type="radio"
            name="theme"
            value={item.id}
            aria-label={item.label}
            checked={current === item.id}
            onChange={() => setTheme(item.id)}
          />
          {item.icon}
        </label>
      ))}
    </div>
  )
}

export default ThemeSwitch

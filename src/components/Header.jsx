import { useTheme } from '../context/ThemeContext'

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-2.5">
        <img src="/favicon.svg" alt="SkyCast logo" className="h-8 w-8" />
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          SkyCast
        </h1>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <span>{theme === 'light' ? '🌙' : '☀️'}</span>
        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
      </button>
    </header>
  )
}
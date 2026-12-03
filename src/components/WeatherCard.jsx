import { useFavoritesStore } from '../store/favoritesStore'
import { getWeatherInfo } from '../utils/weatherCodes'

export default function WeatherCard({ weather }) {
  const favorites = useFavoritesStore((state) => state.favorites)
  const addFavorite = useFavoritesStore((state) => state.addFavorite)
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite)

  const isFavorite = favorites.some(
    (item) => item.name.toLowerCase() === weather.name.toLowerCase()
  )

  const { emoji, label } = getWeatherInfo(weather.weatherCode)

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(weather.name)
    } else {
      addFavorite({
        name: weather.name,
        country: weather.country,
      })
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {weather.name}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {weather.country}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleFavorite}
          className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
            isFavorite
              ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-700/50 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span>⭐</span>
          <span>{isFavorite ? 'Saved' : 'Favorite'}</span>
        </button>
      </div>

      <div className="my-6 flex items-center gap-4">
        <span className="text-6xl" role="img" aria-label={label}>
          {emoji}
        </span>
        <div>
          <p className="text-4xl font-extrabold text-slate-900 dark:text-white">
            {weather.temperature}°C
          </p>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 dark:border-slate-700">
        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/50">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Humidity
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100">
            💧 {weather.humidity}%
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-900/50">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Wind Speed
          </p>
          <p className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100">
            💨 {weather.windSpeed} km/h
          </p>
        </div>
      </div>
    </section>
  )
}
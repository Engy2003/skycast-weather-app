import { useFavoritesStore } from '../store/favoritesStore'

export default function FavoritesList({ onSelectCity }) {
  const favorites = useFavoritesStore((state) => state.favorites)
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
        ⭐ Favorite Cities
      </h3>

      {favorites.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          No favorite cities yet. Click the star button on any city to save it here.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {favorites.map((city) => (
            <li
              key={city.name}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 transition hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900/50 dark:hover:border-sky-600"
            >
              <button
                type="button"
                onClick={() => onSelectCity(city.name)}
                className="flex-1 text-left font-medium text-slate-800 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
              >
                {city.name}
                {city.country && (
                  <span className="ml-2 text-xs font-normal text-slate-400">
                    {city.country}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => removeFavorite(city.name)}
                aria-label={`Remove ${city.name}`}
                className="ml-3 rounded-lg px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-500/20"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
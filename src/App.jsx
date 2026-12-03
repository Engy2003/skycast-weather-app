import { useEffect, useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import FavoritesList from './components/FavoritesList'

export default function App() {
  const [cityInput, setCityInput] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async (cityName) => {
    setLoading(true)
    setError('')

    try {
      const geoUrl = `${import.meta.env.VITE_GEO_URL}/search?name=${encodeURIComponent(cityName)}&count=1`
      const geoResponse = await fetch(geoUrl)
      if (!geoResponse.ok) {
        throw new Error('Failed to fetch city coordinates.')
      }

      const geoData = await geoResponse.json()
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${cityName}" was not found. Please check the spelling.`)
      }

      const { name, country, latitude, longitude } = geoData.results[0]

      const weatherUrl = `${import.meta.env.VITE_WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      const weatherResponse = await fetch(weatherUrl)
      if (!weatherResponse.ok) {
        throw new Error('Failed to fetch weather forecast.')
      }

      const weatherData = await weatherResponse.json()

      setWeather({
        name,
        country: country || '',
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        weatherCode: weatherData.current.weather_code,
      })
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching weather data.')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather('Cairo')
  }, [])

  const handleSelectFavorite = (cityName) => {
    setCityInput(cityName)
    fetchWeather(cityName)
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-xl px-4 pb-12">
        <Header />

        <main className="space-y-6">
          <SearchBar
            cityInput={cityInput}
            setCityInput={setCityInput}
            onSearch={fetchWeather}
            loading={loading}
          />

          {loading && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              Loading weather data...
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
              {error}
            </div>
          )}

          {!loading && !error && weather && <WeatherCard weather={weather} />}

          <FavoritesList onSelectCity={handleSelectFavorite} />
        </main>
      </div>
    </div>
  )
}
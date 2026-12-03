export function getWeatherInfo(code) {
  if (code === 0) {
    return { emoji: '☀️', label: 'Clear Sky' }
  }
  if (code >= 1 && code <= 3) {
    return { emoji: '⛅', label: 'Partly Cloudy' }
  }
  if (code === 45 || code === 48) {
    return { emoji: '🌫️', label: 'Fog' }
  }
  if (code >= 51 && code <= 67) {
    return { emoji: '🌧️', label: 'Rain' }
  }
  if (code >= 71 && code <= 77) {
    return { emoji: '❄️', label: 'Snow' }
  }
  if (code >= 80 && code <= 82) {
    return { emoji: '🌦️', label: 'Rain Showers' }
  }
  if (code >= 95 && code <= 99) {
    return { emoji: '⛈️', label: 'Thunderstorm' }
  }
  return { emoji: '🌤️', label: 'Weather' }
}
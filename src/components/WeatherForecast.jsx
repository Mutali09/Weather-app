function WeatherForecast({ forecast }) {
  if (!forecast || forecast.length === 0) return null

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  const getWeatherIcon = (weatherCode) => {
    // Simple weather icon mapping based on OpenWeather codes
    if (weatherCode >= 200 && weatherCode < 300) return '⛈️' // Thunderstorm
    if (weatherCode >= 300 && weatherCode < 400) return '🌧️' // Drizzle
    if (weatherCode >= 500 && weatherCode < 600) return '🌧️' // Rain
    if (weatherCode >= 600 && weatherCode < 700) return '❄️' // Snow
    if (weatherCode >= 700 && weatherCode < 800) return '🌫️' // Atmosphere
    if (weatherCode === 800) return '☀️' // Clear
    if (weatherCode >= 801 && weatherCode < 900) return '☁️' // Clouds
    return '🌤️' // Default
  }

  return (
    <div className="weather-card p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.map((day, index) => (
          <div key={index} className="text-center p-4 bg-white/50 rounded-lg">
            <p className="font-medium text-gray-800 mb-2">{formatDate(day.dt)}</p>
            <div className="text-3xl mb-2">{getWeatherIcon(day.weather[0].id)}</div>
            <p className="text-2xl font-bold text-weather-primary mb-1">
              {Math.round(day.temp.max)}°C
            </p>
            <p className="text-gray-600 text-sm">
              {Math.round(day.temp.min)}°C
            </p>
            <p className="text-gray-500 text-xs capitalize mt-1">
              {day.weather[0].description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeatherForecast

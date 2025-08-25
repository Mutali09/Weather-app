import { useWeather } from '../context/WeatherContext'
import WeatherForecast from './WeatherForecast'

function WeatherDisplay() {
  const { currentWeather, forecast, loading, error, searchQuery } = useWeather()

  if (loading) {
    return (
      <div className="weather-card p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-weather-primary mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading weather data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="weather-card p-6 border-l-4 border-red-500">
        <div className="flex items-center">
          <svg className="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    )
  }

  if (!currentWeather) {
    return (
      <div className="weather-card p-8 text-center">
        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
        <p className="text-gray-600">Search for a city to see weather information</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <div className="weather-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">{searchQuery}</h2>
          <AddToFavoritesButton city={currentWeather} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-weather-primary mb-2">
              {Math.round(currentWeather.temp)}°C
            </div>
            <p className="text-xl text-gray-600 capitalize">{currentWeather.description}</p>
            <p className="text-gray-500">Feels like {Math.round(currentWeather.feels_like)}°C</p>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Humidity:</span>
              <span className="font-medium">{currentWeather.humidity}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Wind Speed:</span>
              <span className="font-medium">{currentWeather.wind_speed} m/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pressure:</span>
              <span className="font-medium">{currentWeather.pressure} hPa</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Visibility:</span>
              <span className="font-medium">{currentWeather.visibility / 1000} km</span>
            </div>
          </div>
        </div>
      </div>

      {/* Forecast */}
      {forecast && <WeatherForecast forecast={forecast} />}
    </div>
  )
}

function AddToFavoritesButton({ city }) {
  const { favorites, addFavorite, removeFavorite } = useWeather()
  const isFavorite = favorites.some(fav => fav.id === city.id)

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(city.id)
    } else {
      addFavorite({
        id: city.id,
        name: city.name,
        country: city.country,
        temp: city.temp,
        description: city.description
      })
    }
  }

  return (
    <button
      onClick={handleToggleFavorite}
      className={`p-2 rounded-full transition-colors duration-200 ${
        isFavorite
          ? 'bg-red-100 text-red-600 hover:bg-red-200'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
    >
      <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  )
}

export default WeatherDisplay

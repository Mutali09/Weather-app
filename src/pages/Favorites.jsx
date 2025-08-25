import { useWeather } from '../context/WeatherContext'
import { searchWeather } from '../services/weatherService'
import { useState } from 'react'

function Favorites() {
  const { favorites, removeFavorite, setCurrentWeather, setForecast, setSearchQuery } = useWeather()
  const [loadingCity, setLoadingCity] = useState(null)

  const handleCityClick = async (city) => {
    try {
      setLoadingCity(city.id)
      const weatherData = await searchWeather(city.name)
      setCurrentWeather(weatherData.current)
      setForecast(weatherData.forecast)
      setSearchQuery(city.name)
      // Navigate to home page (you could use useNavigate hook here)
      window.location.href = '/'
    } catch (error) {
      console.error('Failed to fetch weather for favorite city:', error)
    } finally {
      setLoadingCity(null)
    }
  }

  if (favorites.length === 0) {
    return (
      <div className="text-center">
        <div className="weather-card p-8">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Favorites Yet</h2>
          <p className="text-gray-600 mb-4">Search for a city and add it to your favorites to see it here</p>
          <a href="/" className="weather-button inline-block">Search Cities</a>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Favorite Cities</h1>
        <p className="text-gray-600">Quick access to weather information for your saved cities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((city) => (
          <div key={city.id} className="weather-card p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{city.name}</h3>
                <p className="text-gray-600 text-sm">{city.country}</p>
              </div>
              <button
                onClick={() => removeFavorite(city.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-weather-primary mb-1">
                {Math.round(city.temp)}°C
              </div>
              <p className="text-gray-600 capitalize">{city.description}</p>
            </div>

            <button
              onClick={() => handleCityClick(city)}
              disabled={loadingCity === city.id}
              className="w-full weather-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingCity === city.id ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Loading...
                </div>
              ) : (
                'View Current Weather'
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites

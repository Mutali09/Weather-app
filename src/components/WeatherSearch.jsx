import { useState } from 'react'
import { useWeather } from '../context/WeatherContext'
import { searchWeather } from '../services/weatherService'

function WeatherSearch() {
  const [city, setCity] = useState('')
  const { setLoading, setError, setCurrentWeather, setForecast, setSearchQuery } = useWeather()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!city.trim()) return

    try {
      setLoading(true)
      setError(null)
      setSearchQuery(city)
      
      const weatherData = await searchWeather(city)
      setCurrentWeather(weatherData.current)
      setForecast(weatherData.forecast)
    } catch (error) {
      setError(error.message || 'Failed to fetch weather data')
    }
  }

  return (
    <div className="weather-card p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Search Weather</h2>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="weather-input flex-1"
          required
        />
        <button type="submit" className="weather-button">
          Search
        </button>
      </form>
    </div>
  )
}

export default WeatherSearch

import axios from 'axios'

// You'll need to get your API key from https://openweathermap.org/api
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric' // Use Celsius
  }
})

export const searchWeather = async (city) => {
  try {
    if (!API_KEY) {
      throw new Error('Missing VITE_OPENWEATHER_API_KEY. Add it to your .env and restart the dev server.')
    }
    // First, get coordinates for the city
    const geoResponse = await axios.get(`https://api.openweathermap.org/geo/1.0/direct`, {
      params: {
        q: city,
        limit: 1,
        appid: API_KEY
      }
    })

    if (!geoResponse.data || geoResponse.data.length === 0) {
      throw new Error('City not found')
    }

    const { lat, lon, name, country } = geoResponse.data[0]

    // Get current weather
    const currentResponse = await weatherApi.get('/weather', {
      params: { lat, lon }
    })

    // Get 5-day forecast
    const forecastResponse = await weatherApi.get('/forecast', {
      params: { lat, lon }
    })

    // Process current weather data
    const current = {
      id: `${lat}-${lon}`,
      name,
      country,
      temp: currentResponse.data.main.temp,
      feels_like: currentResponse.data.main.feels_like,
      humidity: currentResponse.data.main.humidity,
      pressure: currentResponse.data.main.pressure,
      wind_speed: currentResponse.data.wind.speed,
      visibility: currentResponse.data.visibility,
      description: currentResponse.data.weather[0].description,
      icon: currentResponse.data.weather[0].icon
    }

    // Process forecast data (daily forecast)
    const dailyForecast = forecastResponse.data.list.filter((item, index) => index % 8 === 0).slice(0, 5)
    const forecast = dailyForecast.map(day => ({
      dt: day.dt,
      temp: {
        min: day.main.temp_min,
        max: day.main.temp_max
      },
      weather: day.weather
    }))

    return { current, forecast }
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Invalid API key. Please check your OpenWeather API key.')
    } else if (error.response?.status === 404) {
      throw new Error('City not found. Please check the spelling and try again.')
    } else if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.')
    } else {
      throw new Error(error.message || 'Failed to fetch weather data')
    }
  }
}

export const getWeatherByCoords = async (lat, lon) => {
  try {
    if (!API_KEY) {
      throw new Error('Missing VITE_OPENWEATHER_API_KEY. Add it to your .env and restart the dev server.')
    }
    const currentResponse = await weatherApi.get('/weather', { params: { lat, lon } })
    const forecastResponse = await weatherApi.get('/forecast', { params: { lat, lon } })

    const current = {
      id: `${lat}-${lon}`,
      name: currentResponse.data.name,
      country: currentResponse.data.sys.country,
      temp: currentResponse.data.main.temp,
      feels_like: currentResponse.data.main.feels_like,
      humidity: currentResponse.data.main.humidity,
      pressure: currentResponse.data.main.pressure,
      wind_speed: currentResponse.data.wind.speed,
      visibility: currentResponse.data.visibility,
      description: currentResponse.data.weather[0].description,
      icon: currentResponse.data.weather[0].icon
    }

    const dailyForecast = forecastResponse.data.list.filter((item, index) => index % 8 === 0).slice(0, 5)
    const forecast = dailyForecast.map(day => ({
      dt: day.dt,
      temp: {
        min: day.main.temp_min,
        max: day.main.temp_max
      },
      weather: day.weather
    }))

    return { current, forecast }
  } catch (error) {
    throw new Error('Failed to fetch weather data for coordinates')
  }
}

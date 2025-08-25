import { createContext, useContext, useReducer, useEffect } from 'react'

const WeatherContext = createContext()

const initialState = {
  currentWeather: null,
  forecast: null,
  favorites: JSON.parse(localStorage.getItem('weatherFavorites')) || [],
  loading: false,
  error: null,
  searchQuery: ''
}

function weatherReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_CURRENT_WEATHER':
      return { ...state, currentWeather: action.payload, loading: false, error: null }
    case 'SET_FORECAST':
      return { ...state, forecast: action.payload }
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload }
    case 'ADD_FAVORITE':
      const newFavorites = [...state.favorites, action.payload]
      localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites))
      return { ...state, favorites: newFavorites }
    case 'REMOVE_FAVORITE':
      const filteredFavorites = state.favorites.filter(fav => fav.id !== action.payload)
      localStorage.setItem('weatherFavorites', JSON.stringify(filteredFavorites))
      return { ...state, favorites: filteredFavorites }
    case 'CLEAR_WEATHER':
      return { ...state, currentWeather: null, forecast: null }
    default:
      return state
  }
}

export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(weatherReducer, initialState)

  const value = {
    ...state,
    dispatch,
    addFavorite: (city) => dispatch({ type: 'ADD_FAVORITE', payload: city }),
    removeFavorite: (cityId) => dispatch({ type: 'REMOVE_FAVORITE', payload: cityId }),
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
    setCurrentWeather: (weather) => dispatch({ type: 'SET_CURRENT_WEATHER', payload: weather }),
    setForecast: (forecast) => dispatch({ type: 'SET_FORECAST', payload: forecast }),
    setSearchQuery: (query) => dispatch({ type: 'SET_SEARCH_QUERY', payload: query }),
    clearWeather: () => dispatch({ type: 'CLEAR_WEATHER' })
  }

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeather() {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider')
  }
  return context
}

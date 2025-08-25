import WeatherSearch from '../components/WeatherSearch'
import WeatherDisplay from '../components/WeatherDisplay'

function Home() {
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome to Weather App</h1>
        <p className="text-gray-600">Get real-time weather information for any city around the world</p>
      </div>
      
      <WeatherSearch />
      <WeatherDisplay />
    </div>
  )
}

export default Home

# Weather App

A modern, responsive weather application built with React, featuring real-time weather data and a beautiful UI.

## Features

- 🌍 **City Search**: Search for weather information by city name
- 🌤️ **Current Weather**: Display current temperature, humidity, wind speed, and more
- 📅 **5-Day Forecast**: View weather predictions for the upcoming days
- ❤️ **Favorites**: Save and manage your favorite cities
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful interface built with TailwindCSS

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **OpenWeather API** - Weather data provider

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up your OpenWeather API key:
   - Go to [OpenWeather API](https://openweathermap.org/api) and sign up for a free account
   - Get your API key
   - Create a `.env` file in the root directory:
```bash
VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── WeatherSearch.jsx # City search form
│   ├── WeatherDisplay.jsx # Current weather display
│   └── WeatherForecast.jsx # 5-day forecast
├── context/            # React Context for state management
│   └── WeatherContext.jsx
├── pages/              # Page components
│   ├── Home.jsx        # Main page with search and weather
│   └── Favorites.jsx   # Saved cities page
├── services/           # API services
│   └── weatherService.js
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles and Tailwind imports
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Usage

The app uses the OpenWeather API with the following endpoints:
- **Geocoding API**: Convert city names to coordinates
- **Current Weather API**: Get current weather conditions
- **5-Day Forecast API**: Get weather predictions

## Customization

### Styling
- Modify `tailwind.config.js` to customize colors and theme
- Update `src/index.css` for custom component styles

### Weather Icons
- The app uses emoji icons for weather conditions
- You can replace these with custom SVG icons or icon libraries

## Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service (Netlify, Vercel, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [OpenWeather](https://openweathermap.org/) for providing the weather API
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React](https://reactjs.org/) for the amazing JavaScript library

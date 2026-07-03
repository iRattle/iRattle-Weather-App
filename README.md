# Weather Now

A dark, glassmorphism-inspired weather dashboard built with React 18, Vite, Tailwind CSS, and the [Open-Meteo](https://open-meteo.com/) API.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── SearchBar.jsx        — debounced place search + suggestions
│   ├── CurrentWeather.jsx   — hero gradient card
│   ├── WeatherMetric.jsx    — single stat card (feels like / humidity / wind / precip)
│   ├── DailyForecast.jsx    — 7-day grid, click to drive the hourly panel
│   ├── HourlyForecast.jsx   — scrollable hourly list + day picker
│   ├── UnitsDropdown.jsx    — Metric/Imperial + individual unit toggles
│   ├── Navbar.jsx           — logo + units dropdown
│   └── WeatherIcon.jsx      — maps a weather code to a lucide icon
├── hooks/
│   └── useWeather.js        — all app state: location, units, forecast, selected day
├── services/
│   └── weatherApi.js        — geocodeSearch() and fetchForecast()
├── utils/
│   ├── weatherCode.js       — WMO weather code → icon/label map
│   └── formatDate.js        — day label / full date / hour formatting
├── pages/
│   └── Home.jsx             — composes everything
└── App.jsx
```

## Notes

- Default location is Berlin, matching the reference design.
- Units (temperature, wind speed, precipitation) are sent straight through to the Open-Meteo request params, so switching units re-fetches fresh data in the right unit.
- Colors, radii, and fonts (Space Grotesk + Inter) are defined in `tailwind.config.js` and `src/index.css`.

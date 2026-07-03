import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CurrentWeather from "../components/CurrentWeather.jsx";
import WeatherMetric from "../components/WeatherMetric.jsx";
import DailyForecast from "../components/DailyForecast.jsx";
import HourlyForecast from "../components/HourlyForecast.jsx";
import { useWeather } from "../hooks/useWeather.js";

const WIND_SUFFIX = { kmh: "km/h", mph: "mph" };
const PRECIP_SUFFIX = { mm: "mm", inch: "in" };

export default function Home() {
  const {
    location,
    selectLocation,
    units,
    setUnit,
    applyPreset,
    activePreset,
    current,
    dailyDays,
    hourlyForSelectedDay,
    selectedDayIndex,
    setSelectedDayIndex,
    loading,
    error,
  } = useWeather();

  return (
    <div className="min-h-screen bg-blue-200 px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
      <div className="max-w-[1400px] mx-auto">
        <Navbar
          units={units}
          setUnit={setUnit}
          applyPreset={applyPreset}
          activePreset={activePreset}
        />

        <div className="text-center mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-8 text-[#000138]">
          Get your umbrellas out lagos aint kindding.
          </h1>
          <SearchBar onSelectLocation={selectLocation} />
        </div>

        {error && (
          <div className="max-w-xl mx-auto mb-6 text-center text-sm px-4 py-3 rounded-2xl bg-red-500/10 text-red-300">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_360px] gap-6">
          <div className="flex flex-col gap-6">
            <CurrentWeather
              location={location}
              current={current}
              dateStr={dailyDays[0]?.date}
              loading={loading}
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <WeatherMetric
                label="Feels Like"
                value={current ? `${Math.round(current.apparent_temperature)}°` : "—"}
              />
              <WeatherMetric
                label="Humidity"
                value={current ? `${Math.round(current.relative_humidity_2m)}%` : "—"}
              />
              <WeatherMetric
                label="Wind"
                value={
                  current
                    ? `${Math.round(current.wind_speed_10m)} ${WIND_SUFFIX[units.wind]}`
                    : "—"
                }
              />
              <WeatherMetric
                label="Precipitation"
                value={
                  current
                    ? `${current.precipitation} ${PRECIP_SUFFIX[units.precipitation]}`
                    : "—"
                }
              />
            </div>

            <DailyForecast
              days={dailyDays}
              selectedDayIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
            />
          </div>

          <HourlyForecast
            days={dailyDays}
            selectedDayIndex={selectedDayIndex}
            setSelectedDayIndex={setSelectedDayIndex}
            hours={hourlyForSelectedDay}
            loading={loading}
          />
        </div>

        <footer className="text-center text-xs mt-12 text-muted">
          Weather data from{" "}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Open-Meteo
          </a>
        </footer>
      </div>
    </div>
  );
}

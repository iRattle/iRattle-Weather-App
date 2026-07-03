import { Loader2 } from "lucide-react";
import WeatherIcon from "./WeatherIcon.jsx";
import { formatFullDate } from "../utils/formatDate.js";

export default function CurrentWeather({ location, current, dateStr, loading }) {
  return (
    <div className="wx-hero rounded-4xl p-6 sm:p-8 min-h-[220px] flex items-center">
      {loading ? (
        <div className="flex items-center gap-2 text-white/90">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading weather…
        </div>
      ) : current ? (
        <div className="flex items-center justify-between w-full text-white">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1">
              {location.name}
              {location.country ? `, ${location.country}` : ""}
            </h2>
            <p className="text-white/70 text-sm sm:text-base">
              {dateStr ? formatFullDate(dateStr) : ""}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <WeatherIcon
              code={current.weather_code}
              className="w-14 h-14 sm:w-16 sm:h-16"
            />
            <span className="font-display font-bold text-6xl sm:text-7xl">
              {Math.round(current.temperature_2m)}°
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

import WeatherIcon from "./WeatherIcon.jsx";
import { formatDayLabel } from "../utils/formatDate.js";

export default function DailyForecast({ days, selectedDayIndex, onSelectDay }) {
  return (
    <div>
      <h3 className="font-display font-semibold text-lg mb-4 text-white">
        Daily forecast
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {days.map((day, i) => (
          <button
            key={day.date}
            type="button"
            onClick={() => onSelectDay(i)}
            className={`wx-daily flex flex-col items-center gap-2 py-4 px-2 text-white ${
              i === selectedDayIndex ? "is-active" : ""
            }`}
          >
            <span className="text-sm font-medium">{formatDayLabel(day.date, i)}</span>
            <WeatherIcon code={day.code} className="w-7 h-7" />
            <span className="text-sm">
              <span className="font-semibold">{day.max}°</span>{" "}
              <span className="text-muted">{day.min}°</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

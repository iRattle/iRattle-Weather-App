import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import WeatherIcon from "./WeatherIcon.jsx";
import { formatDayLabel, formatHour } from "../utils/formatDate.js";

export default function HourlyForecast({
  days,
  selectedDayIndex,
  setSelectedDayIndex,
  hours,
  loading,
}) {
  const [showDayMenu, setShowDayMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowDayMenu(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="wx-card p-5 sm:p-6 h-fit text-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-lg">Hourly forecast</h3>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setShowDayMenu((s) => !s)}
            className="wx-pill flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium"
          >
            {days[selectedDayIndex]
              ? formatDayLabel(days[selectedDayIndex].date, selectedDayIndex)
              : "Today"}
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {showDayMenu && (
            <div className="wx-card absolute right-0 mt-2 w-40 py-2 z-30 shadow-xl">
              {days.map((day, i) => (
                <button
                  type="button"
                  key={day.date}
                  onClick={() => {
                    setSelectedDayIndex(i);
                    setShowDayMenu(false);
                  }}
                  className="wx-suggestion w-full flex items-center justify-between px-4 py-2 text-sm"
                >
                  {formatDayLabel(day.date, i)}
                  {i === selectedDayIndex && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 max-h-[560px] overflow-y-auto wx-scroll pr-1">
        {loading && (
          <div className="flex items-center gap-2 text-sm py-4 text-muted">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading…
          </div>
        )}
        {!loading &&
          hours.map((h) => (
            <div
              key={h.time}
              className="wx-hour-row flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <WeatherIcon code={h.code} className="w-5 h-5" />
                <span className="text-sm font-medium">{formatHour(h.time)}</span>
              </div>
              <span className="text-sm font-semibold">{h.temp}°</span>
            </div>
          ))}
      </div>
    </div>
  );
}

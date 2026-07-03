import { useState, useRef, useEffect } from "react";
import { Settings2, ChevronDown } from "lucide-react";

function UnitRow({ label, options, value, onChange }) {
  return (
    <div className="mb-3 last:mb-0">
      <p className="text-xs mb-1.5 text-muted">{label}</p>
      <div className="flex gap-2">
        {options.map(([val, display]) => (
          <button
            key={val}
            type="button"
            onClick={() => onChange(val)}
            className={`wx-unit-btn flex-1 py-1.5 text-xs font-semibold ${
              value === val ? "active" : ""
            }`}
          >
            {display}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function UnitsDropdown({ units, setUnit, applyPreset, activePreset }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className="wx-pill flex items-center gap-2 px-4 py-2.5 font-medium text-sm"
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Settings2 className="w-4 h-4" />
        Units
        <ChevronDown className="w-4 h-4" />
      </button>

      {open && (
        <div className="wx-card absolute right-0 mt-2 w-64 p-4 z-30 shadow-xl text-white">
          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => applyPreset("metric")}
              className={`wx-unit-btn flex-1 py-2 text-sm font-semibold ${
                activePreset === "metric" ? "active" : ""
              }`}
            >
              Metric
            </button>
            <button
              type="button"
              onClick={() => applyPreset("imperial")}
              className={`wx-unit-btn flex-1 py-2 text-sm font-semibold ${
                activePreset === "imperial" ? "active" : ""
              }`}
            >
              Imperial
            </button>
          </div>

          <UnitRow
            label="Temperature"
            options={[
              ["celsius", "°C"],
              ["fahrenheit", "°F"],
            ]}
            value={units.temperature}
            onChange={(v) => setUnit("temperature", v)}
          />
          <UnitRow
            label="Wind speed"
            options={[
              ["kmh", "km/h"],
              ["mph", "mph"],
            ]}
            value={units.wind}
            onChange={(v) => setUnit("wind", v)}
          />
          <UnitRow
            label="Precipitation"
            options={[
              ["mm", "mm"],
              ["inch", "in"],
            ]}
            value={units.precipitation}
            onChange={(v) => setUnit("precipitation", v)}
          />
        </div>
      )}
    </div>
  );
}

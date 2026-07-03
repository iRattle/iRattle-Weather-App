import { useState, useEffect, useCallback } from "react";
import { fetchForecast } from "../services/weatherApi.js";

export const UNIT_PRESETS = {
  metric: { temperature: "celsius", wind: "kmh", precipitation: "mm" },
  imperial: { temperature: "fahrenheit", wind: "mph", precipitation: "inch" },
};

const DEFAULT_LOCATION = {
  name: "Lagos",
  country: "Nigeria",
  latitude: 6.4550,
  longitude: 3.3942,
  timezone: "Africa/Lagos",
};

export function useWeather() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [units, setUnits] = useState(UNIT_PRESETS.metric);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchForecast(location, units);
      setWeather(data);
      setSelectedDayIndex(0);
    } catch (e) {
      setError("Couldn't load weather for this location. Try again.");
    } finally {
      setLoading(false);
    }
  }, [location, units]);

  useEffect(() => {
    load();
  }, [load]);

  const activePreset =
    units.temperature === "fahrenheit" &&
    units.wind === "mph" &&
    units.precipitation === "inch"
      ? "imperial"
      : units.temperature === "celsius" &&
        units.wind === "kmh" &&
        units.precipitation === "mm"
      ? "metric"
      : "custom";

  function applyPreset(preset) {
    setUnits(UNIT_PRESETS[preset]);
  }

  function setUnit(key, value) {
    setUnits((u) => ({ ...u, [key]: value }));
  }

  function selectLocation(place) {
    setLocation({
      name: place.name,
      country: place.country || place.admin1 || "",
      latitude: place.latitude,
      longitude: place.longitude,
      timezone: place.timezone,
    });
  }

  const dailyDays =
    weather?.daily?.time?.map((t, i) => ({
      date: t,
      code: weather.daily.weather_code[i],
      max: Math.round(weather.daily.temperature_2m_max[i]),
      min: Math.round(weather.daily.temperature_2m_min[i]),
    })) || [];

  const selectedDate = dailyDays[selectedDayIndex]?.date;

  const hourlyForSelectedDay =
    weather?.hourly?.time
      ?.map((t, i) => ({
        time: t,
        temp: Math.round(weather.hourly.temperature_2m[i]),
        code: weather.hourly.weather_code[i],
      }))
      .filter((h) => h.time.startsWith(selectedDate)) || [];

  return {
    location,
    selectLocation,
    units,
    setUnit,
    applyPreset,
    activePreset,
    weather,
    current: weather?.current || null,
    dailyDays,
    hourlyForSelectedDay,
    selectedDayIndex,
    setSelectedDayIndex,
    loading,
    error,
    reload: load,
  };
}

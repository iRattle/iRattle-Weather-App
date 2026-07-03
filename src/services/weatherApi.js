const GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Search for places by name.
 * @param {string} name
 * @returns {Promise<Array>} list of place results
 */
export async function geocodeSearch(name) {
  const params = new URLSearchParams({
    name,
    count: 5,
    language: "en",
    format: "json",
  });
  const res = await fetch(`${GEOCODE_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("Geocoding request failed");
  const data = await res.json();
  return data.results || [];
}

/**
 * Fetch current + hourly + 7-day forecast for a location.
 * @param {{latitude:number, longitude:number, timezone?:string}} location
 * @param {{temperature:string, wind:string, precipitation:string}} units
 */
export async function fetchForecast(location, units) {
  const params = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone || "auto",
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
    hourly: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: 7,
    temperature_unit: units.temperature,
    wind_speed_unit: units.wind,
    precipitation_unit: units.precipitation,
  });
  const res = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!res.ok) throw new Error("Forecast request failed");
  return res.json();
}

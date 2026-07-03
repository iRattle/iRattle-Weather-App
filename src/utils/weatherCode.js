import {
  Sun,
  Cloud,
  CloudSun,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudLightning,
} from "lucide-react";

// Open-Meteo WMO weather codes -> icon + label
const WEATHER_CODE_MAP = {
  0: { Icon: Sun, label: "Clear sky" },
  1: { Icon: CloudSun, label: "Mostly clear" },
  2: { Icon: CloudSun, label: "Partly cloudy" },
  3: { Icon: Cloud, label: "Overcast" },
  45: { Icon: CloudFog, label: "Fog" },
  48: { Icon: CloudFog, label: "Rime fog" },
  51: { Icon: CloudDrizzle, label: "Light drizzle" },
  53: { Icon: CloudDrizzle, label: "Drizzle" },
  55: { Icon: CloudDrizzle, label: "Dense drizzle" },
  56: { Icon: CloudDrizzle, label: "Freezing drizzle" },
  57: { Icon: CloudDrizzle, label: "Freezing drizzle" },
  61: { Icon: CloudRain, label: "Light rain" },
  63: { Icon: CloudRain, label: "Rain" },
  65: { Icon: CloudRainWind, label: "Heavy rain" },
  66: { Icon: CloudRain, label: "Freezing rain" },
  67: { Icon: CloudRainWind, label: "Freezing rain" },
  71: { Icon: CloudSnow, label: "Light snow" },
  73: { Icon: CloudSnow, label: "Snow" },
  75: { Icon: CloudSnow, label: "Heavy snow" },
  77: { Icon: CloudSnow, label: "Snow grains" },
  80: { Icon: CloudRain, label: "Rain showers" },
  81: { Icon: CloudRain, label: "Rain showers" },
  82: { Icon: CloudRainWind, label: "Violent showers" },
  85: { Icon: CloudSnow, label: "Snow showers" },
  86: { Icon: CloudSnow, label: "Snow showers" },
  95: { Icon: CloudLightning, label: "Thunderstorm" },
  96: { Icon: CloudLightning, label: "Thunderstorm, hail" },
  99: { Icon: CloudLightning, label: "Thunderstorm, hail" },
};

export function getWeatherVisual(code) {
  return WEATHER_CODE_MAP[code] || { Icon: Cloud, label: "Unknown" };
}

import { getWeatherVisual } from "../utils/weatherCode.js";

export default function WeatherIcon({ code, className = "w-6 h-6" }) {
  const { Icon, label } = getWeatherVisual(code);
  return (
    <Icon
      className={`${className} text-yellow-300`}
      strokeWidth={1.75}
      aria-label={label}
    />
  );
}

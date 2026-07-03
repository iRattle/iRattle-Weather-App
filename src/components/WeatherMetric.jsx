export default function WeatherMetric({ label, value }) {
  return (
    <div className="wx-metric p-5">
      <p className="text-sm mb-2 text-muted">{label}</p>
      <p className="font-display font-bold text-2xl text-white">{value}</p>
    </div>
  );
}

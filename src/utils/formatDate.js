export function formatDayLabel(dateStr, index) {
  if (index === 0) return "Today";
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatFullDate(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatHour(dateTimeStr) {
  const d = new Date(dateTimeStr);
  return d.toLocaleTimeString("en-US", { hour: "numeric" });
}

export function istInstant(year: number, month: number, day: number, hour = 0, minute = 0, second = 0) {
  return new Date(Date.UTC(year, month - 1, day, hour - 5, minute - 30, second));
}

export function newYearBannerActive(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric" }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value ?? 0);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 0);
  return year === 2027 && month === 1;
}

export function parseEventInstant(value: string | number | Date) {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  const raw = value.trim();
  if (/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?)?$/.test(raw)) {
    const normalized = raw.includes("T") || raw.includes(" ") ? raw.replace(" ", "T") : `${raw}T00:00:00`;
    return new Date(`${normalized.length === 10 ? `${normalized}T00:00:00` : normalized}+05:30`).getTime();
  }
  return new Date(raw).getTime();
}

export function istInstant(year: number, month: number, day: number, hour = 0, minute = 0, second = 0) {
  return new Date(Date.UTC(year, month - 1, day, hour - 5, minute - 30, second));
}

export const NEW_YEAR_2027 = istInstant(2027, 1, 1);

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

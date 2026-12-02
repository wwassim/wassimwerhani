export function getCurrentTimeInTimezone(timezone: string): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: timezone }));
}

export function formatTimeTo12H(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Europe/Berlin",
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
}
export function formatDate(date: Date, locale: "en" | "de" = "en"): string {
  return date.toLocaleDateString(locale === "de" ? "de-DE" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatWorkYears(
  work: {
    year: number;
    endYear?: number;
    current?: boolean;
  },
  locale: "en" | "de" = "en",
): string {
  if (work.current) return `${work.year} – ${locale === "de" ? "heute" : "Now"}`;
  if (work.endYear && work.endYear !== work.year)
    return `${work.year} – ${work.endYear}`;
  return String(work.year);
}

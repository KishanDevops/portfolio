import { SEASON_CONFIG, SEASONS, type Season } from "./season-config";

export function getSeasonForDate(date: Date): Season {
  const month = date.getMonth();
  return (
    SEASONS.find((season) => SEASON_CONFIG[season].months.includes(month)) ??
    "winter"
  );
}

export function getSeasonFromSearch(search: string): Season | null {
  if (process.env.NODE_ENV !== "development") return null;

  const requested = new URLSearchParams(search).get("season")?.toLowerCase();
  return requested && SEASONS.includes(requested as Season)
    ? (requested as Season)
    : null;
}

export function getActiveSeason(date: Date, search: string): Season {
  return getSeasonFromSearch(search) ?? getSeasonForDate(date);
}

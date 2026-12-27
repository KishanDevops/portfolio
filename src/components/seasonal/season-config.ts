export type Season = "winter" | "summer" | "monsoon" | "autumn";
export type SeasonEffect = "snow" | "sun" | "rain" | "leaves";

export const SEASON_CONFIG: Record<
  Season,
  {
    name: string;
    months: number[];
    effect: SeasonEffect;
    effectCount: number;
    effectsEnabled: boolean;
    background: string;
    accent: string;
    accentSoft: string;
  }
> = {
  winter: {
    name: "Winter",
    months: [11, 0, 1],
    effect: "snow",
    effectCount: 18,
    effectsEnabled: true,
    background:
      "radial-gradient(ellipse at 8% 0%, rgb(191 219 254 / 22%), transparent 52%), linear-gradient(150deg, rgb(239 246 255 / 30%), transparent 65%)",
    accent: "#3b82f6",
    accentSoft: "rgb(59 130 246 / 12%)",
  },
  summer: {
    name: "Summer",
    months: [2, 3, 4],
    effect: "sun",
    effectCount: 1,
    effectsEnabled: true,
    background:
      "radial-gradient(ellipse at 92% 3%, rgb(253 224 71 / 22%), transparent 38%), linear-gradient(145deg, rgb(255 247 237 / 25%), transparent 64%)",
    accent: "#ca8a04",
    accentSoft: "rgb(234 179 8 / 12%)",
  },
  monsoon: {
    name: "Monsoon",
    months: [5, 6, 7, 8],
    effect: "rain",
    effectCount: 34,
    effectsEnabled: true,
    background:
      "radial-gradient(ellipse at 5% 0%, rgb(16 185 129 / 13%), transparent 45%), linear-gradient(150deg, rgb(14 165 233 / 13%), transparent 68%)",
    accent: "#0f766e",
    accentSoft: "rgb(20 184 166 / 12%)",
  },
  autumn: {
    name: "Autumn",
    months: [9, 10],
    effect: "leaves",
    effectCount: 20,
    effectsEnabled: true,
    background:
      "radial-gradient(ellipse at 95% 0%, rgb(251 146 60 / 18%), transparent 45%), linear-gradient(150deg, rgb(254 215 170 / 18%), transparent 66%)",
    accent: "#c2410c",
    accentSoft: "rgb(234 88 12 / 12%)",
  },
};

export const SEASONS = Object.keys(SEASON_CONFIG) as Season[];

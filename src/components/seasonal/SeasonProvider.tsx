"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SeasonEffects from "./SeasonEffects";
import { SEASON_CONFIG, type Season } from "./season-config";
import { getActiveSeason } from "./season-utils";

const RECHECK_INTERVAL = 60 * 60 * 1000;

export default function SeasonProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [season, setSeason] = useState<Season | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const updateSeason = () => {
      const nextSeason = getActiveSeason(new Date(), window.location.search);
      const config = SEASON_CONFIG[nextSeason];

      document.documentElement.dataset.season = nextSeason;
      document.documentElement.style.setProperty(
        "--season-background",
        config.background,
      );
      document.documentElement.style.setProperty("--season-accent", config.accent);
      document.documentElement.style.setProperty(
        "--season-accent-soft",
        config.accentSoft,
      );
      setSeason(nextSeason);
    };

    updateSeason();
    const interval = window.setInterval(updateSeason, RECHECK_INTERVAL);
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") updateSeason();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", updateSeason);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", updateSeason);
      delete document.documentElement.dataset.season;
      document.documentElement.style.removeProperty("--season-background");
      document.documentElement.style.removeProperty("--season-accent");
      document.documentElement.style.removeProperty("--season-accent-soft");
    };
  }, []);

  return (
    <>
      {season && (
        <SeasonEffects season={season} showPenguin={pathname === "/"} />
      )}
      {children}
    </>
  );
}

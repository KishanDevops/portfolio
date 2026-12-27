import type { CSSProperties } from "react";
import Image from "next/image";
import { SEASON_CONFIG, type Season } from "./season-config";

type ParticleStyle = CSSProperties & {
  "--particle-x": string;
  "--particle-delay": string;
  "--particle-duration": string;
  "--particle-drift": string;
};

export default function SeasonEffects({
  season,
  showPenguin,
}: {
  season: Season;
  showPenguin: boolean;
}) {
  const config = SEASON_CONFIG[season];
  if (!config.effectsEnabled) return null;

  if (config.effect === "sun") {
    return (
      <div className="season-effects season-effects-sun" aria-hidden="true">
        <span className="season-sun-rays" />
        <span className="season-sun" />
        {Array.from({ length: 3 }, (_, index) => (
          <span
            className={`season-heat-wave season-heat-wave-${index + 1}`}
            key={index}
            style={{ "--particle-delay": `${index * -0.7}s` } as ParticleStyle}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`season-effects season-effects-${config.effect}`}
      aria-hidden="true"
    >
      {Array.from({ length: config.effectCount }, (_, index) => {
        const style: ParticleStyle = {
          "--particle-x": `${(index * 37 + 11) % 100}%`,
          "--particle-delay": `${-((index * 13) % 19)}s`,
          "--particle-duration": `${8 + ((index * 7) % 9)}s`,
          "--particle-drift": `${((index * 29) % 120) - 60}px`,
        };

        return <span className="season-particle" key={index} style={style} />;
      })}
      {season === "monsoon" &&
        Array.from({ length: 8 }, (_, index) => (
          <span
            className="season-rain-splash"
            key={`splash-${index}`}
            style={{
              "--particle-x": `${8 + index * 12}%`,
              "--particle-delay": `${-((index * 5) % 7) / 2}s`,
            } as ParticleStyle}
          />
        ))}
      {season === "winter" && showPenguin && (
        <span className="season-penguin">
          <span className="season-penguin-figure">
            <Image
              className="penguin-art"
              src="/winter-penguin-front.png"
              alt=""
              width={1254}
              height={1254}
            />
          </span>
          <span className="season-penguin-greeting">Hi!</span>
          <span className="penguin-snowball" />
        </span>
      )}
      {season === "monsoon" && <span className="season-rain-cloud" />}
    </div>
  );
}

import { useId } from "react";
import type { TechnicalIconName, TerrainZoneId } from "@/data/content";

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExpandIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15 4h5v5M9 20H4v-5M20 4l-6.5 6.5M4 20l6.5-6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M8 12h32M8 36h32M14 12v24M34 12v24M14 24h20M24 12v24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="24" cy="24" r="4" fill="currentColor" />
    </svg>
  );
}

export function BrandWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand${compact ? " brand-compact" : ""}`}>
      <BrandMark className="brand-mark" />
      <span className="brand-word en">
        XEROX <strong>UAV</strong>
      </span>
    </span>
  );
}

export function TechnicalIcon({
  name,
  className = "",
}: {
  name: TechnicalIconName;
  className?: string;
}) {
  const strokeProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg className={`technical-icon ${className}`} viewBox="0 0 120 120" aria-hidden="true">
      {name === "drone" && (
        <g {...strokeProps}>
          <path d="M60 47 30 29M60 47l30-18M60 73 30 91M60 73l30 18" />
          <ellipse cx="26" cy="25" rx="18" ry="5" transform="rotate(-24 26 25)" />
          <ellipse cx="94" cy="25" rx="18" ry="5" transform="rotate(24 94 25)" />
          <ellipse cx="26" cy="95" rx="18" ry="5" transform="rotate(24 26 95)" />
          <ellipse cx="94" cy="95" rx="18" ry="5" transform="rotate(-24 94 95)" />
          <path d="m45 51 15-8 15 8v22l-15 8-15-8Z" />
          <path d="m45 51 15 8 15-8M60 59v22" />
          <circle cx="60" cy="79" r="7" />
        </g>
      )}
      {name === "chip" && (
        <g {...strokeProps}>
          <rect x="32" y="32" width="56" height="56" rx="5" />
          <rect x="45" y="45" width="30" height="30" rx="2" />
          <path d="M42 20v12M54 20v12M66 20v12M78 20v12M42 88v12M54 88v12M66 88v12M78 88v12M20 42h12M20 54h12M20 66h12M20 78h12M88 42h12M88 54h12M88 66h12M88 78h12" />
          <path d="m52 60 6-6 6 6-6 6Z" />
        </g>
      )}
      {name === "board" && (
        <g {...strokeProps}>
          <rect x="24" y="24" width="72" height="72" rx="5" />
          <path d="M35 42h22v18H35zM63 35h20v22H63zM35 72h18v14H35zM65 68h18v18H65z" />
          <path d="M24 54h11M54 24v11M85 54h11M54 85v11M57 54h6M44 60v12M73 57v11" />
          <circle cx="46" cy="51" r="3" />
          <circle cx="73" cy="46" r="3" />
          <circle cx="74" cy="77" r="3" />
        </g>
      )}
      {name === "control" && (
        <g {...strokeProps}>
          <circle cx="60" cy="60" r="34" />
          <circle cx="60" cy="60" r="20" strokeDasharray="3 5" />
          <path d="M60 18v18M60 84v18M18 60h18M84 60h18M60 60l20-20" />
          <circle cx="60" cy="60" r="4" fill="currentColor" />
          <path d="m82 34 8-8M90 26h-9M90 26v9" />
        </g>
      )}
      {name === "mechanical" && (
        <g {...strokeProps}>
          <path d="m60 22 34 18v38L60 96 26 78V40Z" />
          <path d="m26 40 34 19 34-19M60 59v37M43 31l34 19v38M77 31 43 50v38" />
          <circle cx="60" cy="59" r="8" />
          <path d="M60 22v18M60 78v18" />
        </g>
      )}
      {name === "vision" && (
        <g {...strokeProps}>
          <path d="M18 60s14-25 42-25 42 25 42 25-14 25-42 25S18 60 18 60Z" />
          <circle cx="60" cy="60" r="14" />
          <circle cx="60" cy="60" r="5" />
          <path d="M60 18v10M60 92v10M18 60h10M92 60h10M30 30l8 8M82 82l8 8M90 30l-8 8M38 82l-8 8" />
        </g>
      )}
      {name === "energy" && (
        <g {...strokeProps}>
          <path d="M60 22v76M60 34 38 48M60 34l22 14M60 34 48 12M60 34l12-22" />
          <path d="M38 48 26 42M38 48l-2 14M82 48l12-6M82 48l2 14M48 12l-8-6M48 12l2 12M72 12l8-6M72 12l-2 12" />
          <path d="M42 98h36M48 86h24" />
        </g>
      )}
      {name === "mapping" && (
        <g {...strokeProps}>
          <path d="m18 36 28-12 28 12 28-12v60l-28 12-28-12-28 12Z" />
          <path d="M46 24v60M74 36v60M18 36l28 12 28-12 28 12" />
          <path d="M30 62c12-14 24 12 36-2s18 4 24-2" strokeDasharray="3 4" />
          <circle cx="60" cy="60" r="5" />
        </g>
      )}
      {name === "agriculture" && (
        <g {...strokeProps}>
          <path d="M60 98V46M60 66c-18 0-26-10-26-24 18 0 26 10 26 24ZM60 78c18 0 26-10 26-24-18 0-26 10-26 24Z" />
          <path d="M28 98h64M34 84c16-8 36-8 52 0M40 70c12-6 28-6 40 0" />
          <path d="M24 30h72M30 22v16M90 22v16" strokeDasharray="3 4" />
        </g>
      )}
    </svg>
  );
}

export function TechnicalGrid() {
  const gradId = `gridFade-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className="technical-grid"
      viewBox="0 0 800 800"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#246BEE" stopOpacity=".05" />
          <stop offset=".55" stopColor="#246BEE" stopOpacity=".42" />
          <stop offset="1" stopColor="#D9ED00" stopOpacity=".08" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradId})`} strokeWidth="1">
        <path d="M0 120h800M0 240h800M0 360h800M0 480h800M0 600h800M0 720h800" />
        <path d="M100 0v800M220 0v800M340 0v800M460 0v800M580 0v800M700 0v800" />
        <path
          d="M-40 690C120 510 190 610 310 420S540 260 840 340"
          fill="none"
          strokeDasharray="5 12"
        />
        <path d="M-30 740C150 560 230 660 350 470S570 310 830 390" fill="none" />
        <path d="M-20 790C180 610 270 710 390 520S610 360 840 440" fill="none" />
      </g>
      <g fill="#D9ED00">
        <circle cx="310" cy="420" r="3" />
        <circle cx="580" cy="310" r="3" />
      </g>
    </svg>
  );
}

const TERRAIN_CONTOURS = [
  "M-80 390C100 250 180 330 290 250S480 150 620 230s230 20 360-80",
  "M-80 425C100 285 180 365 290 285S480 185 620 265s230 20 360-80",
  "M-80 460C100 320 180 400 290 320S480 220 620 300s230 20 360-80",
  "M-80 495C100 355 180 435 290 355S480 255 620 335s230 20 360-80",
  "M-80 530C100 390 180 470 290 390S480 290 620 370s230 20 360-80",
  "M-80 565C100 425 180 505 290 425S480 325 620 405s230 20 360-80",
  "M-80 600C100 460 180 540 290 460S480 360 620 440s230 20 360-80",
  "M-80 635C100 495 180 575 290 495S480 395 620 475s230 20 360-80",
];

const TERRAIN_MARKERS: Array<{ id: TerrainZoneId; x: number; y: number; label: string }> = [
  { id: "agriculture", x: 220, y: 270, label: "AGRI" },
  { id: "mapping", x: 600, y: 255, label: "MAP" },
  { id: "energy", x: 1055, y: 265, label: "ENERGY" },
];

export function DigitalTerrainSvg({
  activeZone,
  onSelectZone,
}: {
  activeZone: TerrainZoneId;
  onSelectZone: (zone: TerrainZoneId) => void;
}) {
  return (
    <svg
      className="terrain-svg"
      viewBox="0 0 1200 500"
      direction="ltr"
      role="img"
      aria-label="نمای فنی دیجیتال از کاربردهای هوایی در کشاورزی، نقشه‌برداری و انرژی"
    >
      <defs>
        <linearGradient id="terrainBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08090B" />
          <stop offset="1" stopColor="#0B1830" />
        </linearGradient>
        <linearGradient id="terrainLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#246BEE" stopOpacity=".15" />
          <stop offset=".5" stopColor="#77A5FF" stopOpacity=".9" />
          <stop offset="1" stopColor="#246BEE" stopOpacity=".15" />
        </linearGradient>
        <radialGradient id="terrainGlow">
          <stop offset="0" stopColor="#246BEE" stopOpacity=".22" />
          <stop offset="1" stopColor="#246BEE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#terrainBg)" />
      <ellipse cx="600" cy="320" rx="570" ry="240" fill="url(#terrainGlow)" />
      <g stroke="#246BEE" strokeOpacity=".16" strokeWidth="1">
        <path d="M0 430 600 200 1200 430M0 470 600 200 1200 470M120 500 600 200 1080 500M300 500 600 200 900 500" />
        <path d="M0 330h1200M0 380h1200M0 430h1200M0 480h1200" />
      </g>
      <g fill="none" stroke="url(#terrainLine)" strokeWidth="1.4">
        {TERRAIN_CONTOURS.map((d, i) => (
          <path key={d} d={d} opacity={0.35 + i * 0.055} />
        ))}
        <path
          d="M390 390c40-100 250-120 360-30s40 150-90 160-290-30-270-130Z"
          strokeDasharray="4 7"
        />
        <path d="M430 395c35-70 200-85 285-20s25 110-70 120-230-25-215-100Z" />
        <path d="M470 400c25-40 145-50 205-10s15 65-50 70-165-15-155-60Z" />
      </g>

      {/* Energy & Infrastructure zone */}
      <g
        className={activeZone === "energy" ? "terrain-zone is-active" : "terrain-zone"}
        stroke="#77A5FF"
        fill="none"
        strokeWidth="2"
      >
        <path d="M915 335v-125M915 220l-40 26M915 220l40 26M915 220l-18-40M915 220l18-40" />
        <path d="M875 246l-18-10M875 246l-4 20M955 246l18-10M955 246l4 20M897 180l-12-10M897 180l4 18M933 180l12-10M933 180l-4 18" />
        <path d="M1000 345h110l-18 34h-74Z M1020 345v-22h70v22M1035 323v-18M1075 323v-18" />
        <path d="M1010 386h90" strokeDasharray="4 6" />
      </g>

      {/* Aerial Mapping zone */}
      <g
        className={activeZone === "mapping" ? "terrain-zone is-active" : "terrain-zone"}
        fill="none"
        stroke="#77A5FF"
        strokeWidth="2"
      >
        <path d="m555 345 55-28 55 28-20 42h-70Z" />
        <path d="m570 345 20-38h40l20 38M585 307v-20h40v20" />
        <circle cx="580" cy="387" r="12" />
        <circle cx="650" cy="387" r="12" />
        <path d="M515 415h170" strokeDasharray="4 6" />
      </g>

      {/* Smart Agriculture zone */}
      <g
        className={activeZone === "agriculture" ? "terrain-zone is-active" : "terrain-zone"}
        fill="none"
        stroke="#77A5FF"
        strokeWidth="2"
      >
        <path d="M100 400c80-70 170-70 250 0M120 420c70-55 150-55 220 0M145 440c55-40 115-40 170 0" />
        <path d="M220 380v-70M220 340c-28 0-38-14-38-32 28 0 38 14 38 32ZM220 355c28 0 38-14 38-32-28 0-38 14-38 32Z" />
        <path d="M130 452h180" strokeDasharray="4 6" />
      </g>

      {/* Interactive markers */}
      {TERRAIN_MARKERS.map((marker) => {
        const isActive = activeZone === marker.id;
        return (
          <g
            key={marker.id}
            className={isActive ? "terrain-marker is-active" : "terrain-marker"}
            onClick={() => onSelectZone(marker.id)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={marker.x}
              cy={marker.y}
              r="18"
              fill="#08090B"
              stroke="#D9ED00"
              strokeWidth="1.5"
            />
            <path
              d={`M${marker.x - 28} ${marker.y}h56M${marker.x} ${marker.y - 28}v56`}
              stroke="#D9ED00"
              strokeWidth="1"
            />
            <circle cx={marker.x} cy={marker.y} r="4" fill="#D9ED00" />
            <rect
              x={marker.x - 40}
              y={marker.y - 58}
              width="80"
              height="22"
              rx="2"
              fill="#08090B"
              fillOpacity="0.88"
              stroke="#D9ED00"
              strokeOpacity={isActive ? "0.65" : "0.25"}
              strokeWidth="1"
            />
            <text
              x={marker.x}
              y={marker.y - 43}
              textAnchor="middle"
              fill="#D9ED00"
              fontSize="12"
              fontFamily="Space Mono, monospace"
              fontWeight="700"
              letterSpacing="1.6"
              unicodeBidi="isolate"
            >
              {marker.label}
            </text>
          </g>
        );
      })}

      <g
        fill="#8EA9D4"
        fontFamily="Space Mono, monospace"
        fontSize="12"
        letterSpacing="1.8"
        opacity=".85"
      >
        <text x="1172" y="476" textAnchor="end" direction="ltr" unicodeBidi="isolate">
          35.7986° N · 51.3958° E
        </text>
      </g>
    </svg>
  );
}

export function LaurelIcon() {
  return (
    <svg className="laurel-icon" viewBox="0 0 120 140" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M42 122C12 96 12 48 42 18M78 122c30-26 30-74 0-104" />
      </g>
      <g fill="currentColor">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse
            key={`l${i}`}
            cx={27 - i * 2}
            cy={102 - i * 15}
            rx="5"
            ry="10"
            transform={`rotate(${-35 + i * 7} ${27 - i * 2} ${102 - i * 15})`}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse
            key={`r${i}`}
            cx={93 + i * 2}
            cy={102 - i * 15}
            rx="5"
            ry="10"
            transform={`rotate(${35 - i * 7} ${93 + i * 2} ${102 - i * 15})`}
          />
        ))}
      </g>
      <path d="M42 122h36" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

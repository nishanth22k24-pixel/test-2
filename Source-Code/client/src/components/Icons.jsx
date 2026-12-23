import React from 'react';

export function BrandMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0F2E3D" />
      <path
        d="M20 42V27c0-4.4 3.6-8 8-8h8c4.4 0 8 3.6 8 8v15"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M20 42h24v6H20z" fill="#5EEAD4" />
      <circle cx="32" cy="29" r="5" fill="#FBBF77" />
      <path d="M27 40c0-3 2.2-5 5-5s5 2 5 5" fill="#FBBF77" />
    </svg>
  );
}

const paths = {
  check: <path d="m5 13 4 4L19 7" />,
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  shield: <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />,
  rear: (
    <>
      <path d="M9 5h6a3 3 0 0 1 3 3v11H6V8a3 3 0 0 1 3-3Z" />
      <circle cx="12" cy="11" r="2.2" />
      <path d="M6 19v2h12v-2" />
      <path d="M4 8H2v9h2" />
    </>
  ),
  harness: (
    <>
      <path d="M7 3v18" />
      <path d="M17 3v18" />
      <path d="M7 9h10" />
      <path d="M7 3l5 9 5-9" />
      <circle cx="12" cy="13" r="1.6" />
    </>
  ),
  seat: (
    <>
      <path d="M7 21V8a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v13" />
      <path d="M5 21h14" />
      <path d="M7 14h10" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v14" />
      <path d="M7 12h10" />
      <path d="M5 15a7 7 0 0 0 14 0" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  checklist: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="m8 9 1.5 1.5L12 8" />
      <path d="m8 15 1.5 1.5L12 14" />
      <path d="M15 9h2" />
      <path d="M15 15h2" />
    </>
  ),
  stages: (
    <>
      <rect x="3" y="14" width="5" height="7" rx="1" />
      <rect x="9.5" y="10" width="5" height="11" rx="1" />
      <rect x="16" y="4" width="5" height="17" rx="1" />
    </>
  ),
  belt: (
    <>
      <path d="M4 18 18 6" />
      <path d="M8 20 20 10" />
      <rect x="10" y="10" width="4" height="4" rx="1" transform="rotate(-40 12 12)" />
    </>
  ),
  car: (
    <>
      <path d="M3 14h18v4H3z" />
      <path d="M5 14 7 8h10l2 6" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3 2 20h20L12 3Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M6 7l1 13h10l1-13" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3 13.7 9.3 20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3Z" />
      <path d="M19 3v3" />
      <path d="M17.5 4.5h3" />
    </>
  ),
  heart: <path d="M12 20s-8-4.9-8-10.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 3C20 15.1 12 20 12 20Z" />,
};

export function Icon({ name, size = 22, className = '', ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.check}
    </svg>
  );
}

/* ---------- Hero illustration: family on the road ---------- */
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 620 460" role="img" aria-label="Illustration of a child safely buckled in a rear-facing car seat inside a car">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E3F6F1" />
          <stop offset="100%" stopColor="#F5FAFD" />
        </linearGradient>
        <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C5366" />
          <stop offset="100%" stopColor="#0F2E3D" />
        </linearGradient>
        <linearGradient id="seatShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5A85B" />
          <stop offset="100%" stopColor="#E98642" />
        </linearGradient>
        <linearGradient id="window" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D9F1F7" />
          <stop offset="100%" stopColor="#BDE3EF" />
        </linearGradient>
        <clipPath id="rearWindow">
          <path d="M132 210c0-54 38-92 92-92h74v110H132z" />
        </clipPath>
      </defs>

      <rect width="620" height="460" rx="22" fill="url(#sky)" />

      {/* Soft decorative clouds and sun */}
      <circle cx="528" cy="76" r="34" fill="#FDE1B6" />
      <circle cx="528" cy="76" r="46" fill="#FDE1B6" opacity="0.35" />
      <g fill="#FFFFFF" opacity="0.85">
        <ellipse cx="112" cy="76" rx="38" ry="14" />
        <circle cx="98" cy="68" r="16" />
        <circle cx="122" cy="65" r="20" />
        <ellipse cx="410" cy="52" rx="30" ry="11" />
        <circle cx="401" cy="46" r="13" />
        <circle cx="420" cy="44" r="15" />
      </g>

      {/* Rolling hills */}
      <path d="M0 330Q150 282 310 326T620 310V460H0Z" fill="#CDECE3" />
      <path d="M0 360Q190 316 370 358T620 344V460H0Z" fill="#B4E0D4" />

      {/* Road */}
      <path d="M0 384h620v76H0z" fill="#456273" />
      <g stroke="#F7F3E8" strokeWidth="5" strokeLinecap="round" strokeDasharray="26 26" opacity="0.8">
        <line x1="20" y1="422" x2="600" y2="422" />
      </g>

      {/* Car body */}
      <g>
        <path
          d="M62 322c0-22 14-40 35-46l52-15 44-58c10-13 25-20 41-20h158c18 0 34 8 44 23l38 53 54 13c22 5 36 24 36 46v22c0 12-10 22-22 22H84c-12 0-22-10-22-22v-18Z"
          fill="url(#carBody)"
        />
        {/* Windows */}
        <path d="M124 261l38-50c6-8 14-12 24-12h66v62H124Z" fill="url(#window)" />
        <path d="M270 199h108c12 0 23 6 30 16l29 46H270V199Z" fill="url(#window)" />
        <path d="M266 199v62" stroke="#0F2E3D" strokeWidth="8" />

        {/* Driver silhouette */}
        <g clipPath="url(#rearWindow)">
          <circle cx="374" cy="226" r="19" fill="#F3C29C" />
          <path d="M355 224c2-16 12-24 22-24 13 0 22 10 21 24-7-6-15-9-22-9s-14 3-21 9Z" fill="#3A2B2A" />
          <path d="M344 272c2-22 14-34 30-34s28 12 30 34Z" fill="#2E7C86" />
          <path d="M416 258l-20 8" stroke="#F3C29C" strokeWidth="9" strokeLinecap="round" />
        </g>

        {/* Rear-facing child car seat seen through the back window */}
        <g clipPath="url(#rearWindow)">
          {/* Seat base */}
          <rect x="144" y="258" width="100" height="20" rx="8" fill="#2C4B5B" />
          {/* Seat shell reclined */}
          <path d="M160 258l-12-62c-3-15 7-29 22-32l48-10c16-3 30 8 32 24l8 80Z" fill="url(#seatShell)" />
          {/* Inner cushion */}
          <path d="M168 250l-10-58c-2-10 5-20 16-22l41-8c11-2 21 6 22 17l6 71Z" fill="#FCE6C9" />
          {/* Baby head + body */}
          <circle cx="206" cy="196" r="18" fill="#F7C69F" />
          <path d="M189 193c1-12 9-19 19-19 11 0 19 8 18 20-6-6-12-9-19-9s-12 3-18 8Z" fill="#5A3E36" />
          <circle cx="200" cy="196" r="1.8" fill="#3B2A24" />
          <circle cx="213" cy="196" r="1.8" fill="#3B2A24" />
          <path d="M203 204c2 2 5 2 7 0" stroke="#B86E5C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M188 226c0-12 9-20 20-20s20 8 20 20v24h-40Z" fill="#8ED3C5" />
          {/* Harness straps */}
          <path d="M194 212l14 18 14-18" stroke="#2E4D5C" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <rect x="202" y="224" width="12" height="6" rx="2" fill="#244352" />
          {/* Handle */}
          <path d="M156 210c-12-6-14-20-6-28" stroke="#2E4D5C" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>

        {/* Door line & handle */}
        <path d="M270 199v132" stroke="#092230" strokeWidth="3" opacity="0.5" />
        <rect x="284" y="278" width="30" height="7" rx="3.5" fill="#5EEAD4" opacity="0.85" />
        {/* Headlight & taillight */}
        <rect x="582" y="304" width="28" height="12" rx="6" fill="#FDE1B6" />
        <rect x="62" y="306" width="14" height="14" rx="5" fill="#F27865" />

        {/* Wheels */}
        <g>
          <circle cx="170" cy="354" r="36" fill="#0A2230" />
          <circle cx="170" cy="354" r="20" fill="#D4E2E7" />
          <circle cx="170" cy="354" r="9" fill="#7E99A5" />
          <circle cx="470" cy="354" r="36" fill="#0A2230" />
          <circle cx="470" cy="354" r="20" fill="#D4E2E7" />
          <circle cx="470" cy="354" r="9" fill="#7E99A5" />
        </g>
      </g>

      {/* Rear-facing direction arrow badge */}
      <g transform="translate(42 120)">
        <circle cx="44" cy="44" r="42" fill="#FFFFFF" stroke="#B7E4DA" strokeWidth="2" />
        <path d="M62 44H28" stroke="#0E9F8A" strokeWidth="5" strokeLinecap="round" />
        <path d="m38 34-10 10 10 10" stroke="#0E9F8A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="44" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="800" fill="#0F2E3D" letterSpacing="1">
          REAR-FACING
        </text>
      </g>

      {/* Safety check badge */}
      <g transform="translate(498 166)">
        <circle cx="40" cy="40" r="36" fill="#0E9F8A" />
        <circle cx="40" cy="40" r="28" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />
        <path d="m27 41 9 9 18-19" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* Sparkles */}
      <g fill="#F59F45">
        <path d="M470 96l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" />
        <path d="M88 172l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" />
      </g>
    </svg>
  );
}

/* ---------- Safety anatomy illustration ---------- */
export function SafetyIllustration() {
  return (
    <svg viewBox="0 0 460 420" role="img" aria-label="Diagram showing a correctly installed car seat with snug harness, chest clip, and recline">
      <defs>
        <linearGradient id="safeShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#0E9F8A" />
        </linearGradient>
      </defs>

      {/* Vehicle seat backdrop */}
      <rect x="110" y="66" width="240" height="280" rx="28" fill="#1B4A5E" />
      <rect x="128" y="82" width="204" height="245" rx="20" fill="#235D73" />
      <rect x="104" y="298" width="252" height="52" rx="18" fill="#1B4A5E" />

      {/* Top tether anchor */}
      <circle cx="230" cy="48" r="9" fill="#F5A85B" />
      <path d="M230 57v30" stroke="#F5A85B" strokeWidth="4" strokeDasharray="6 5" />

      {/* Car seat shell */}
      <path
        d="M166 300l-8-140c-2-26 18-48 44-48h64c26 0 46 22 44 48l-8 140Z"
        fill="url(#safeShell)"
      />
      <path
        d="M180 292l-7-132c-1-20 14-36 34-36h60c20 0 35 16 34 36l-7 132Z"
        fill="#E6F7F3"
      />
      {/* Harness slots & straps */}
      <path d="M206 134v64" stroke="#0F2E3D" strokeWidth="7" strokeLinecap="round" />
      <path d="M254 134v64" stroke="#0F2E3D" strokeWidth="7" strokeLinecap="round" />
      <path d="M206 198c0 24 10 38 24 38s24-14 24-38" stroke="#0F2E3D" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="215" y="186" width="30" height="11" rx="4" fill="#F59F45" />
      {/* Child silhouette */}
      <circle cx="230" cy="168" r="28" fill="#F7C69F" />
      <path d="M203 164c2-19 13-29 27-29s25 10 27 29c-8-9-17-13-27-13s-19 4-27 13Z" fill="#5A3E36" />
      <circle cx="220" cy="168" r="2.4" fill="#3B2A24" />
      <circle cx="240" cy="168" r="2.4" fill="#3B2A24" />
      <path d="M224 178c4 4 8 4 12 0" stroke="#B86E5C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M196 260c0-30 15-50 34-50s34 20 34 50v32h-68Z" fill="#F5A85B" />

      {/* Base & belt path */}
      <rect x="150" y="296" width="160" height="24" rx="10" fill="#0F2E3D" />
      <path d="M104 318h252" stroke="#7DE7D3" strokeWidth="6" strokeLinecap="round" />

      {/* Callouts */}
      <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700">
        <path d="M262 186h68" stroke="#7DE7D3" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="262" cy="186" r="4" fill="#F59F45" />
        <text x="336" y="181" fill="#FFFFFF">Chest clip</text>
        <text x="336" y="197" fill="#9DB8C4" fontSize="10" fontWeight="500">at armpit level</text>

        <path d="M310 308h54" stroke="#7DE7D3" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="310" cy="308" r="4" fill="#7DE7D3" />
        <text x="368" y="303" fill="#FFFFFF">Less than</text>
        <text x="368" y="319" fill="#9DB8C4" fontSize="10" fontWeight="500">1-inch wiggle</text>

        <path d="M230 48H98" stroke="#F5A85B" strokeWidth="2" strokeDasharray="4 4" />
        <text x="30" y="44" fill="#FFFFFF">Top tether</text>
        <text x="30" y="60" fill="#9DB8C4" fontSize="10" fontWeight="500">for forward-facing</text>
      </g>
    </svg>
  );
}

/* ---------- Stage illustrations ---------- */
export function StageIllustration({ type }) {
  const common = { stroke: '#0F2E3D', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };

  if (type === 'infant') {
    return (
      <svg viewBox="0 0 220 220" role="img" aria-label="Rear-facing infant car seat illustration">
        <circle cx="110" cy="110" r="96" fill="#D6F3EC" />
        <path d="M74 86c-10-2-16-12-14-22 2-10 12-16 22-14" fill="none" stroke="#0F2E3D" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 158l10-64c3-18 18-30 36-30h30c18 0 32 13 33 31l4 63Z" fill="#F5A85B" {...common} />
        <path d="M72 151l8-57c2-13 13-22 26-22h24c13 0 23 9 24 22l4 57Z" fill="#FFF0DC" {...common} />
        <circle cx="112" cy="96" r="18" fill="#F7C69F" {...common} />
        <path d="M95 93c2-13 10-19 18-19s17 7 17 19c-6-6-11-8-17-8s-12 2-18 8Z" fill="#5A3E36" stroke="none" />
        <path d="M104 120l8 10 8-10" fill="none" stroke="#0F2E3D" strokeWidth="4.5" />
        <rect x="112" y="129" width="10" height="7" rx="2" fill="#0E9F8A" />
        <rect x="54" y="156" width="110" height="16" rx="7" fill="#0F2E3D" />
        <path d="M44 112H28" stroke="#0E9F8A" strokeWidth="5" strokeLinecap="round" />
        <path d="m36 104-8 8 8 8" fill="none" stroke="#0E9F8A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'convertible') {
    return (
      <svg viewBox="0 0 220 220" role="img" aria-label="Rear-facing convertible car seat illustration">
        <circle cx="110" cy="110" r="96" fill="#E1EEFB" />
        <path d="M56 168l14-84c3-18 19-31 37-31h24c19 0 34 13 37 32l10 83Z" fill="#3D7EC9" {...common} />
        <path d="M72 160l12-76c2-12 13-21 25-21h18c12 0 23 9 25 21l9 76Z" fill="#EAF3FD" {...common} />
        <circle cx="112" cy="96" r="17" fill="#F7C69F" {...common} />
        <path d="M96 93c2-12 9-18 17-18s16 6 17 18c-5-5-11-8-17-8s-11 3-17 8Z" fill="#5A3E36" stroke="none" />
        <path d="M100 120l12 13 12-13" fill="none" stroke="#0F2E3D" strokeWidth="4.5" />
        <rect x="106" y="130" width="12" height="7" rx="2" fill="#F5A85B" />
        <rect x="48" y="164" width="126" height="18" rx="8" fill="#0F2E3D" />
        <path d="M44 116H28" stroke="#3D7EC9" strokeWidth="5" strokeLinecap="round" />
        <path d="m36 108-8 8 8 8" fill="none" stroke="#3D7EC9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'harness') {
    return (
      <svg viewBox="0 0 220 220" role="img" aria-label="Forward-facing harnessed car seat illustration">
        <circle cx="110" cy="110" r="96" fill="#FFF0DC" />
        <circle cx="160" cy="32" r="7" fill="#F5A85B" {...common} />
        <path d="M160 39v22" stroke="#F5A85B" strokeWidth="3.5" strokeDasharray="5 4" />
        <path d="M66 166l6-90c1-20 16-35 36-35h18c20 0 35 15 36 35l6 90Z" fill="#F5A85B" {...common} />
        <path d="M80 158l5-82c1-14 12-24 25-24h6c13 0 24 10 25 24l5 82Z" fill="#FFF8EE" {...common} />
        <circle cx="110" cy="84" r="17" fill="#F7C69F" {...common} />
        <path d="M94 81c2-12 9-18 16-18s15 6 16 18c-5-5-10-8-16-8s-11 3-16 8Z" fill="#5A3E36" stroke="none" />
        <path d="M95 110l15 18 15-18" fill="none" stroke="#0F2E3D" strokeWidth="4.5" />
        <path d="M95 110v30M125 110v30" stroke="#0F2E3D" strokeWidth="4.5" />
        <rect x="104" y="121" width="12" height="7" rx="2" fill="#0E9F8A" />
        <rect x="58" y="164" width="104" height="17" rx="8" fill="#0F2E3D" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 220" role="img" aria-label="Booster seat with vehicle seat belt illustration">
      <circle cx="110" cy="110" r="96" fill="#FDE7E2" />
      <path d="M68 174V82c0-18 14-32 32-32h40c18 0 32 14 32 32v92" fill="#F27865" {...common} />
      <path d="M82 168V86c0-12 9-22 21-22h24c12 0 21 10 21 22v82" fill="#FFF1EE" {...common} />
      <circle cx="110" cy="90" r="16" fill="#F7C69F" {...common} />
      <path d="M95 87c2-11 8-17 15-17s14 6 15 17c-5-5-10-7-15-7s-10 2-15 7Z" fill="#5A3E36" stroke="none" />
      <path d="M52 70l54 40 62-40" fill="none" stroke="#0F2E3D" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 158h96" stroke="#0F2E3D" strokeWidth="6" strokeLinecap="round" />
      <rect x="58" y="170" width="104" height="16" rx="8" fill="#0F2E3D" />
    </svg>
  );
}

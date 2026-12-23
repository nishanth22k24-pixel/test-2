import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';

const PROGRESS_KEY = 'seatright-install-progress-v1';

const SEAT_OPTIONS = [
  { id: 'rear-infant', label: 'Rear-Facing Infant', supportsLatch: true },
  { id: 'rear-convertible', label: 'Rear-Facing Convertible', supportsLatch: true },
  { id: 'forward-harness', label: 'Forward-Facing Harness', supportsLatch: true },
  { id: 'booster', label: 'Booster Seat', supportsLatch: false },
];

const GUIDES = {
  'rear-infant': [
    {
      id: 'position',
      title: 'Pick the back seat (no airbag)',
      summary: 'Place the base in the rear center or rear outboard seat — never in front of an active passenger airbag.',
      illustration: 'airbag',
      doText: 'Rear seat facing the back window',
      dontText: 'Front seat with active airbag',
      tip: 'Read both your car seat manual and vehicle owner’s manual to confirm which seats allow installation.',
    },
    {
      id: 'recline',
      title: 'Check the recline angle indicator',
      summary: 'Use the level bubble, line, or arrow on the base so your baby’s head does not flop forward.',
      illustration: 'recline',
      doText: 'Bubble or arrow inside the safe zone',
      dontText: 'Too upright on a sloped vehicle seat',
      tip: 'Park on level ground when verifying the angle. Check if your manual allows a rolled towel if adjustment runs out.',
    },
    {
      id: 'secure',
      title: 'Route and lock the anchor or belt',
      summary: (method) =>
        method === 'latch'
          ? 'Clip both lower anchor (ISOFIX/LATCH) connectors onto the metal bars in the seat crease until you hear a solid click.'
          : 'Thread the vehicle seat belt through the blue rear-facing belt path, buckle it, and switch the retractor to locked mode.',
      illustration: (method) => (method === 'latch' ? 'latch' : 'belt-path'),
      doText: (method) =>
        method === 'latch' ? 'One method only: lower anchors clicked tight' : 'Belt flat, untwisted, retractor locked',
      dontText: 'Using LATCH and seat belt together',
      tip: 'Push your knee or hand down into the base while tightening to remove slack evenly.',
    },
    {
      id: 'wiggle',
      title: 'Do the 1-inch wiggle test',
      summary: 'Grab the base right at the belt path using your non-dominant hand and tug side-to-side and front-to-back.',
      illustration: 'wiggle',
      doText: 'Moves less than 2.5 cm (1 inch)',
      dontText: 'Testing from the top edge of the shell',
      tip: 'Some movement at the head end of a rear-facing seat is normal — only measure at the belt path.',
    },
    {
      id: 'harness',
      title: 'Pinch test & armpit chest clip',
      summary: 'Harness straps must start at or below your baby’s shoulders, lie flat, pass the pinch test, and have the chest clip at armpit level.',
      illustration: 'pinch',
      doText: 'Snug straps with chest clip at armpits',
      dontText: 'Puffy winter coat or slack webbing',
      tip: 'Remove any unapproved padded inserts or neck pillows that did not come in the box.',
    },
  ],
  'rear-convertible': [
    {
      id: 'position',
      title: 'Confirm rear-facing clearance',
      summary: 'Place the convertible seat rear-facing in the back seat and verify there is clearance behind the front seat if required by your manual.',
      illustration: 'airbag',
      doText: 'Rear-facing until max shell limit',
      dontText: 'Turning forward just because legs bend',
      tip: 'Crossing or bending legs is completely safe for toddlers and not a sign to turn forward.',
    },
    {
      id: 'recline',
      title: 'Set the toddler recline angle',
      summary: 'Adjust the base foot to the rear-facing line recommended for your child’s age and neck control.',
      illustration: 'recline',
      doText: 'Recline indicator within allowed range',
      dontText: 'Guessing angle without checking the label',
      tip: 'Older toddlers can often ride slightly more upright than newborns if the label permits it.',
    },
    {
      id: 'secure',
      title: 'Tighten via rear-facing path',
      summary: (method) =>
        method === 'latch'
          ? 'Attach the lower anchors through the rear-facing belt path and verify your child + seat weight stays below the LATCH limit.'
          : 'Feed the vehicle belt through the blue rear-facing path, lock the belt retractor, and remove all slack.',
      illustration: (method) => (method === 'latch' ? 'latch' : 'belt-path'),
      doText: 'Tight through the rear-facing color path',
      dontText: 'Accidentally using the forward-facing path',
      tip: 'Once child + seat weight nears 30 kg (65 lb), switch from lower anchors to the vehicle seat belt.',
    },
    {
      id: 'wiggle',
      title: 'Pass the 1-inch belt-path test',
      summary: 'Check side-to-side and forward movement firmly at the belt path where the strap passes through the seat.',
      illustration: 'wiggle',
      doText: 'Less than 2.5 cm (1 inch) movement',
      dontText: 'Loose strap allowing the seat to tip',
      tip: 'Re-check tightness every 6 months and after every long trip or car wash.',
    },
    {
      id: 'harness',
      title: 'Check shoulder height & pinch test',
      summary: 'Straps exit at or below the shoulders, chest clip rests level with the armpits, and zero slack can be pinched at the collarbone.',
      illustration: 'pinch',
      doText: 'Head stays 2.5 cm below top of shell',
      dontText: 'Chest clip sliding onto stomach or neck',
      tip: 'Keep straps flat without twists from the seat back all the way down to the buckle.',
    },
  ],
  'forward-harness': [
    {
      id: 'position',
      title: 'Verify forward-facing readiness',
      summary: 'Switch forward only after your child reaches the rear-facing height or weight limit printed on the car seat label.',
      illustration: 'airbag',
      doText: 'Back seat, upright forward-facing angle',
      dontText: 'Switching early before maxing rear-facing',
      tip: 'Always check whether your vehicle headrest interferes with the back of the car seat.',
    },
    {
      id: 'secure',
      title: 'Route through forward-facing path',
      summary: (method) =>
        method === 'latch'
          ? 'Route lower anchor straps through the forward-facing path, clip to both metal bars, and pull tight while pressing into the seat.'
          : 'Pass the vehicle seat belt through the forward-facing path (usually orange/red), buckle, lock the retractor, and tighten.',
      illustration: (method) => (method === 'latch' ? 'latch' : 'belt-path'),
      doText: 'Check the forward-facing color label',
      dontText: 'Leaving the belt unlocked or twisted',
      tip: 'Check the lower anchor weight limit printed on your seat — switch to the seat belt once exceeded.',
    },
    {
      id: 'tether',
      title: 'Attach & tighten the top tether',
      summary: 'Hook the top tether strap to the designated vehicle tether anchor behind the seat (never a cargo tie-down) and pull snug.',
      illustration: 'tether',
      doText: 'Clipped to marked tether anchor symbol',
      dontText: 'Skipping the tether on forward-facing seats',
      tip: 'A top tether can reduce forward head movement in a crash by 10–15 cm (4–6 inches).',
    },
    {
      id: 'wiggle',
      title: 'Verify with the 1-inch wiggle test',
      summary: 'Grip at the forward-facing belt path and verify less than 2.5 cm (1 inch) of movement side-to-side and forward.',
      illustration: 'wiggle',
      doText: 'Firm base with zero excess slack',
      dontText: 'Accepting loose play because tether is on',
      tip: 'Both the belt path and top tether should be tight together.',
    },
    {
      id: 'harness',
      title: 'Harness at or above shoulders',
      summary: 'For forward-facing, shoulder straps must exit at or just above the shoulders. Buckle, position chest clip at armpits, and pass the pinch test.',
      illustration: 'pinch',
      doText: 'Straps at or above shoulder level',
      dontText: 'Straps coming from below the shoulders',
      tip: 'Move to a booster only after outgrowing the harness height/weight limit and sitting upright reliably.',
    },
  ],
  booster: [
    {
      id: 'position',
      title: 'Use a lap-and-shoulder belt seat',
      summary: 'Never use a booster with a lap-only belt. Choose a high-back booster if the vehicle seat lacks a headrest behind the child’s ears.',
      illustration: 'airbag',
      doText: 'Back seat with lap-and-shoulder belt',
      dontText: 'Booster paired with a lap-only belt',
      tip: 'High-back boosters also guide the shoulder belt nicely for younger school-age kids.',
    },
    {
      id: 'belt-fit',
      title: 'Route lap low & shoulder across chest',
      summary: 'Thread the shoulder belt through the upper guide and place the lap belt under both armrests, low across the upper thighs/hips.',
      illustration: 'booster-belt',
      doText: 'Lap low on hips · shoulder across collarbone',
      dontText: 'Lap on belly or belt tucked behind back',
      tip: 'Never let a child put the shoulder belt under their arm — it can cause severe injury in a crash.',
    },
    {
      id: 'check-posture',
      title: 'Check upright posture & secure when empty',
      summary: 'Make sure your child stays upright with knees bending comfortably. Buckle unoccupied boosters so they do not fly loose during braking.',
      illustration: 'pinch',
      doText: 'Buckle empty booster between trips',
      dontText: 'Leaving an unsecured booster on the seat',
      tip: 'Run the 5-Step Belt Fit Test in every car before graduating to the seat belt alone.',
    },
  ],
};

function StepIllustration({ type }) {
  const stroke = '#0F2E3D';
  if (type === 'airbag') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Install car seat in the rear seat away from front airbags">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        {/* Car shell */}
        <path d="M40 164c0-20 12-34 30-38l40-10 30-42c8-10 18-14 32-14h98c14 0 26 6 34 18l24 38c14 4 22 18 22 34v14H40Z" fill="#1C5366" />
        <path d="M98 118l24-36c4-6 10-9 18-9h52v45H98Z" fill="#D9F1F7" />
        <path d="M204 73h60c8 0 15 4 20 10l22 35H204V73Z" fill="#D9F1F7" />
        {/* Highlighted rear seat check */}
        <rect x="118" y="84" width="44" height="32" rx="6" fill="#0E9F8A" />
        <path d="m130 100 7 7 15-15" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Front airbag warning circle */}
        <circle cx="272" cy="98" r="15" fill="#F27865" />
        <path d="m266 92 12 12M278 92l-12 12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="110" cy="166" r="22" fill="#0A2230" />
        <circle cx="110" cy="166" r="9" fill="#D4E2E7" />
        <circle cx="274" cy="166" r="22" fill="#0A2230" />
        <circle cx="274" cy="166" r="9" fill="#D4E2E7" />
        <text x="140" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#0A7F6F">
          BACK SEAT ✓
        </text>
        <text x="272" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#C2412D">
          NO AIRBAG ✕
        </text>
      </svg>
    );
  }
  if (type === 'recline') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Recline angle indicator centered in the green safe zone">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        {/* Vehicle seat base */}
        <path d="M56 176h248v16H56z" fill="#1C5366" />
        <path d="M68 62h24v114H68z" fill="#1C5366" />
        {/* Reclined shell */}
        <path d="M110 168l42-86c6-12 20-16 32-10l42 20-34 76Z" fill="#F5A85B" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <rect x="108" y="160" width="110" height="16" rx="6" fill={stroke} />
        {/* Angle arc */}
        <path d="M226 160 A46 46 0 0 0 202 120" fill="none" stroke="#0E9F8A" strokeWidth="5" strokeDasharray="5 4" />
        {/* Bubble level indicator */}
        <g transform="translate(230, 62)">
          <rect width="102" height="44" rx="22" fill="#FFFFFF" stroke="#B7E4DA" strokeWidth="2.5" />
          <rect x="33" y="8" width="36" height="28" rx="10" fill="#D6F3EC" />
          <circle cx="51" cy="22" r="9" fill="#0E9F8A" />
          <text x="51" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
            Bubble centered
          </text>
        </g>
        <text x="158" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Check on flat, level ground
        </text>
      </svg>
    );
  }
  if (type === 'latch') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Lower anchor ISOFIX LATCH clip clicking onto vehicle metal bar">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        {/* Seat crease */}
        <rect x="52" y="42" width="44" height="122" rx="14" fill="#1C5366" />
        <rect x="52" y="148" width="256" height="32" rx="12" fill="#1C5366" />
        {/* Metal U-bar anchor */}
        <circle cx="104" cy="144" r="11" fill="none" stroke="#9DB8C4" strokeWidth="6" />
        {/* LATCH strap and clip */}
        <path d="M126 144h110" stroke="#0E9F8A" strokeWidth="14" strokeLinecap="round" />
        <rect x="114" y="131" width="32" height="26" rx="6" fill={stroke} />
        <path d="M114 144h-8" stroke="#F5A85B" strokeWidth="6" strokeLinecap="round" />
        {/* Car seat base */}
        <rect x="218" y="96" width="90" height="58" rx="14" fill="#F5A85B" stroke={stroke} strokeWidth="3" />
        {/* Click badge */}
        <g transform="translate(118, 56)">
          <rect width="98" height="36" rx="18" fill="#0E9F8A" />
          <text x="49" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#FFFFFF">
            CLICK! ✓
          </text>
        </g>
        <path d="M150 92l-26 36" stroke="#0E9F8A" strokeWidth="2.5" strokeDasharray="4 4" />
        <text x="180" y="202" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Lower anchors (ISOFIX / LATCH) — check weight limit
        </text>
      </svg>
    );
  }
  if (type === 'belt-path') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Vehicle seat belt routed flat through the car seat belt path and locked">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        <rect x="78" y="42" width="204" height="128" rx="22" fill="#F5A85B" stroke={stroke} strokeWidth="3" />
        <rect x="104" y="56" width="152" height="96" rx="14" fill="#FFF3E0" />
        {/* Highlighted belt path */}
        <rect x="66" y="108" width="228" height="26" rx="6" fill="#D6F3EC" opacity="0.9" />
        <path d="M40 121h280" stroke={stroke} strokeWidth="10" strokeLinecap="round" />
        {/* Buckle */}
        <rect x="254" y="109" width="26" height="24" rx="5" fill="#F27865" stroke={stroke} strokeWidth="2.5" />
        {/* Lock icon badge */}
        <g transform="translate(152, 62)">
          <rect width="56" height="32" rx="10" fill="#0E9F8A" />
          <text x="28" y="21" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#FFFFFF">
            LOCKED
          </text>
        </g>
        <text x="180" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Route flat through correct color-coded belt path
        </text>
      </svg>
    );
  }
  if (type === 'tether') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Top tether strap anchored behind the vehicle seat back">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        {/* Vehicle rear seat back */}
        <path d="M180 46h28v132h-28z" fill="#1C5366" />
        <rect x="76" y="156" width="146" height="22" rx="9" fill="#1C5366" />
        {/* Forward-facing car seat */}
        <path d="M98 156l14-88c3-14 14-22 28-22h24v110Z" fill="#F5A85B" stroke={stroke} strokeWidth="3" />
        {/* Top tether strap over top to anchor behind seat */}
        <path d="M148 48c42-14 90 10 102 64l8 36" fill="none" stroke="#0E9F8A" strokeWidth="8" strokeLinecap="round" />
        {/* Vehicle tether anchor point */}
        <circle cx="258" cy="150" r="14" fill={stroke} />
        <circle cx="258" cy="150" r="5" fill="#F5A85B" />
        {/* Label */}
        <g transform="translate(216, 40)">
          <rect width="122" height="36" rx="18" fill="#0E9F8A" />
          <text x="61" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#FFFFFF">
            TOP TETHER ✓
          </text>
        </g>
        <text x="180" y="200" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Always attach top tether for forward-facing seats
        </text>
      </svg>
    );
  }
  if (type === 'wiggle') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="1-inch wiggle test at the belt path">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        {/* Base */}
        <rect x="92" y="88" width="176" height="68" rx="16" fill="#F5A85B" stroke={stroke} strokeWidth="3" />
        {/* Belt path */}
        <path d="M62 122h236" stroke={stroke} strokeWidth="10" strokeLinecap="round" />
        {/* Left/Right arrows */}
        <path d="M46 122h32M46 122l12-10M46 122l12 10" stroke="#0E9F8A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M314 122h-32M314 122l-12-10M314 122l-12 10" stroke="#0E9F8A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Measurement badge */}
        <g transform="translate(110, 34)">
          <rect width="140" height="36" rx="18" fill="#0F2E3D" />
          <text x="70" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#5EEAD4">
            &lt; 2.5 cm (1 in)
          </text>
        </g>
        <text x="180" y="192" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Check movement firmly at the belt path only
        </text>
      </svg>
    );
  }
  if (type === 'booster-belt') {
    return (
      <svg viewBox="0 0 360 220" role="img" aria-label="Booster seat with lap belt low on hips and shoulder belt across chest">
        <rect width="360" height="220" rx="18" fill="#E9F7F4" />
        <rect x="116" y="42" width="128" height="132" rx="22" fill="#F27865" stroke={stroke} strokeWidth="3" />
        <rect x="132" y="56" width="96" height="106" rx="14" fill="#FFF1EE" />
        {/* Child */}
        <circle cx="180" cy="84" r="21" fill="#F7C69F" stroke={stroke} strokeWidth="2.5" />
        <rect x="150" y="108" width="60" height="44" rx="16" fill="#0E9F8A" />
        {/* Correct belt path */}
        <path d="M98 46l124 106" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        <path d="M126 150h108" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
        {/* Labels */}
        <text x="278" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#0A7F6F">
          Across chest
        </text>
        <text x="278" y="154" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#0A7F6F">
          Low on hips
        </text>
        <text x="180" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
          Never on neck, face, or soft stomach
        </text>
      </svg>
    );
  }
  // pinch / harness
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label="Snug harness pinch test and chest clip at armpit level">
      <rect width="360" height="220" rx="18" fill="#E9F7F4" />
      <rect x="108" y="34" width="144" height="148" rx="26" fill="#5EEAD4" stroke={stroke} strokeWidth="3" />
      <rect x="122" y="48" width="116" height="122" rx="18" fill="#E6F7F3" />
      <circle cx="180" cy="80" r="22" fill="#F7C69F" stroke={stroke} strokeWidth="2.5" />
      <path d="M148 148c0-26 14-42 32-42s32 16 32 42v18h-64Z" fill="#F5A85B" />
      {/* Straps */}
      <path d="M158 106v60M202 106v60" stroke={stroke} strokeWidth="8" strokeLinecap="round" />
      {/* Chest clip */}
      <rect x="150" y="122" width="60" height="16" rx="5" fill="#0E9F8A" stroke={stroke} strokeWidth="2" />
      {/* Callouts */}
      <text x="58" y="108" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#0A7F6F">
        Pinch test:
      </text>
      <text x="58" y="123" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill={stroke}>
        Zero slack
      </text>
      <text x="304" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800" fill="#0A7F6F">
        Armpit level
      </text>
      <path d="M214 130h50" stroke="#0E9F8A" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M98 112h54" stroke="#0E9F8A" strokeWidth="2" strokeDasharray="4 4" />
      <text x="180" y="200" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill={stroke}>
        Thin layers only — skip puffy winter coats
      </text>
    </svg>
  );
}

export default function InstallGuide() {
  const [seatId, setSeatId] = useState('rear-infant');
  const [method, setMethod] = useState('latch');
  const [stepIndex, setStepIndex] = useState(0);
  const [verified, setVerified] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(verified));
    } catch {
      // Ignore storage limits.
    }
  }, [verified]);

  const activeSeat = SEAT_OPTIONS.find((s) => s.id === seatId) || SEAT_OPTIONS[0];
  const steps = GUIDES[seatId] || GUIDES['rear-infant'];
  const effectiveMethod = activeSeat.supportsLatch ? method : 'belt';
  const safeIndex = Math.min(stepIndex, steps.length - 1);
  const current = steps[safeIndex];

  const keyFor = (id) => `${seatId}:${effectiveMethod}:${id}`;
  const isStepDone = Boolean(verified[keyFor(current.id)]);
  const completedCount = steps.filter((s) => verified[keyFor(s.id)]).length;
  const pct = Math.round((completedCount / steps.length) * 100);

  const resolveText = (val) => (typeof val === 'function' ? val(effectiveMethod) : val);

  const toggleVerified = (id) => {
    const k = keyFor(id);
    setVerified((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const selectSeat = (id) => {
    setSeatId(id);
    setStepIndex(0);
  };

  return (
    <section className="section section--tint" id="install-guide">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="anchor" size={15} /> Illustrated Installation
          </span>
          <h2 className="section-title">Step-by-step setup with visual checks</h2>
          <p className="section-subtitle">
            Choose your seat type and install method. Walk through every illustrated step and
            tick it off right in the car — works completely offline.
          </p>
        </div>

        <div className="ig-toolbar">
          <div className="ig-tabs" role="tablist" aria-label="Car seat type">
            {SEAT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={seatId === opt.id}
                className={`ig-tab ${seatId === opt.id ? 'is-active' : ''}`}
                onClick={() => selectSeat(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {activeSeat.supportsLatch && (
            <div className="ig-method" role="group" aria-label="Installation method">
              <button
                type="button"
                className={`ig-method-btn ${method === 'latch' ? 'is-active' : ''}`}
                onClick={() => setMethod('latch')}
              >
                ISOFIX / LATCH
              </button>
              <button
                type="button"
                className={`ig-method-btn ${method === 'belt' ? 'is-active' : ''}`}
                onClick={() => setMethod('belt')}
              >
                Seat Belt
              </button>
            </div>
          )}
        </div>

        <div className="panel ig-card">
          <div className="ig-progress-row">
            <span>
              Step {safeIndex + 1} of {steps.length} · {completedCount}/{steps.length} verified
            </span>
            <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span>{pct}%</span>
          </div>

          <div className="ig-layout">
            <div className="ig-visual">
              <StepIllustration type={resolveText(current.illustration)} />
            </div>

            <div className="ig-body">
              <span className="ig-step-pill">
                Step {safeIndex + 1} · {effectiveMethod === 'latch' ? 'ISOFIX / LATCH' : 'Vehicle Seat Belt'}
              </span>
              <h3>{current.title}</h3>
              <p className="ig-summary">{resolveText(current.summary)}</p>

              <div className="ig-compare">
                <div className="ig-do">
                  <strong>✓ Do</strong>
                  <span>{resolveText(current.doText)}</span>
                </div>
                <div className="ig-dont">
                  <strong>✕ Avoid</strong>
                  <span>{resolveText(current.dontText)}</span>
                </div>
              </div>

              <div className="ig-tip">
                <Icon name="info" size={16} />
                <span>{current.tip}</span>
              </div>

              <div className="ig-actions">
                <button
                  type="button"
                  className={`btn btn--sm ${isStepDone ? 'btn--primary' : 'btn--outline'}`}
                  aria-pressed={isStepDone}
                  onClick={() => toggleVerified(current.id)}
                >
                  <Icon name="check" size={16} /> {isStepDone ? 'Step verified' : 'Mark step done'}
                </button>

                <div className="ig-nav-btns">
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    disabled={safeIndex === 0}
                    onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    disabled={safeIndex === steps.length - 1}
                    onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
                  >
                    Next step <Icon name="arrowRight" size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="ig-dots" aria-label="Jump to step">
            {steps.map((s, idx) => {
              const done = Boolean(verified[keyFor(s.id)]);
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`ig-dot-btn ${idx === safeIndex ? 'is-current' : ''} ${done ? 'is-done' : ''}`}
                  onClick={() => setStepIndex(idx)}
                >
                  <span>{done ? '✓' : idx + 1}</span>
                  <small>{s.title}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

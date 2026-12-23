// Educational content for SeatRight.
// Guidance reflects widely accepted child passenger safety principles
// (AAP, NHTSA, and certified Child Passenger Safety Technicians).
// Always follow the car seat manufacturer's instructions and local laws.

const hero = {
  badge: 'Child Passenger Safety, Made Simple',
  title: 'Every ride, the right seat.',
  subtitle:
    "Confusing limits, conflicting advice, and installation stress? SeatRight turns car-seat safety into clear, step-by-step guidance tailored to your child.",
  highlights: [
    'Rear-facing as long as possible',
    'Correct fit & harness every ride',
    'Back seat until age 13',
  ],
};

const stats = [
  { value: '71%', label: 'of car seats are used incorrectly in some way', icon: 'alert' },
  { value: '2x', label: 'safer to ride rear-facing as long as possible', icon: 'shield' },
  { value: '5-step', label: 'belt fit test before going booster-free', icon: 'check' },
  { value: 'Age 13', label: 'recommended age to ride in the front seat', icon: 'heart' },
];

const stages = [
  {
    id: 'rear-facing-infant',
    order: 1,
    name: 'Rear-Facing Infant',
    shortName: 'Infant',
    ageRange: 'Birth – 12–24+ months',
    weightRange: 'Up to seat limit (often 4–16 kg)',
    heightRange: 'Head 2.5 cm below shell top',
    seatType: 'Rear-facing infant-only or convertible seat',
    direction: 'Rear-facing',
    icon: 'infant',
    accent: 'teal',
    summary:
      'The safest start. A rear-facing seat cradles the head, neck, and spine and spreads crash forces across the shell.',
    keyRules: [
      'Install with the seat reclined enough to keep the airway open.',
      'Harness straps should come from at or just below the shoulders.',
      'Never place a rear-facing seat in front of an active airbag.',
      'No aftermarket inserts or bulky coats under the harness.',
    ],
    transitionWhen:
      "Move on only when your child reaches the infant seat's height or weight limit.",
  },
  {
    id: 'rear-facing-convertible',
    order: 2,
    name: 'Rear-Facing Convertible',
    shortName: 'Toddler',
    ageRange: 'Around 1 – 4 years',
    weightRange: "Follow the seat's rear-facing limit",
    heightRange: 'Head within 2.5 cm of the shell top',
    seatType: 'Convertible or all-in-one seat, used rear-facing',
    direction: 'Rear-facing',
    icon: 'toddler',
    accent: 'blue',
    summary:
      'Keep your child rear-facing until they max out the rear-facing height or weight limit of their convertible seat — often well past age two.',
    keyRules: [
      'Use the lower anchors (LATCH) or seat belt — not both unless the manual allows it.',
      'Check the recline indicator at every install.',
      'Keep the chest clip at armpit level and harness snug.',
      'Legs can bend or cross; leg position is not a reason to turn forward.',
    ],
    transitionWhen:
      'Switch forward-facing only after reaching the rear-facing height or weight limit printed on the seat label.',
  },
  {
    id: 'forward-facing-harness',
    order: 3,
    name: 'Forward-Facing Harness',
    shortName: 'Harness',
    ageRange: 'Around 2 – 6+ years',
    weightRange: 'Up to harness limit (often 18–29 kg)',
    heightRange: 'Shoulders below the top harness slot',
    seatType: 'Forward-facing convertible or harnessed combo seat',
    direction: 'Forward-facing',
    icon: 'harness',
    accent: 'amber',
    summary:
      "A 5-point harness with a top tether keeps your child securely positioned and reduces head movement in a crash.",
    keyRules: [
      'Always attach the top tether when forward-facing — it greatly reduces forward head travel.',
      'Use the top harness slot at or just above the shoulders.',
      'Check that the seat moves less than 2.5 cm at the belt path.',
      'Keep the chest clip level with the armpits.',
    ],
    transitionWhen:
      'Move to a booster only when your child exceeds the forward-facing harness height or weight limit and can sit properly.',
  },
  {
    id: 'booster',
    order: 4,
    name: 'Booster Seat',
    shortName: 'Booster',
    ageRange: 'Around 4 – 10+ years',
    weightRange: 'Typically 15–36 kg (follow seat label)',
    heightRange: 'Until vehicle belt fits properly (~145 cm)',
    seatType: 'High-back or backless booster, then seat belt alone',
    direction: 'Forward-facing',
    icon: 'booster',
    accent: 'coral',
    summary:
      "A booster lifts your child so the vehicle's lap-and-shoulder belt fits across the strong bones of the pelvis and chest.",
    keyRules: [
      'Use a high-back booster when the vehicle has no headrest or poor belt routing.',
      'Lap belt must lie low across the hips, not the stomach.',
      'Shoulder belt must cross the chest and stay off the neck and face.',
      'Child must sit upright the whole trip with knees bending at the seat edge.',
    ],
    transitionWhen:
      'Graduate to the vehicle seat belt alone only when the 5-step belt fit test passes in every car.',
  },
];

const safetyTips = [
  { id: 'rear-longer', title: 'Keep them rear-facing longer', text: 'Rear-facing protects the head, neck, and spine. Stay rear-facing until your child reaches the maximum rear-facing limit of their seat.', icon: 'rear' },
  { id: 'back-seat', title: 'The back seat is safest', text: 'Children under 13 should ride in the back seat, away from front airbags and impact zones.', icon: 'shield' },
  { id: 'snug-harness', title: 'Snug harness, no bulky layers', text: 'You should not be able to pinch any slack at the shoulder. Skip puffy coats — put the coat on backwards over the harness instead.', icon: 'harness' },
  { id: 'tether', title: 'Always use the top tether', text: 'For forward-facing seats, the top tether anchors to the vehicle and greatly reduces how far the child’s head moves forward in a crash.', icon: 'anchor' },
];

const features = [
  { id: 'fit-finder', title: 'Seat Fit Finder', description: "Enter your child's age, weight, and height to get a clear recommendation for the right stage and seat type.", icon: 'compass', tag: 'Personalized' },
  { id: 'install-checklist', title: 'Installation Checklist', description: 'A practical ride-along checklist that walks you through anchor points, recline, harness fit, and the 1-inch wiggle test.', icon: 'checklist', tag: 'Step-by-step' },
  { id: 'stage-guides', title: 'Stage-by-Stage Guides', description: "Know exactly when to move to the next seat — based on your seat's limits, not just your child's birthday.", icon: 'stages', tag: 'Clear limits' },
  { id: 'belt-fit', title: '5-Step Belt Fit Test', description: 'Find out when your child is truly ready for a vehicle seat belt alone, with a simple checklist for every car.', icon: 'belt', tag: 'Readiness' },
];

const checklist = [
  { id: 'read-manuals', title: 'Read both manuals', detail: 'Review your car seat manual and your vehicle owner’s manual for seating positions and anchor locations.', group: 'Before you install' },
  { id: 'choose-position', title: 'Choose the right spot', detail: 'Install in the back seat, away from side airbags and active front airbags.', group: 'Before you install' },
  { id: 'choose-method', title: 'Pick one install method', detail: 'Use either lower anchors (LATCH) or the vehicle seat belt — not both, unless both manuals specifically allow it.', group: 'Installation' },
  { id: 'recline', title: 'Check the recline angle', detail: 'Use the seat’s recline indicator. Infants need a flatter angle to keep their airway open.', group: 'Installation' },
  { id: 'wiggle', title: 'Do the 1-inch wiggle test', detail: 'Grip the seat at the belt path and shake side-to-side and front-to-back. Movement should be less than 2.5 cm (1 inch).', group: 'Installation' },
  { id: 'tether', title: 'Attach the top tether', detail: 'Required for every forward-facing installation. Check that the tether indicator shows green (if equipped).', group: 'Installation' },
  { id: 'harness-slot', title: 'Set the harness height', detail: 'Rear-facing: at or just below the shoulders. Forward-facing: at or just above the shoulders.', group: 'Seating your child' },
  { id: 'pinch-test', title: 'Pass the pinch test', detail: 'Tighten the harness until you cannot pinch any webbing slack at the collarbone.', group: 'Seating your child' },
  { id: 'chest-clip', title: 'Position the chest clip', detail: 'Place the chest clip level with your child’s armpits.', group: 'Seating your child' },
  { id: 'no-extras', title: 'Remove bulky layers & extras', detail: 'No puffy coats, towels, or unapproved inserts between your child and the harness.', group: 'Seating your child' },
];

const beltFitSteps = [
  'Child can sit upright and stay seated the entire trip without slouching.',
  'Back rests against the vehicle seat back.',
  'Knees bend naturally at the edge of the seat cushion.',
  'Feet rest flat on the floor (not dangling).',
  'Lap belt sits low across the hips, not the soft belly, and shoulder belt crosses the chest without touching the neck or face.',
];

const faqs = [
  { id: 'when-forward', question: 'When should my child turn forward-facing?', answer: 'Not at a birthday. Keep your child rear-facing until they reach the rear-facing height or weight limit listed on their car seat label. For many children that is age 3 or 4, and some convertible seats allow rear-facing even longer.' },
  { id: 'latch-or-belt', question: 'Is LATCH safer than the vehicle seat belt?', answer: 'Both are equally safe when used correctly. Lower anchors have their own weight limit (combined child + seat weight), so once your child and seat exceed it, switch to the vehicle seat belt and top tether.' },
  { id: 'used-seat', question: 'Can I use a second-hand car seat?', answer: 'Only if you know its full history: never use a seat that has been in a crash, is expired, is missing parts or labels, or has an unknown recall status. Check the manufacturer’s expiration date and recall database.' },
  { id: 'coat', question: 'Can my child wear a winter coat in the car seat?', answer: 'Bulky coats compress in a crash and can leave the harness dangerously loose. Dress your child in thin, warm layers, buckle the harness snugly, then place the coat or a blanket over them.' },
  { id: 'sleeping', question: 'Is it safe if my child falls asleep in a car seat?', answer: 'For routine car rides, a sleeping child in a properly installed, correctly reclined rear-facing seat is generally fine. Never leave a child unattended in a vehicle, and always check their head position and airway.' },
  { id: 'certified-help', question: 'How can I get my installation checked in person?', answer: 'Book a free check with a certified Child Passenger Safety Technician (CPST) through a local hospital, fire department, or Safe Kids coalition. They will teach you how to install and buckle your child correctly.' },
];

const disclaimer =
  "SeatRight provides general educational information and is not a substitute for the car seat manufacturer's instructions, your vehicle manual, local laws, or an in-person check by a certified Child Passenger Safety Technician (CPST).";

/**
 * Recommend a stage using conservative, limit-based rules.
 * @param {{ ageMonths: number, weightKg: number, heightCm: number }} input
 */
function recommendSeat({ ageMonths, weightKg, heightCm }) {
  const warnings = [];

  const canPassBeltFit = heightCm >= 145 && weightKg >= 22 && ageMonths >= 48;
  const canUseBooster = weightKg >= 18 && heightCm >= 110 && ageMonths >= 48;
  const harnessLimit = ageMonths >= 24 && (weightKg >= 18 || heightCm >= 100);
  const rearConvertible = ageMonths >= 12 && (weightKg >= 9 || heightCm >= 75);

  let stage;
  if (canPassBeltFit) {
    stage = {
      id: 'seat-belt',
      name: 'Vehicle Seat Belt (with booster as needed)',
      direction: 'Forward-facing',
      seatType: 'Vehicle lap-and-shoulder belt; booster for longer rides if belt fit is borderline',
      summary:
        'Your child may be ready to graduate from a booster, provided they pass the 5-step belt fit test in every vehicle.',
      nextStep: 'Run the 5-Step Belt Fit Test before dropping the booster completely.',
      accent: 'green',
    };
  } else if (canUseBooster) {
    stage = {
      id: 'booster',
      name: 'Booster Seat',
      direction: 'Forward-facing',
      seatType: 'High-back booster (or backless if the vehicle has a suitable headrest)',
      summary:
        'Your child is ready for a booster once they have maxed out their forward-facing harness and can sit upright and properly for the entire trip.',
      nextStep:
        'Confirm your child has outgrown the harness by height or weight before switching, and check belt routing on every ride.',
      accent: 'coral',
    };
  } else if (harnessLimit) {
    stage = {
      id: 'forward-facing-harness',
      name: 'Forward-Facing Harness',
      direction: 'Forward-facing',
      seatType: 'Forward-facing 5-point harness seat with top tether',
      summary:
        'A harnessed seat with a top tether offers the best protection until your child reaches the seat’s forward-facing limits.',
      nextStep: 'Always attach the top tether and use the harness slot at or above the shoulders.',
      accent: 'amber',
    };
  } else if (rearConvertible) {
    stage = {
      id: 'rear-facing-convertible',
      name: 'Rear-Facing Convertible Seat',
      direction: 'Rear-facing',
      seatType: 'Convertible or all-in-one seat used rear-facing',
      summary:
        'Your child is likely ready for a rear-facing convertible seat if they have outgrown an infant seat — but they should stay rear-facing as long as they fit.',
      nextStep:
        'Check the rear-facing height and weight limits on your specific seat before ever turning it forward.',
      accent: 'blue',
    };
  } else {
    stage = {
      id: 'rear-facing-infant',
      name: 'Rear-Facing Infant Seat',
      direction: 'Rear-facing',
      seatType: 'Rear-facing infant-only or convertible seat',
      summary:
        'Rear-facing is the safest position for your child right now. It supports the head, neck, and spine in a crash.',
      nextStep:
        'Recline the seat properly, keep the harness snug, and never place it in front of an active airbag.',
      accent: 'teal',
    };
  }

  if (ageMonths < 24) {
    warnings.push(
      'Children under 2 should always ride rear-facing. Keep rear-facing for as long as your seat allows.'
    );
  }
  if (ageMonths < 156) {
    warnings.push('Keep your child in the back seat until at least age 13.');
  }

  return {
    stage,
    tips: [
      "The seat's printed height and weight limits always override age ranges.",
      'Check the 1-inch wiggle test at the belt path after every install.',
      'Register your car seat so you receive recall notices.',
    ],
    warnings,
    disclaimer,
  };
}

module.exports = {
  hero,
  stats,
  stages,
  safetyTips,
  features,
  checklist,
  beltFitSteps,
  faqs,
  disclaimer,
  recommendSeat,
};

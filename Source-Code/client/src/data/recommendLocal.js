const DISCLAIMER =
  "SeatRight provides general educational information and is not a substitute for the car seat manufacturer's instructions, your vehicle manual, local laws, or an in-person check by a certified Child Passenger Safety Technician (CPST).";

export function recommendSeatLocal({ ageMonths, weightKg, heightCm }) {
  const warnings = [];

  if (!Number.isFinite(ageMonths) || !Number.isFinite(weightKg) || !Number.isFinite(heightCm)) {
    throw new Error('Please provide valid age (months), weight (kg), and height (cm).');
  }
  if (ageMonths < 0 || ageMonths > 216 || weightKg < 0 || weightKg > 90 || heightCm < 0 || heightCm > 200) {
    throw new Error('Values look out of range. Please double-check the numbers.');
  }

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
    disclaimer: DISCLAIMER,
    input: { ageMonths, weightKg, heightCm },
  };
}

import React, { useState } from 'react';
import { Icon } from './Icons';

const REGIONS = [
  {
    id: 'in',
    name: 'India',
    authority: 'Motor Vehicles Act (CMVR)',
    updated: '2025-01',
    rearFacing: 'Strongly recommended for infants and toddlers; enforcement varies by state and vehicle class.',
    boosterRule: 'Children under 14 must use an appropriate child restraint or safety belt when seated in the rear.',
    frontSeat: 'Avoid front seat for children under 13; never place rear-facing seats in front of an active airbag.',
    notes: 'Rules under Section 194B mandate seat belts or child restraints; check your state transport department updates.',
    bestPractice: 'Keep rear-facing until maxing out your seat’s rear-facing height/weight limit (often age 3–4), then use a 5-point harness before a booster.',
  },
  {
    id: 'us',
    name: 'United States',
    authority: 'State Laws & NHTSA / AAP',
    updated: '2025-01',
    rearFacing: 'Minimum varies by state (commonly under age 2 or 20–40 lb). Some states mandate until age 2.',
    boosterRule: 'Most states require a car seat or booster until age 7–8 (or 57 inches / 145 cm).',
    frontSeat: 'Several states prohibit front-seat riding below age 8–12 unless rear seats are full or absent.',
    notes: 'Always verify the exact statute in your state — neighboring states often have different cutoffs.',
    bestPractice: 'Stay rear-facing as long as the convertible seat permits, harness forward-facing to the top limit, and ride in the back seat until age 13.',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    authority: 'GOV.UK Child Car Seat Rules',
    updated: '2025-01',
    rearFacing: 'Height-based (i-Size / R129) seats must stay rear-facing until at least 15 months.',
    boosterRule: 'Mandatory until age 12 OR 135 cm tall (whichever comes first).',
    frontSeat: 'Illegal to use a rear-facing seat in the front unless the passenger airbag is deactivated.',
    notes: 'Backless boosters are only permitted for children taller than 125 cm and heavier than 22 kg on newer models.',
    bestPractice: 'Extended rear-facing up to age 4+ offers superior head/neck protection even after passing 15 months.',
  },
  {
    id: 'eu',
    name: 'European Union (i-Size)',
    authority: 'UN R129 / i-Size Framework',
    updated: '2025-01',
    rearFacing: 'Rear-facing mandatory until at least 15 months under UN R129 (i-Size).',
    boosterRule: 'Typically required up to 135 cm–150 cm depending on member country.',
    frontSeat: 'Rear-facing forbidden in front passenger seat unless airbag is switched off.',
    notes: 'Only R129-approved seats are sold new in the EU; individual countries set exact height cutoffs.',
    bestPractice: 'Use a rear-facing R129 seat past 15 months (up to 105 cm) and keep a high-back booster until 145–150 cm.',
  },
  {
    id: 'au',
    name: 'Australia',
    authority: 'AS/NZS 1754 / State Road Rules',
    updated: '2025-01',
    rearFacing: 'Rear-facing mandatory until at least 6 months of age.',
    boosterRule: 'Approved child restraint or booster required up to age 7.',
    frontSeat: 'Children under 4 cannot sit in the front row (ages 4–6 only if rear seats are filled by younger children).',
    notes: 'Australia uses shoulder-height markers on AS/NZS 1754 seats rather than weight limits alone.',
    bestPractice: 'Keep rear-facing well beyond 6 months (ideally 2–4 years) and continue booster use until passing the 5-step belt fit test (~145 cm).',
  },
  {
    id: 'ca',
    name: 'Canada',
    authority: 'Transport Canada / Provincial Laws',
    updated: '2025-01',
    rearFacing: 'Provincial minimums typically require rear-facing until 1 year and 9–10 kg.',
    boosterRule: 'Booster required until commonly age 8–9, 145 cm tall, or 36 kg depending on province.',
    frontSeat: 'Back seat strongly recommended (and mandated in some provinces) under age 13.',
    notes: 'Every province/territory publishes its own legal cutoffs; check local highway traffic acts.',
    bestPractice: 'Keep rear-facing to the seat’s maximum limit, stay in a 5-point harness longer, and keep kids in the back until age 13.',
  },
];

export default function LocalRules() {
  const [regionId, setRegionId] = useState('in');
  const [query, setQuery] = useState('');

  const filtered = REGIONS.filter((r) =>
    `${r.name} ${r.authority}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const active = REGIONS.find((r) => r.id === regionId) || REGIONS[0];

  return (
    <section className="section section--mint" id="rules">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="shield" size={15} /> Local Safety Rules
          </span>
          <h2 className="section-title">Legal minimums vs. best-practice safety</h2>
          <p className="section-subtitle">
            Laws tell you the minimum required to avoid a ticket. Best-practice guidance keeps
            your child significantly safer on every trip.
          </p>
        </div>

        <div className="lr-controls">
          <input
            type="search"
            className="lr-search"
            placeholder="Filter region (e.g. India, UK, US, Australia)…"
            aria-label="Filter region"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="lr-chips" role="tablist" aria-label="Select jurisdiction">
            {filtered.map((region) => (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={region.id === active.id}
                className={`ig-tab ${region.id === active.id ? 'is-active' : ''}`}
                onClick={() => setRegionId(region.id)}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lr-grid">
          <div className="panel lr-panel">
            <div className="lr-head">
              <div>
                <span className="lr-badge lr-badge--law">Legal Overview</span>
                <h3>{active.name}</h3>
                <p className="panel-sub">
                  {active.authority} · Summary reference ({active.updated})
                </p>
              </div>
            </div>

            <dl className="lr-list">
              <div>
                <dt>Rear-facing requirement</dt>
                <dd>{active.rearFacing}</dd>
              </div>
              <div>
                <dt>Booster &amp; restraint cutoff</dt>
                <dd>{active.boosterRule}</dd>
              </div>
              <div>
                <dt>Front-seat / airbag rule</dt>
                <dd>{active.frontSeat}</dd>
              </div>
              <div>
                <dt>Local note</dt>
                <dd>{active.notes}</dd>
              </div>
            </dl>
          </div>

          <div className="panel lr-panel lr-panel--best">
            <span className="lr-badge lr-badge--best">SeatRight Best Practice</span>
            <h3>Go beyond the legal minimum</h3>
            <p className="lr-best-text">{active.bestPractice}</p>

            <ul className="result-tips lr-tips">
              <li>
                <Icon name="check" size={16} /> Always prioritize the seat label’s printed weight and height limits over age alone.
              </li>
              <li>
                <Icon name="check" size={16} /> Replace any car seat involved in a moderate-to-severe crash or past its expiration date.
              </li>
              <li>
                <Icon name="check" size={16} /> Register your seat with the manufacturer for recall notices.
              </li>
            </ul>

            <div className="lr-disclaimer">
              <Icon name="alert" size={16} />
              <span>
                Laws change frequently by state and province. Verify current rules with your
                local transport authority before traveling.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

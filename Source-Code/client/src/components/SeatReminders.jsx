import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icons';

const SEATS_KEY = 'seatright-owned-seats-v1';
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const STAGE_LABELS = {
  'rear-facing-infant': 'Rear-Facing Infant',
  'rear-facing-convertible': 'Rear-Facing Convertible',
  'forward-facing-harness': 'Forward-Facing Harness',
  booster: 'Booster Seat',
};

const DEFAULT_SEATS = [
  {
    id: 'sample-1',
    label: 'Everyday Convertible (Sample)',
    vehicle: 'Primary Family Car',
    stage: 'rear-facing-convertible',
    manufactureDate: '2020-04-15',
    expiryDate: '2027-04-15',
    maxWeightKg: 20,
    maxHeightCm: 110,
    childWeightKg: 17.5,
    childHeightCm: 101,
    lastChecked: '2026-05-01',
  },
];

function readSeats() {
  try {
    const raw = localStorage.getItem(SEATS_KEY);
    if (!raw) return DEFAULT_SEATS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_SEATS;
  } catch {
    return DEFAULT_SEATS;
  }
}

function daysBetween(targetIso, now) {
  if (!targetIso) return null;
  const target = new Date(`${targetIso}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.ceil((target.getTime() - now.getTime()) / MS_PER_DAY);
}

function addYearsIso(dateIso, years) {
  if (!dateIso) return '';
  const dt = new Date(`${dateIso}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return '';
  dt.setFullYear(dt.getFullYear() + years);
  return dt.toISOString().slice(0, 10);
}

function evaluateSeat(seat, now) {
  const alerts = [];
  const daysToExpiry = daysBetween(seat.expiryDate, now);
  const daysSinceCheck = seat.lastChecked ? -daysBetween(seat.lastChecked, now) : null;

  if (daysToExpiry !== null) {
    if (daysToExpiry < 0) {
      alerts.push({
        level: 'urgent',
        text: `Expired ${Math.abs(daysToExpiry)} day${Math.abs(daysToExpiry) === 1 ? '' : 's'} ago — replace immediately.`,
      });
    } else if (daysToExpiry <= 30) {
      alerts.push({
        level: 'urgent',
        text: `Expires in ${daysToExpiry} day${daysToExpiry === 1 ? '' : 's'} — plan a replacement now.`,
      });
    } else if (daysToExpiry <= 120) {
      alerts.push({
        level: 'upcoming',
        text: `Expires in ${daysToExpiry} days (${seat.expiryDate}).`,
      });
    }
  }

  const maxW = Number(seat.maxWeightKg) || 0;
  const curW = Number(seat.childWeightKg) || 0;
  const maxH = Number(seat.maxHeightCm) || 0;
  const curH = Number(seat.childHeightCm) || 0;

  if (maxW > 0 && curW > maxW) {
    alerts.push({ level: 'urgent', text: `Child exceeds max weight (${curW} kg > ${maxW} kg) — upgrade seat.` });
  } else if (maxW > 0 && curW >= maxW * 0.85) {
    alerts.push({ level: 'upcoming', text: `Approaching weight limit (${curW} / ${maxW} kg). Start comparing the next stage.` });
  }

  if (maxH > 0 && curH > maxH) {
    alerts.push({ level: 'urgent', text: `Child exceeds max height (${curH} cm > ${maxH} cm) — upgrade seat.` });
  } else if (maxH > 0 && curH >= maxH * 0.9) {
    alerts.push({ level: 'upcoming', text: `Approaching height limit (${curH} / ${maxH} cm).` });
  }

  if (daysSinceCheck !== null && daysSinceCheck >= 180) {
    alerts.push({
      level: 'upcoming',
      text: `Install re-check overdue (${daysSinceCheck} days since last check).`,
    });
  }

  const status = alerts.some((a) => a.level === 'urgent')
    ? 'urgent'
    : alerts.some((a) => a.level === 'upcoming')
      ? 'upcoming'
      : 'good';

  return { status, alerts, daysToExpiry };
}

const emptyForm = {
  label: '',
  vehicle: 'Primary Car',
  stage: 'rear-facing-convertible',
  manufactureDate: '',
  expiryDate: '',
  maxWeightKg: '20',
  maxHeightCm: '110',
  childWeightKg: '',
  childHeightCm: '',
};

export default function SeatReminders() {
  const [seats, setSeats] = useState(readSeats);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [now] = useState(() => new Date());

  useEffect(() => {
    try {
      localStorage.setItem(SEATS_KEY, JSON.stringify(seats));
    } catch {
      // Ignore storage limits.
    }
  }, [seats]);

  const evaluated = useMemo(
    () => seats.map((seat) => ({ seat, ...evaluateSeat(seat, now) })),
    [seats, now]
  );

  const counts = useMemo(
    () => ({
      urgent: evaluated.filter((e) => e.status === 'urgent').length,
      upcoming: evaluated.filter((e) => e.status === 'upcoming').length,
      good: evaluated.filter((e) => e.status === 'good').length,
    }),
    [evaluated]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError('');
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'manufactureDate' && value && !prev.expiryDate) {
        next.expiryDate = addYearsIso(value, 7);
      }
      return next;
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.label.trim()) {
      setError('Enter a name or label for this car seat.');
      return;
    }
    if (!form.expiryDate) {
      setError('Enter the printed expiration date from the seat label.');
      return;
    }
    const todayIso = now.toISOString().slice(0, 10);
    const nextSeat = {
      id: `seat-${Date.now()}`,
      label: form.label.trim(),
      vehicle: form.vehicle.trim() || 'Family Car',
      stage: form.stage,
      manufactureDate: form.manufactureDate,
      expiryDate: form.expiryDate,
      maxWeightKg: form.maxWeightKg ? Number(form.maxWeightKg) : 0,
      maxHeightCm: form.maxHeightCm ? Number(form.maxHeightCm) : 0,
      childWeightKg: form.childWeightKg ? Number(form.childWeightKg) : 0,
      childHeightCm: form.childHeightCm ? Number(form.childHeightCm) : 0,
      lastChecked: todayIso,
    };
    setSeats((prev) => [nextSeat, ...prev]);
    setForm(emptyForm);
  };

  const markCheckedToday = (id) => {
    const todayIso = now.toISOString().slice(0, 10);
    setSeats((prev) => prev.map((s) => (s.id === id ? { ...s, lastChecked: todayIso } : s)));
  };

  const removeSeat = (id) => {
    setSeats((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <section className="section section--tint" id="reminders">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="bell" size={15} /> Expiry &amp; Upgrade Reminders
          </span>
          <h2 className="section-title">Track seat expiry &amp; growth limits</h2>
          <p className="section-subtitle">
            Log every seat across your family cars. SeatRight flags approaching weight/height
            upgrades, 6-month re-checks, and expiration dates — saved offline on this device.
          </p>
        </div>

        <div className="sr-status-strip">
          <div className="sr-stat-chip is-urgent">
            <strong>{counts.urgent}</strong> Urgent alert{counts.urgent === 1 ? '' : 's'}
          </div>
          <div className="sr-stat-chip is-upcoming">
            <strong>{counts.upcoming}</strong> Upcoming reminder{counts.upcoming === 1 ? '' : 's'}
          </div>
          <div className="sr-stat-chip is-good">
            <strong>{counts.good}</strong> Good to go
          </div>
        </div>

        <div className="interactive-grid">
          <div className="panel">
            <h3>Add a car seat</h3>
            <p className="panel-sub">
              Most seats expire 6–10 years after manufacture. Always confirm the exact date printed
              on the shell label.
            </p>

            <form className="form-grid" onSubmit={handleAdd}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="seat-label">Seat name / model</label>
                  <input
                    id="seat-label"
                    name="label"
                    type="text"
                    placeholder="e.g. Convertible Seat"
                    value={form.label}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="seat-vehicle">Vehicle</label>
                  <input
                    id="seat-vehicle"
                    name="vehicle"
                    type="text"
                    placeholder="e.g. Mom's SUV"
                    value={form.vehicle}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="seat-stage">Current stage</label>
                <select id="seat-stage" name="stage" value={form.stage} onChange={handleChange}>
                  {Object.entries(STAGE_LABELS).map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="seat-mfg">Manufacture date</label>
                  <input
                    id="seat-mfg"
                    name="manufactureDate"
                    type="date"
                    value={form.manufactureDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="seat-exp">Expiry date <span>auto +7 yr hint</span></label>
                  <input
                    id="seat-exp"
                    name="expiryDate"
                    type="date"
                    value={form.expiryDate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="seat-max-w">Seat max weight <span>kg</span></label>
                  <input id="seat-max-w" name="maxWeightKg" type="number" min="4" max="60" step="0.5" value={form.maxWeightKg} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="seat-cur-w">Child weight <span>kg · optional</span></label>
                  <input id="seat-cur-w" name="childWeightKg" type="number" min="2" max="60" step="0.5" value={form.childWeightKg} onChange={handleChange} />
                </div>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="seat-max-h">Seat max height <span>cm</span></label>
                  <input id="seat-max-h" name="maxHeightCm" type="number" min="50" max="175" step="1" value={form.maxHeightCm} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="seat-cur-h">Child height <span>cm · optional</span></label>
                  <input id="seat-cur-h" name="childHeightCm" type="number" min="40" max="175" step="1" value={form.childHeightCm} onChange={handleChange} />
                </div>
              </div>

              {error && <div className="form-error" role="alert">{error}</div>}

              <button className="btn btn--primary" type="submit">
                <Icon name="bell" size={16} /> Track seat &amp; reminders
              </button>
            </form>
          </div>

          <div className="sr-seat-list">
            {evaluated.length === 0 ? (
              <div className="result-placeholder">
                <Icon name="bell" size={48} />
                <h4>No seats tracked yet</h4>
                <p>Add your child’s car seat to get expiry, upgrade, and 6-month safety re-check alerts.</p>
              </div>
            ) : (
              evaluated.map(({ seat, status, alerts }) => (
                <article className={`sr-seat-card is-${status}`} key={seat.id}>
                  <div className="sr-seat-head">
                    <div>
                      <span className={`sr-pill is-${status}`}>
                        {status === 'urgent' ? 'Action Needed' : status === 'upcoming' ? 'Upcoming' : 'Good'}
                      </span>
                      <h4>{seat.label}</h4>
                      <small>
                        {STAGE_LABELS[seat.stage] || seat.stage} · {seat.vehicle}
                      </small>
                    </div>
                    <button
                      type="button"
                      className="profile-delete"
                      onClick={() => removeSeat(seat.id)}
                      aria-label={`Remove ${seat.label}`}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>

                  <div className="sr-seat-meta">
                    <span><strong>Expires:</strong> {seat.expiryDate}</span>
                    <span><strong>Last checked:</strong> {seat.lastChecked || 'Not recorded'}</span>
                    {seat.maxWeightKg > 0 && (
                      <span><strong>Weight:</strong> {seat.childWeightKg || '—'} / {seat.maxWeightKg} kg</span>
                    )}
                    {seat.maxHeightCm > 0 && (
                      <span><strong>Height:</strong> {seat.childHeightCm || '—'} / {seat.maxHeightCm} cm</span>
                    )}
                  </div>

                  {alerts.length > 0 ? (
                    <ul className="sr-alerts">
                      {alerts.map((a) => (
                        <li key={a.text} className={`is-${a.level}`}>
                          <Icon name={a.level === 'urgent' ? 'alert' : 'info'} size={15} />
                          <span>{a.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="sr-all-good">
                      <Icon name="check" size={15} /> No expiry or upgrade alerts right now.
                    </p>
                  )}

                  <div className="sr-seat-actions">
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => markCheckedToday(seat.id)}
                    >
                      <Icon name="check" size={15} /> Mark install checked today
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

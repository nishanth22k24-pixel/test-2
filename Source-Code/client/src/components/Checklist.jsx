import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';

const STORAGE_KEY = 'seatright-checklist-v1';

export default function Checklist({ checklist, beltFitSteps }) {
  const [done, setDone] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Ignore storage restrictions.
    }
  }, [done]);

  const groups = [...new Set(checklist.map((item) => item.group))];
  const toggle = (id) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const percent = checklist.length ? Math.round((done.length / checklist.length) * 100) : 0;

  return (
    <section className="section section--mint" id="checklist">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="checklist" size={15} /> Installation Made Easy
          </span>
          <h2 className="section-title">Your ride-along safety checklist</h2>
          <p className="section-subtitle">
            Tap each step as you verify it. Your progress is saved right on this device so you
            can pick up where you left off.
          </p>
        </div>

        <div className="panel">
          <div className="checklist-progress">
            <span>{done.length} of {checklist.length} complete</span>
            <div className="progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
              <div className="progress-fill" style={{ width: `${percent}%` }} />
            </div>
            <span>{percent}%</span>
          </div>

          <div className="checklist-groups">
            {groups.map((group) => (
              <div className="checklist-group" key={group}>
                <h4>{group}</h4>
                <div className="checklist-items">
                  {checklist
                    .filter((item) => item.group === group)
                    .map((item) => {
                      const isDone = done.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`check-item ${isDone ? 'is-done' : ''}`}
                          aria-pressed={isDone}
                          onClick={() => toggle(item.id)}
                        >
                          <span className="check-box">{isDone && <Icon name="check" size={15} />}</span>
                          <span>
                            <strong>{item.title}</strong>
                            <small>{item.detail}</small>
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          <div className="belt-fit">
            <h4>Bonus: 5-Step Vehicle Belt Fit Test</h4>
            <p>Your child can graduate to a seat belt alone only when all five are true on every ride:</p>
            <ol>
              {beltFitSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { getProfiles, getRecommendation, saveProfile, deleteProfile } from '../api';
import { recommendSeatLocal } from '../data/recommendLocal';
import { Icon } from './Icons';

const defaultForm = { name: '', ageMonths: '18', weightKg: '11', heightCm: '82' };
const LOCAL_PROFILES_KEY = 'seatright-profiles-v1';

function readLocalProfiles() {
  try {
    const saved = localStorage.getItem(LOCAL_PROFILES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function writeLocalProfiles(profiles) {
  try {
    localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage restrictions.
  }
}

function formatAge(months) {
  if (months < 12) return `${months} mo`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem ? `${years} yr ${rem} mo` : `${years} yr`;
}

export default function FitFinder() {
  const [form, setForm] = useState(defaultForm);
  const [result, setResult] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getProfiles()
      .then((data) => setProfiles(data.profiles || []))
      .catch(() => setProfiles(readLocalProfiles()));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const payload = {
      ageMonths: Number(form.ageMonths),
      weightKg: Number(form.weightKg),
      heightCm: Number(form.heightCm),
    };
    try {
      const data = await getRecommendation(payload);
      setResult(data);
    } catch {
      try {
        setResult(recommendSeatLocal(payload));
      } catch (localErr) {
        setError(localErr.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      setError('Add your child’s name first to save a profile.');
      return;
    }
    setSaving(true);
    setError('');
    const payload = {
      name: form.name.trim(),
      ageMonths: Number(form.ageMonths),
      weightKg: Number(form.weightKg),
      heightCm: Number(form.heightCm),
    };
    try {
      const { profile } = await saveProfile(payload);
      setProfiles((prev) => [...prev, profile]);
    } catch {
      // Fall back to local storage when the API does not support profiles.
      const local = {
        ...payload,
        id: `local-${Date.now()}`,
        stage: result?.stage || { name: 'See recommendation', direction: '' },
        createdAt: new Date().toISOString(),
      };
      const next = [...readLocalProfiles(), local];
      writeLocalProfiles(next);
      setProfiles(next);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProfile(id);
    } catch {
      // Remove locally if the API does not support profiles.
    }
    setProfiles((prev) => {
      const next = prev.filter((p) => p.id !== id);
      writeLocalProfiles(next.filter((p) => String(p.id).startsWith('local-')));
      return next;
    });
  };

  const loadProfile = (profile) => {
    setForm({
      name: profile.name,
      ageMonths: String(profile.ageMonths),
      weightKg: String(profile.weightKg),
      heightCm: String(profile.heightCm),
    });
    setResult({
      stage: profile.stage,
      tips: [
        'The seat’s printed height and weight limits always override age ranges.',
        'Check the 1-inch wiggle test at the belt path after every install.',
        'Register your car seat so you receive recall notices.',
      ],
      warnings: [],
    });
    document.getElementById('fit-finder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section" id="fit-finder">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="compass" size={15} /> Interactive Seat Fit Finder
          </span>
          <h2 className="section-title">Find the right seat in 30 seconds</h2>
          <p className="section-subtitle">
            Tell us your child’s measurements and get a personalized stage, direction, and
            next-step guidance — powered by limit-based safety rules.
          </p>
        </div>

        <div className="interactive-grid">
          <div className="panel">
            <h3>Your child’s details</h3>
            <p className="panel-sub">Measurements matter more than age. Check your seat label for exact limits.</p>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="child-name">
                  Child’s name <span>optional · for saving a profile</span>
                </label>
                <input
                  id="child-name"
                  name="name"
                  type="text"
                  maxLength="60"
                  placeholder="e.g. Ava"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="age-months">
                  Age <span>in months</span>
                </label>
                <input
                  id="age-months"
                  name="ageMonths"
                  type="number"
                  min="0"
                  max="216"
                  required
                  value={form.ageMonths}
                  onChange={handleChange}
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="weight-kg">
                    Weight <span>kg</span>
                  </label>
                  <input
                    id="weight-kg"
                    name="weightKg"
                    type="number"
                    min="2"
                    max="80"
                    step="0.1"
                    required
                    value={form.weightKg}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="height-cm">
                    Height <span>cm</span>
                  </label>
                  <input
                    id="height-cm"
                    name="heightCm"
                    type="number"
                    min="40"
                    max="200"
                    step="0.1"
                    required
                    value={form.heightCm}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {error && <div className="form-error" role="alert">{error}</div>}

              <div className="form-footer">
                <button className="btn btn--primary" type="submit" disabled={loading}>
                  {loading ? 'Finding your seat…' : 'Find my seat'} <Icon name="arrowRight" size={17} />
                </button>
                {result && (
                  <button className="btn btn--outline btn--sm" type="button" onClick={handleSave} disabled={saving}>
                    <Icon name="bell" size={16} /> {saving ? 'Saving…' : 'Save profile'}
                  </button>
                )}
              </div>
            </form>

            {profiles.length > 0 && (
              <div className="saved-profiles">
                <h4>Saved children</h4>
                <div className="profile-list">
                  {profiles.map((p) => (
                    <div className="profile-row" key={p.id}>
                      <button
                        type="button"
                        onClick={() => loadProfile(p)}
                        style={{ border: 'none', background: 'none', textAlign: 'left', padding: 0, flex: 1 }}
                      >
                        <strong>{p.name}</strong>
                        <small>
                          {formatAge(p.ageMonths)} · {p.weightKg} kg · {p.heightCm} cm
                        </small>
                      </button>
                      <button
                        type="button"
                        className="profile-delete"
                        onClick={() => handleDelete(p.id)}
                        aria-label={`Remove ${p.name}`}
                      >
                        <Icon name="trash" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div aria-live="polite">
            {result ? (
              <div className="result-card">
                <span className="result-badge">
                  <Icon name="sparkle" size={14} /> Recommended Stage
                </span>
                <h4>{result.stage.name}</h4>
                <p>{result.stage.summary}</p>

                <div className="result-spec">
                  <div>
                    <strong>Direction</strong> {result.stage.direction}
                  </div>
                  <div>
                    <strong>Seat type</strong> {result.stage.seatType}
                  </div>
                  <div>
                    <strong>Next step</strong> {result.stage.nextStep}
                  </div>
                </div>

                <ul className="result-tips">
                  {result.tips.map((tip) => (
                    <li key={tip}>
                      <Icon name="check" size={16} /> {tip}
                    </li>
                  ))}
                </ul>

                {result.warnings?.length > 0 && (
                  <div className="result-warning">
                    {result.warnings.map((w) => (
                      <div key={w}>{w}</div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="result-placeholder">
                <Icon name="seat" size={54} />
                <h4>Your recommendation will appear here</h4>
                <p>
                  Based on your child’s size, we’ll suggest the safest stage and share practical
                  installation reminders.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

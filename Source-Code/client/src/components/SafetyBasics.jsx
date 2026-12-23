import React from 'react';
import { Icon, SafetyIllustration } from './Icons';

export default function SafetyBasics({ stats, safetyTips }) {
  return (
    <>
      <section className="trust-strip" aria-label="Key child passenger safety facts">
        <div className="container trust-grid">
          {stats.map((stat) => (
            <div className="trust-item" key={stat.label}>
              <span className="trust-icon">
                <Icon name={stat.icon} size={22} />
              </span>
              <div>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="safety">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">
              <Icon name="shield" size={15} /> Child Safety Essentials
            </span>
            <h2 className="section-title">Small habits. Life-saving protection.</h2>
            <p className="section-subtitle">
              The right seat only protects when it fits your child and is installed correctly.
              Here are the four rules every caregiver should know.
            </p>
          </div>

          <div className="safety-layout">
            <div className="safety-visual">
              <SafetyIllustration />
              <div className="safety-visual-caption">
                <Icon name="info" size={20} />
                A correct install moves less than 1 inch side-to-side at the belt path.
              </div>
            </div>

            <div className="safety-cards">
              {safetyTips.map((tip) => (
                <article className="safety-card" key={tip.id}>
                  <span className="safety-card-icon">
                    <Icon name={tip.icon} size={24} />
                  </span>
                  <div>
                    <h3>{tip.title}</h3>
                    <p>{tip.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

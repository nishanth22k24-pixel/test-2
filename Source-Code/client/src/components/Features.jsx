import React from 'react';
import { Icon } from './Icons';

export default function Features({ features }) {
  return (
    <section className="section section--mint" id="features">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="sparkle" size={15} /> Built for Real Life
          </span>
          <h2 className="section-title">Everything you need to buckle up with confidence</h2>
          <p className="section-subtitle">
            From your first infant seat to the day your child graduates to a seat belt, SeatRight
            keeps the right answer within reach.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.id}>
              <span className="feature-icon">
                <Icon name={feature.icon} size={26} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-tag">{feature.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

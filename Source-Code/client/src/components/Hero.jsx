import React from 'react';
import { HeroIllustration, Icon } from './Icons';

export default function Hero({ hero }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <Icon name="shield" size={15} /> {hero.badge}
          </span>
          <h1 className="hero-title">
            Every ride, <span className="accent">the right seat.</span>
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#fit-finder">
              {hero.primaryCta} <Icon name="arrowRight" size={18} />
            </a>
            <a className="btn btn--outline" href="#safety">
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="hero-points">
            {hero.highlights.map((point) => (
              <li key={point}>
                <Icon name="check" size={17} /> {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-art">
          <div className="hero-art-frame">
            <HeroIllustration />

            <div className="float-card float-card--top">
              <span className="float-icon float-icon--mint">
                <Icon name="rear" size={21} />
              </span>
              <div>
                <strong>Rear-facing = safest</strong>
                <span>For as long as they fit</span>
              </div>
            </div>

            <div className="float-card float-card--bottom">
              <span className="float-icon float-icon--amber">
                <Icon name="checklist" size={21} />
              </span>
              <div>
                <strong>10-point install check</strong>
                <span>Confidence in every ride</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

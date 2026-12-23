import React, { useState } from 'react';
import { Icon, StageIllustration } from './Icons';

export default function Stages({ stages }) {
  const [activeId, setActiveId] = useState(stages[0]?.id);
  const stage = stages.find((s) => s.id === activeId) || stages[0];

  if (!stage) return null;

  return (
    <section className="section section--tint" id="stages">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="stages" size={15} /> Four Stages, One Clear Path
          </span>
          <h2 className="section-title">Which stage is right for your child?</h2>
          <p className="section-subtitle">
            Every child grows differently. Move to the next stage only when your child reaches
            the height or weight limit of their current seat.
          </p>
        </div>

        <div className="stage-tabs" role="tablist" aria-label="Car seat stages">
          {stages.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={item.id === stage.id}
              aria-controls="stage-panel"
              className={`stage-tab ${item.id === stage.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              <span className="stage-tab-step">Stage {index + 1}</span>
              <span className="stage-tab-name">{item.shortName}</span>
            </button>
          ))}
        </div>

        <div className="stage-panel" id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`}>
          <div className="stage-art">
            <StageIllustration type={stage.icon} />
          </div>

          <div>
            <span className="eyebrow">{stage.direction}</span>
            <h3>{stage.name}</h3>
            <p>{stage.summary}</p>

            <div className="stage-meta">
              <div>
                <span>Age guide</span>
                <strong>{stage.ageRange}</strong>
              </div>
              <div>
                <span>Weight</span>
                <strong>{stage.weightRange}</strong>
              </div>
              <div>
                <span>Height / Fit</span>
                <strong>{stage.heightRange}</strong>
              </div>
            </div>

            <ul className="stage-rules">
              {stage.keyRules.map((rule) => (
                <li key={rule}>
                  <Icon name="check" size={18} /> {rule}
                </li>
              ))}
            </ul>

            <div className="stage-next">
              <Icon name="info" size={18} />
              <div>
                <strong>When to move on: </strong>
                {stage.transitionWhen}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

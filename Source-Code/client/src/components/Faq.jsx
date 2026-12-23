import React, { useState } from 'react';
import { Icon } from './Icons';

export default function Faq({ faqs }) {
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  return (
    <section className="section section--tint" id="faq">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">
            <Icon name="info" size={15} /> Common Questions
          </span>
          <h2 className="section-title">Answers for the road ahead</h2>
          <p className="section-subtitle">
            Straightforward guidance to the questions parents ask most.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.id}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                >
                  {faq.question}
                  <Icon name="chevronDown" size={20} className="faq-chevron" />
                </button>
                {isOpen && <div className="faq-answer">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { BrandMark, Icon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function CtaFooter({ disclaimer }) {
  return (
    <>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready for a safer ride?</h2>
            <p>
              Start with a 30-second fit check, follow the installation checklist, and drive with
              the confidence that comes from knowing your child is protected.
            </p>
          </div>
          <a className="btn btn--light" href="#fit-finder">
            Get Started <Icon name="arrowRight" size={18} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#home">
                <span className="brand-mark">
                  <BrandMark />
                </span>
                SeatRight
              </a>
              <p>
                Clear, practical child car-seat guidance for every stage — from the very first
                ride home to the day the booster comes out.
              </p>
            </div>
            <div>
              <h5>Explore</h5>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#safety">Safety Guide</a></li>
                <li><a href="#stages">Seat Stages</a></li>
                <li><a href="#features">Features</a></li>
              </ul>
            </div>
            <div>
              <h5>Tools</h5>
              <ul>
                <li><a href="#fit-finder">Seat Fit Finder</a></li>
                <li><a href="#install-guide">Illustrated Install Guide</a></li>
                <li><a href="#rules">Local Safety Rules</a></li>
                <li><a href="#reminders">Expiry &amp; Upgrade Reminders</a></li>
                <li><a href="#checklist">Installation Checklist</a></li>
                <li><a href="#faq">Frequently Asked Questions</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-disclaimer">{disclaimer}</div>

          <div className="footer-bottom">
            <span>© {CURRENT_YEAR} SeatRight. Made with care for every little passenger.</span>
            <span>Educational resource · Not a substitute for certified CPST inspection</span>
          </div>
        </div>
      </footer>
    </>
  );
}

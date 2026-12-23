import React, { useEffect, useState } from 'react';
import { BrandMark, Icon } from './Icons';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#stages', label: 'Stages' },
  { href: '#fit-finder', label: 'Fit Finder' },
  { href: '#install-guide', label: 'Install Guide' },
  { href: '#rules', label: 'Local Rules' },
  { href: '#reminders', label: 'Reminders' },
  { href: '#checklist', label: 'Checklist' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="SeatRight home">
          <span className="brand-mark">
            <BrandMark />
          </span>
          SeatRight
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeSection === link.href.slice(1) ? 'active' : ''}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a className="btn btn--primary btn--sm" href="#fit-finder">
            Get Started <Icon name="arrowRight" size={16} />
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={activeSection === link.href.slice(1) ? 'active' : ''}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn--primary" href="#fit-finder" onClick={closeMenu}>
              Get Started <Icon name="arrowRight" size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

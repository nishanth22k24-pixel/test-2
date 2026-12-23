import React, { useEffect, useState } from 'react';
import { getContent } from './api';
import { fallbackContent } from './data/fallbackContent';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SafetyBasics from './components/SafetyBasics';
import Stages from './components/Stages';
import Features from './components/Features';
import FitFinder from './components/FitFinder';
import InstallGuide from './components/InstallGuide';
import LocalRules from './components/LocalRules';
import SeatReminders from './components/SeatReminders';
import Checklist from './components/Checklist';
import Faq from './components/Faq';
import CtaFooter from './components/CtaFooter';
import './seatright.css';

const sectionIds = [
  'home',
  'safety',
  'stages',
  'features',
  'fit-finder',
  'install-guide',
  'rules',
  'reminders',
  'checklist',
  'faq',
];

export default function App() {
  const [content, setContent] = useState(fallbackContent);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let mounted = true;
    getContent()
      .then((data) => {
        if (mounted) setContent({ ...fallbackContent, ...data });
      })
      .catch(() => {
        // Fallback content keeps the guide usable if the API is offline.
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sr-app">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero hero={content.hero} />
        <SafetyBasics stats={content.stats} safetyTips={content.safetyTips} />
        <Stages stages={content.stages} />
        <Features features={content.features} />
        <FitFinder />
        <InstallGuide />
        <LocalRules />
        <SeatReminders />
        <Checklist checklist={content.checklist} beltFitSteps={content.beltFitSteps} />
        <Faq faqs={content.faqs} />
      </main>
      <CtaFooter disclaimer={content.disclaimer} />
    </div>
  );
}


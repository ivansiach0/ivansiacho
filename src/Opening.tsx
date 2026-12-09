import { useRef } from 'react';
import { useOpeningTransition } from './useOpeningTransition';
import { ProfessionalChapter } from './ProfessionalChapter';
import { SectionNavigation } from './SectionNavigation';
import { useSectionHistory } from './useSectionHistory';
import * as styles from './Opening.css';

export function Opening() {
  const page = useRef<HTMLDivElement>(null);
  const { skipAnimation, revealDestination } = useOpeningTransition(page);
  const navigate = useSectionHistory(revealDestination);

  return (
    <div ref={page} className={styles.page} data-motion="static">
      <header className={styles.header} data-opening-header>
        <span className={styles.wordmark} aria-label="Ivan Siachoque">
          <svg className={styles.monogram} viewBox="0 0 40 40" aria-hidden="true">
            <path d="M5 5h5v30H5zm15 0h15v5H21v7h14v18H16v-5h14v-8H16V5z" fill="currentColor" />
          </svg>
          <span>IVAN<br />SIACHOQUE</span>
        </span>
        <nav className={styles.actions} aria-label="Contact and experience">
          <SectionNavigation navigate={navigate} page={page} />
          <a className={styles.skipLink} href="#selected-experience" onClick={skipAnimation}>Skip animation</a>
          <a className={styles.primaryLink} href="mailto:ivanfernandosia@gmail.com">Get in touch</a>
          <a className={styles.secondaryLink} href="https://www.linkedin.com/in/ivan-siachoque-17491247/">LinkedIn</a>
        </nav>
      </header>
      <main>
        <div className={styles.stage} data-opening-stage>
          <section id="home" className={styles.intro} aria-labelledby="opening-title" data-opening-intro>
            <div className={styles.artwork} aria-hidden="true">
              <div className={styles.city} data-opening-city />
              <div className={styles.rooftop} data-opening-rooftop />
              <div className={styles.figure} data-opening-figure />
              <div className={styles.shade} />
              <div className={styles.veil} data-opening-veil />
            </div>
            <div className={styles.copy} data-opening-content>
              <p className={styles.eyebrow} data-opening-copy>Senior Frontend Engineer <span aria-hidden="true">·</span> UI &amp; Motion</p>
              <h1 id="opening-title" tabIndex={-1} className={styles.name} data-opening-name>Ivan<br />{' '}<span className={styles.surname}>Siachoque</span></h1>
              <p className={styles.introduction} data-opening-copy>I build thoughtful interfaces<br className={styles.desktopBreak} /> and the systems behind them.</p>
              <p className={styles.experience} data-opening-copy>15+ years turning complex challenges into clear, usable web experiences.</p>
            </div>
          </section>
          <section className={styles.bridge} aria-labelledby="selected-experience" data-experience-bridge>
            <div className={styles.bridgeCopy} data-bridge-content>
              <h2 id="selected-experience" className={styles.bridgeHeading} tabIndex={-1}>Selected <span className={styles.bridgeEmphasis}>experience</span></h2>
              <p className={styles.bridgeDescription}>Building products at CrowdComfort. Crafting global experiences at Huge.</p>
              <div className={styles.bridgeRule} aria-hidden="true" />
            </div>
          </section>
        </div>
        <ProfessionalChapter
          id="crowdcomfort-via-vanhack"
          company="CrowdComfort via VanHack"
          role="Software Developer"
          period="Jan 2024 – Sep 2026"
          introduction="Building tools that help people navigate building information and operational data, as part of a full-time CrowdComfort assignment through VanHack."
          contributions={[
            'Built an interactive tool to render and navigate building floor plans.',
            'Developed custom AG Grid components and configurations for route data and reporting.',
            'Led the migration from React 16 to React 18 and from class components to functions and hooks.',
          ]}
          technologies={['React', 'Hooks', 'AG Grid']}
          artwork={`${import.meta.env.BASE_URL}images/building-plans.webp`}
          layers={{
            distant: `${import.meta.env.BASE_URL}images/building-plans-distant.webp`,
            architecture: `${import.meta.env.BASE_URL}images/building-plans-architecture.webp`,
            foreground: `${import.meta.env.BASE_URL}images/building-plans-foreground.webp`,
          }}
        />
        <ProfessionalChapter
          id="crowdcomfort"
          company="CrowdComfort"
          role="Software Engineer"
          period="Jan 2020 – Dec 2023"
          introduction="Frontend engineering for a SaaS platform supporting building comfort, maintenance, and safety reporting."
          contributions={[
            'Developed and maintained a React and TypeScript frontend integrated with a Python/Flask backend.',
            'Led the migration of the Material UI styling layer across the codebase.',
            'Used MobX to manage state across a component-based application architecture.',
          ]}
          technologies={['React', 'TypeScript', 'MUI', 'MobX', 'Python / Flask']}
          artwork={`${import.meta.env.BASE_URL}images/building-operations.webp`}
          layers={{
            distant: `${import.meta.env.BASE_URL}images/building-operations-distant.webp`,
            architecture: `${import.meta.env.BASE_URL}images/building-operations-architecture.webp`,
            foreground: `${import.meta.env.BASE_URL}images/building-operations-foreground.webp`,
          }}
        />
        <ProfessionalChapter
          id="huge-google-pay"
          company="Huge / Google Pay"
          role="Web Engineer"
          period="Jan 2018 – Dec 2019"
          introduction="Building the multi-country Google Pay marketing website as a Web Engineer at Huge."
          contributions={[
            'Built the website with Python, Flask, ES6, and Jinja templating on a static site generator.',
            'Developed reusable UI components configurable for country-specific content and branding.',
            'Implemented styling with Sass and BEM methodology.',
          ]}
          technologies={['JavaScript ES6', 'Python / Flask', 'Jinja', 'Sass / BEM']}
          artwork={`${import.meta.env.BASE_URL}images/international-city.webp`}
          layers={{
            distant: `${import.meta.env.BASE_URL}images/international-city-distant.webp`,
            architecture: `${import.meta.env.BASE_URL}images/international-city-architecture.webp`,
            foreground: `${import.meta.env.BASE_URL}images/international-city-foreground.webp`,
          }}
        />
      </main>
      <footer className={styles.footer}>
        <span className={styles.footerLabel}>FRONTEND ENGINEERING. INTERFACE CRAFT.</span>
        <span className={styles.artworkNote}>Original city illustration · Conceptual portrait, not a likeness.</span>
      </footer>
    </div>
  );
}

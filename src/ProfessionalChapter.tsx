import { useRef } from 'react';
import { useChapterBackground } from './useChapterBackground';
import * as styles from './ProfessionalChapter.css';

type ProfessionalChapterProps = {
  id: string;
  company: string;
  role: string;
  period: string;
  introduction: string;
  contributions: readonly [string, string, string];
  technologies: readonly string[];
  artwork: string;
};

export function ProfessionalChapter({ id, company, role, period, introduction, contributions, technologies, artwork }: ProfessionalChapterProps) {
  const chapter = useRef<HTMLElement>(null);
  useChapterBackground(chapter);

  return (
    <section ref={chapter} className={styles.chapter} aria-labelledby={`${id}-title`}>
      <div className={styles.artwork} aria-hidden="true">
        <div className={styles.image} data-chapter-background style={{ backgroundImage: `url("${artwork}")` }} />
        <div className={styles.shade} />
      </div>
      <div className={styles.content}>
        <p className={styles.period}>{period}</p>
        <h2 id={`${id}-title`} tabIndex={-1} className={styles.heading}>{company}</h2>
        <p className={styles.role}>{role}</p>
        <p className={styles.introduction}>{introduction}</p>
        <ul className={styles.contributions}>
          {contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
        </ul>
        <ul className={styles.technologies} aria-label="Technologies">
          {technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <p className={styles.disclosure}>Conceptual artwork · Not a product screenshot.</p>
    </section>
  );
}

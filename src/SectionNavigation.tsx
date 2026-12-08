import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import { sectionDestinations } from './sectionDestinations';
import type { SectionDestination } from './sectionDestinations';
import { useMenuDialog } from './useMenuDialog';
import { useCurrentSection } from './useCurrentSection';
import * as styles from './SectionNavigation.css';

export function SectionNavigation({ navigate, page }: { navigate: (id: SectionDestination) => void; page: RefObject<HTMLDivElement | null> }) {
  const { open, button, dialog, content, show, close } = useMenuDialog();
  const current = useCurrentSection(page, open);

  return <>
    <button ref={button} className={styles.menuButton} type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="section-menu" onClick={show}>Menu</button>
    {createPortal(
      <dialog ref={dialog} id="section-menu" className={styles.panel} aria-labelledby="section-menu-title" onCancel={event => { event.preventDefault(); close(); }} onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}>
        <div className={styles.top}>
          <h2 id="section-menu-title" className={styles.title}>Explore</h2>
          <button className={styles.closeButton} type="button" autoFocus onClick={() => close()}>Close</button>
        </div>
        <div ref={content}>
          <nav aria-label="Section navigation">
            <ul className={styles.destinations}>
              {sectionDestinations.map(destination => <li key={destination.id}>
                <a className={styles.destination} href={`#${destination.id}`} aria-current={current === destination.id ? 'location' : undefined} onClick={event => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  close(false, () => navigate(destination.id));
                }}>{destination.label}</a>
              </li>)}
            </ul>
          </nav>
          <div className={styles.contacts}>
            <a href="mailto:ivanfernandosia@gmail.com">Get in touch</a>
            <a href="https://www.linkedin.com/in/ivan-siachoque-17491247/">LinkedIn</a>
          </div>
        </div>
      </dialog>, document.body,
    )}
  </>;
}

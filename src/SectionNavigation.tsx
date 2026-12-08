import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { sectionDestinations } from './sectionDestinations';
import type { SectionDestination } from './sectionDestinations';
import * as styles from './SectionNavigation.css';

export function SectionNavigation({ navigate }: { navigate: (id: SectionDestination) => void }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const release = useRef<((restorePosition: boolean) => void) | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const panel = dialog.current!;
    const position = window.scrollY;
    const htmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    panel.showModal();
    release.current = restorePosition => {
      document.documentElement.style.overflow = htmlOverflow;
      release.current = null;
      panel.close();
      if (restorePosition) window.scrollTo({ top: position, behavior: 'instant' });
    };
    const onHistory = () => {
      release.current?.(false);
      setOpen(false);
    };
    window.addEventListener('popstate', onHistory);
    window.addEventListener('hashchange', onHistory);
    return () => {
      window.removeEventListener('popstate', onHistory);
      window.removeEventListener('hashchange', onHistory);
      release.current?.(true);
    };
  }, [open]);

  const close = (restorePosition = true) => {
    release.current?.(restorePosition);
    setOpen(false);
    if (restorePosition) button.current?.focus({ preventScroll: true });
  };

  return <>
    <button ref={button} className={styles.menuButton} type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls="section-menu" onClick={() => setOpen(true)}>Menu</button>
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
        <nav aria-label="Section navigation">
          <ul className={styles.destinations}>
            {sectionDestinations.map(destination => <li key={destination.id}>
              <a className={styles.destination} href={`#${destination.id}`} onClick={event => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                close(false);
                navigate(destination.id);
              }}>{destination.label}</a>
            </li>)}
          </ul>
        </nav>
        <div className={styles.contacts}>
          <a href="mailto:ivanfernandosia@gmail.com">Get in touch</a>
          <a href="https://www.linkedin.com/in/ivan-siachoque-17491247/">LinkedIn</a>
        </div>
      </dialog>, document.body,
    )}
  </>;
}

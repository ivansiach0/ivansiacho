import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sectionDestinations } from './sectionDestinations';
import type { SectionDestination } from './sectionDestinations';

export function useCurrentSection(page: RefObject<HTMLDivElement | null>, menuOpen: boolean) {
  const [current, setCurrent] = useState<SectionDestination>('home');

  useEffect(() => {
    const root = page.current!;
    const header = root.querySelector<HTMLElement>('[data-opening-header]')!;
    const bridge = root.querySelector<HTMLElement>('[data-experience-bridge]')!;
    let frame = 0;
    const update = () => {
      const headerBottom = root.dataset.contact === 'sticky' ? header.getBoundingClientRect().bottom : 0;
      const readingLine = headerBottom + Math.min(160, (window.innerHeight - headerBottom) * 0.25);
      let destination: SectionDestination = 'home';
      if (root.dataset.motion === 'enhanced') {
        if (Number(getComputedStyle(bridge).opacity) >= 0.5) destination = 'selected-experience';
      } else if (bridge.getBoundingClientRect().top <= readingLine) {
        destination = 'selected-experience';
      }
      for (const chapter of sectionDestinations.slice(2)) {
        const section = document.getElementById(chapter.id)?.closest('section');
        if (section && section.getBoundingClientRect().top <= readingLine) destination = chapter.id;
      }
      setCurrent(destination);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    ScrollTrigger.addEventListener('refresh', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ScrollTrigger.removeEventListener('refresh', schedule);
    };
  }, [page, menuOpen]);
  return current;
}

import { useCallback, useLayoutEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { destinationFromHash } from './sectionDestinations';
import type { SectionDestination } from './sectionDestinations';

export function useSectionHistory(reveal: (id: string, focus?: boolean) => void) {
  useLayoutEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    let frame = 0;
    let settleFrame = 0;
    const restore = (focus: boolean) => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settleFrame);
      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        settleFrame = requestAnimationFrame(() => reveal(destinationFromHash(location.hash), focus));
      });
    };
    const onHistory = () => restore(true);
    const onLoad = () => restore(false);
    window.addEventListener('popstate', onHistory);
    window.addEventListener('hashchange', onHistory);
    window.addEventListener('load', onLoad);
    restore(false);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(settleFrame);
      window.removeEventListener('popstate', onHistory);
      window.removeEventListener('hashchange', onHistory);
      window.removeEventListener('load', onLoad);
      history.scrollRestoration = previousRestoration;
    };
  }, [reveal]);

  return useCallback((id: SectionDestination) => {
    if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    reveal(id);
  }, [reveal]);
}

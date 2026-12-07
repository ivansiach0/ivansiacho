import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useChapterBackground(chapter: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = chapter.current!;
    const background = root.querySelector<HTMLElement>('[data-chapter-background]')!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let context: gsap.Context | undefined;
    let frame = 0;
    let signature = '';

    const rebuild = () => {
      const fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const nextSignature = [window.innerWidth, window.innerHeight, root.offsetHeight, fontSize, preference.matches].join(':');
      if (signature === nextSignature) return;
      signature = nextSignature;
      context?.revert();
      context = undefined;
      // Enlarged text and short viewports retain a complete static scene.
      if (preference.matches || window.innerHeight < 500 || fontSize >= 24) return;
      const mobile = window.innerWidth <= 700;
      context = gsap.context(() => {
        gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true, refreshPriority: -1 },
        })
          .fromTo(background, { scale: mobile ? 1.025 : 1.06, opacity: 0.65 }, { scale: 1.015, opacity: 1, duration: 0.5 })
          .to(background, { scale: 1, opacity: 0.65, duration: 0.5 });
      }, root);
    };
    const scheduleRebuild = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        rebuild();
        // Measure after the Opening has established its independent pin spacing.
        ScrollTrigger.refresh();
      });
    };
    const observer = new ResizeObserver(scheduleRebuild);
    observer.observe(root);
    window.addEventListener('resize', scheduleRebuild);
    preference.addEventListener('change', scheduleRebuild);
    rebuild();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', scheduleRebuild);
      preference.removeEventListener('change', scheduleRebuild);
      context?.revert();
    };
  }, [chapter]);
}

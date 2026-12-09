import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useChapterBackground(chapter: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = chapter.current!;
    const background = root.querySelector<HTMLElement>('[data-chapter-background]')!;
    const scene = root.querySelector<HTMLElement>('[data-layered-scene]');
    const header = root.closest('[data-motion]')!.querySelector<HTMLElement>('[data-opening-header]')!;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let context: gsap.Context | undefined;
    let frame = 0;
    let signature = '';

    const rebuild = () => {
      const fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const headerHeight = header.getBoundingClientRect().height;
      const nextSignature = [window.innerWidth, window.innerHeight, root.offsetHeight, headerHeight, fontSize, preference.matches].join(':');
      if (signature === nextSignature) return;
      signature = nextSignature;
      context?.revert();
      context = undefined;
      delete root.dataset.chapterMotion;
      root.style.removeProperty('--chapter-scene-top');
      // Enlarged text and short viewports retain a complete static scene.
      if (preference.matches || window.innerHeight < 500 || fontSize >= 24) return;
      const mobile = window.innerWidth <= 700;
      if (scene) {
        root.dataset.chapterMotion = 'layered';
        root.style.setProperty('--chapter-scene-top', `${headerHeight < window.innerHeight * 0.4 ? headerHeight : 0}px`);
        context = gsap.context(() => {
          // Keep scrubbed planes in 2D to avoid Retina Chrome repaint cuts.
          gsap.set('[data-depth]', { force3D: false });
          // Only the decoration spans the viewport; chapter text stays in flow.
          gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true, refreshPriority: -1 },
          })
            .fromTo(scene, { opacity: 0 }, { opacity: 1, duration: 0.23 }, 0)
            .fromTo('[data-depth="distant"]', { scale: mobile ? 1.035 : 1.06, yPercent: mobile ? 0.4 : 1 }, { scale: mobile ? 1.02 : 1.025, yPercent: mobile ? -0.4 : -1, duration: 1 }, 0)
            .fromTo('[data-depth="architecture"]', { scale: mobile ? 1.05 : 1.09, xPercent: mobile ? 0.4 : 1.2, yPercent: mobile ? 0.7 : 2 }, { scale: mobile ? 1.03 : 1.04, xPercent: mobile ? -0.2 : -0.5, yPercent: mobile ? -0.5 : -1, duration: 0.84 }, 0.08)
            .fromTo('[data-depth="foreground"]', { scale: mobile ? 1.065 : 1.14, xPercent: mobile ? 0.4 : 1, yPercent: mobile ? 1 : 3 }, { scale: mobile ? 1.04 : 1.06, xPercent: mobile ? -0.4 : -1, yPercent: mobile ? -0.8 : -2, duration: 0.72 }, 0.16)
            .fromTo('[data-depth="architecture"]', { opacity: 0 }, { opacity: 1, duration: 0.16 }, 0.04)
            .fromTo('[data-depth="foreground"]', { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.14)
            .to('[data-depth="foreground"]', { opacity: 0, duration: 0.12 }, 0.76)
            .to('[data-depth="architecture"]', { opacity: 0, duration: 0.14 }, 0.82)
            .fromTo('[data-scene-veil]', { opacity: 0.95 }, { opacity: 0, duration: 0.3 }, 0)
            .to('[data-scene-veil]', { opacity: 0.95, duration: 0.25 }, 0.75)
            .to(scene, { opacity: 0, duration: 0.22 }, 0.78);
        }, root);
        return;
      }
      context = gsap.context(() => {
        gsap.set(background, { force3D: false });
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
    observer.observe(header);
    window.addEventListener('resize', scheduleRebuild);
    preference.addEventListener('change', scheduleRebuild);
    rebuild();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', scheduleRebuild);
      preference.removeEventListener('change', scheduleRebuild);
      context?.revert();
      delete root.dataset.chapterMotion;
      root.style.removeProperty('--chapter-scene-top');
    };
  }, [chapter]);
}

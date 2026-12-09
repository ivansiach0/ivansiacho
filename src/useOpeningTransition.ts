import { useCallback, useLayoutEffect, useRef } from 'react';
import type { MouseEvent, RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useOpeningTransition(page: RefObject<HTMLDivElement | null>) {
  const skip = useRef<(() => void) | null>(null);
  const reveal = useRef<((id: string, focus: boolean) => void) | null>(null);

  useLayoutEffect(() => {
    const root = page.current!;
    const header = root.querySelector<HTMLElement>('[data-opening-header]')!;
    const stage = root.querySelector<HTMLElement>('[data-opening-stage]')!;
    const intro = root.querySelector<HTMLElement>('[data-opening-intro]')!;
    const content = root.querySelector<HTMLElement>('[data-opening-content]')!;
    const bridge = root.querySelector<HTMLElement>('[data-experience-bridge]')!;
    const bridgeContent = root.querySelector<HTMLElement>('[data-bridge-content]')!;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let context: gsap.Context | undefined;
    let timeline: gsap.core.Timeline | undefined;
    let trigger: ScrollTrigger | undefined;
    let frame = 0;
    let focusFrame = 0;
    let signature = '';

    const keepFocusedContentVisible = () => {
      const element = document.activeElement;
      if (!(element instanceof HTMLElement) || !root.contains(element)) return;
      if (header.contains(element) && root.dataset.contact === 'sticky') return;
      if (bridge.contains(element) && Number(getComputedStyle(bridge).opacity) < 0.5) return;
      const bounds = element.getBoundingClientRect();
      const top = root.dataset.contact === 'sticky' ? header.getBoundingClientRect().bottom : 0;
      if (bounds.top < top || bounds.bottom > window.innerHeight) {
        element.scrollIntoView({ block: 'start', behavior: 'instant' });
        ScrollTrigger.update();
      }
    };

    const afterRefresh = () => {
      cancelAnimationFrame(focusFrame);
      focusFrame = requestAnimationFrame(keepFocusedContentVisible);
    };

    const reset = () => {
      context?.revert();
      context = undefined;
      timeline = undefined;
      trigger = undefined;
      root.dataset.motion = 'static';
      // The timeline's initial set must not leak into the static presentation.
      bridge.style.removeProperty('opacity');
      bridge.style.removeProperty('transform');
      bridge.style.removeProperty('pointer-events');
    };

    const rebuild = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const headerHeight = header.getBoundingClientRect().height;
      const nextSignature = [width, height, headerHeight, content.scrollHeight, bridgeContent.scrollHeight, reducedMotion.matches].join(':');
      if (signature === nextSignature) return;
      signature = nextSignature;
      const previousProgress = trigger?.progress ?? 0;
      const wasInRange = trigger && window.scrollY >= trigger.start && window.scrollY <= trigger.end;
      // Keep an already visible chapter in place when upstream pin space changes.
      const readingChapter = Array.from(root.querySelectorAll<HTMLElement>('main > section')).find(section => {
        const bounds = section.getBoundingClientRect();
        return bounds.top < height && bounds.bottom > headerHeight;
      });
      const readingTop = readingChapter?.getBoundingClientRect().top;
      const restoreReadingPosition = () => {
        if (!readingChapter || readingTop === undefined || wasInRange) return;
        window.scrollBy({ top: readingChapter.getBoundingClientRect().top - readingTop, behavior: 'instant' });
        ScrollTrigger.update();
      };
      const focusedElement = document.activeElement;
      const focusWasVisible = focusedElement instanceof HTMLElement && root.contains(focusedElement)
        && (!bridge.contains(focusedElement) || Number(getComputedStyle(bridge).opacity) > 0.5);
      const restoreFocus = () => {
        if (!(focusedElement instanceof HTMLElement) || !root.contains(focusedElement)) return;
        if (document.activeElement !== focusedElement) focusedElement.focus({ preventScroll: true });
        if (focusWasVisible) keepFocusedContentVisible();
      };
      reset();

      const stickyContact = headerHeight < height * 0.4;
      root.dataset.contact = stickyContact ? 'sticky' : 'flow';
      root.style.setProperty('--scene-height', `${Math.max(0, height - headerHeight)}px`);
      root.style.setProperty('--focus-offset', `${stickyContact ? headerHeight + 24 : 24}px`);
      const availableHeight = height - headerHeight;
      const introFits = intro.scrollHeight <= availableHeight + 2;
      const bridgeFits = bridge.scrollHeight <= availableHeight + 2;
      if (reducedMotion.matches || !stickyContact || availableHeight < 320 || !introFits || !bridgeFits) {
        restoreReadingPosition();
        restoreFocus();
        return;
      }

      root.dataset.motion = 'enhanced';
      const mobile = width <= 700;
      context = gsap.context(() => {
        // Keep decorative planes in 2D throughout forward and reverse scrubbing.
        gsap.set('[data-opening-city], [data-opening-rooftop], [data-opening-figure]', { force3D: false });
        timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stage,
            pin: stage,
            start: `top ${headerHeight}`,
            end: `+=${height * (width <= 700 ? 0.65 : 1)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .set(bridge, { opacity: 0, y: 32, pointerEvents: 'none' })
          .fromTo('[data-opening-city]', { scale: mobile ? 1.035 : 1.1 }, { scale: mobile ? 1.01 : 1.025, duration: 1 }, 0)
          .fromTo('[data-opening-rooftop]', { scale: mobile ? 1.03 : 1.075, xPercent: mobile ? 0.2 : 0.5, yPercent: mobile ? 0.25 : 0.5 }, { scale: mobile ? 1.01 : 1.025, xPercent: mobile ? -0.1 : -0.3, yPercent: mobile ? -0.25 : -0.6, duration: 0.8 }, 0.08)
          .fromTo('[data-opening-figure]', { scale: mobile ? 1.02 : 1.04, transformOrigin: '100% 100%' }, { scale: 1, duration: 0.65 }, 0.12)
          .to('[data-opening-figure]', { opacity: 0, duration: 0.24 }, 0.42)
          .to('[data-opening-rooftop]', { opacity: 0, duration: 0.22 }, 0.5)
          .to('[data-opening-copy]', { opacity: 0, y: -12, duration: 0.25 }, 0.1)
          .to('[data-opening-name]', { opacity: 0, y: -16, duration: 0.3 }, 0.25)
          .to('[data-opening-veil]', { opacity: 1, duration: 0.45 }, 0.4)
          // Release the opaque Opening plate once the bridge is established.
          .to(intro, { opacity: 0, duration: 0.1 }, 0.9)
          .set(bridge, { pointerEvents: 'auto' }, 0.7)
          .to(bridge, { opacity: 1, y: 0, duration: 0.3 }, 0.7);
        trigger = timeline.scrollTrigger;
      }, root);
      trigger?.refresh();
      if (wasInRange && trigger) {
        window.scrollTo({ top: trigger.start + previousProgress * (trigger.end - trigger.start), behavior: 'instant' });
      }
      ScrollTrigger.update();
      restoreReadingPosition();
      restoreFocus();
    };

    const scheduleRebuild = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(rebuild);
    };

    reveal.current = (id, focus) => {
      const heading = id === 'home' ? root.querySelector<HTMLElement>('#opening-title')! : document.getElementById(id);
      if (!heading) return;
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
        timeline?.progress(0);
        if (!trigger) {
          const bounds = heading.getBoundingClientRect();
          const visibleTop = root.dataset.contact === 'sticky' ? header.getBoundingClientRect().bottom : 0;
          if (bounds.top < visibleTop || bounds.bottom > window.innerHeight) {
            heading.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        }
      } else if (id === 'selected-experience' && trigger && timeline) {
        window.scrollTo({ top: trigger.end, behavior: 'instant' });
        timeline.progress(1);
      } else {
        heading.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      ScrollTrigger.update();
      if (focus) heading.focus({ preventScroll: true });
    };
    skip.current = () => reveal.current?.('selected-experience', true);

    const observer = new ResizeObserver(scheduleRebuild);
    observer.observe(header);
    observer.observe(content);
    observer.observe(bridgeContent);
    window.addEventListener('resize', scheduleRebuild);
    reducedMotion.addEventListener('change', scheduleRebuild);
    ScrollTrigger.addEventListener('refresh', afterRefresh);
    rebuild();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(focusFrame);
      observer.disconnect();
      window.removeEventListener('resize', scheduleRebuild);
      reducedMotion.removeEventListener('change', scheduleRebuild);
      ScrollTrigger.removeEventListener('refresh', afterRefresh);
      reset();
      delete root.dataset.contact;
      root.style.removeProperty('--scene-height');
      root.style.removeProperty('--focus-offset');
      skip.current = null;
      reveal.current = null;
    };
  }, [page]);

  const skipAnimation = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!skip.current) return;
    event.preventDefault();
    skip.current();
  }, []);
  const revealDestination = useCallback((id: string, focus = true) => reveal.current?.(id, focus), []);
  return { skipAnimation, revealDestination };
}

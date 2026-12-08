import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function useMenuDialog() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const dismiss = useRef<((restorePosition: boolean, afterClose?: () => void) => void) | null>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const panel = dialog.current!;
    const body = content.current!;
    const position = window.scrollY;
    const htmlOverflow = document.documentElement.style.overflow;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tween: gsap.core.Tween | undefined;
    let finishPending: (() => void) | undefined;
    let released = false;
    document.documentElement.style.overflow = 'hidden';
    panel.showModal();

    const release = (restorePosition: boolean) => {
      if (released) return;
      released = true;
      tween?.kill();
      finishPending = undefined;
      gsap.set(body, { clearProps: 'opacity,transform' });
      document.documentElement.style.overflow = htmlOverflow;
      panel.close();
      if (restorePosition) window.scrollTo({ top: position, behavior: 'instant' });
    };
    if (!preference.matches) {
      tween = gsap.fromTo(body, { opacity: 0.72, y: 12 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' });
    }
    dismiss.current = (restorePosition, afterClose) => {
      if (released || (finishPending && !afterClose)) return;
      tween?.kill();
      const finish = () => {
        release(restorePosition);
        setOpen(false);
        if (restorePosition) button.current?.focus({ preventScroll: true });
        afterClose?.();
      };
      finishPending = finish;
      // Keep the shell and controls visible until the dialog actually closes.
      if (preference.matches) finish();
      else tween = gsap.to(body, { opacity: 0.72, y: 8, duration: 0.16, ease: 'power1.in', onComplete: finish });
    };
    const onPreference = () => {
      if (!preference.matches) return;
      tween?.kill();
      if (finishPending) finishPending();
      else gsap.set(body, { clearProps: 'opacity,transform' });
    };
    const onHistory = () => {
      release(false);
      setOpen(false);
    };
    preference.addEventListener('change', onPreference);
    window.addEventListener('popstate', onHistory);
    window.addEventListener('hashchange', onHistory);
    return () => {
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('popstate', onHistory);
      window.removeEventListener('hashchange', onHistory);
      release(true);
      dismiss.current = null;
    };
  }, [open]);

  return {
    open, button, dialog, content,
    show: () => setOpen(true),
    close: (restorePosition = true, afterClose?: () => void) => dismiss.current?.(restorePosition, afterClose),
  };
}

import { globalStyle, style } from '@vanilla-extract/css';

const mobile = 'screen and (max-width: 700px)';

export const chapter = style({
  position: 'relative', background: '#0a121a',
  padding: 'clamp(4rem, 9vw, 9rem) clamp(1.5rem, 5vw, 5.5rem) 2rem',
  minHeight: '100svh', overflowWrap: 'anywhere',
  selectors: { '&[data-chapter-motion="layered"]': { background: 'transparent' } },
});
export const artwork = style({
  position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none', background: '#0a121a',
  selectors: {
    [`${chapter}[data-chapter-motion="layered"] &`]: {
      position: 'fixed', top: 'var(--chapter-scene-top, 0px)',
    },
  },
});
export const veil = style({ position: 'absolute', inset: 0, background: '#0a121a', opacity: 0 });
export const image = style({
  position: 'absolute', inset: 0, backgroundSize: 'cover', backgroundPosition: '70% center',
  '@media': { [mobile]: { backgroundPosition: '65% top' } },
});
export const shade = style({
  position: 'absolute', inset: 0,
  background: 'linear-gradient(90deg, rgba(10,18,26,.97) 0%, rgba(10,18,26,.88) 45%, rgba(10,18,26,.25) 100%), linear-gradient(0deg, #0a121a, transparent 30%, transparent 80%, #0a121a)',
  '@media': { 'screen and (max-width: 1100px)': { background: 'linear-gradient(rgba(10,18,26,.88), rgba(10,18,26,.94))' } },
});
export const content = style({
  // Text from both chapters stays above overlapping decorative scenes.
  position: 'relative', zIndex: 2,
  width: 'min(100%, 39rem)',
  '@media': { 'screen and (min-width: 1101px)': { maxWidth: '55%' } },
});
export const period = style({ color: '#d5e9b9', fontSize: '.875rem', lineHeight: 1.6, letterSpacing: '.06em', marginBottom: '1.5rem' });
export const heading = style({
  fontSize: 'clamp(2.75rem, 5.4vw, 5.25rem)', lineHeight: 1.02, fontWeight: 400, letterSpacing: '-.055em',
  maxWidth: '10em',
  scrollMarginTop: 'var(--focus-offset, 1.5rem)',
  selectors: { '&:focus-visible': { outline: '2px solid #d5e9b9', outlineOffset: '8px' } },
});
export const role = style({ color: '#d5e9b9', fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.4, marginTop: '1.25rem' });
export const introduction = style({ fontSize: '1.25rem', lineHeight: 1.65, marginTop: '2.5rem' });
export const contributions = style({
  margin: '2.5rem 0 0', paddingLeft: '1.25rem', fontSize: '1rem', lineHeight: 1.8,
});
globalStyle(`${contributions} li + li`, { marginTop: '1rem' });
export const technologies = style({
  display: 'flex', flexWrap: 'wrap', gap: '.75rem', listStyle: 'none', margin: '2.5rem 0 0', padding: 0,
  color: '#d5e9b9', fontSize: '.875rem', lineHeight: 1.6,
});
export const disclosure = style({
  position: 'relative', zIndex: 2,
  color: '#bac5ca', background: '#0a121a', width: 'fit-content', maxWidth: '100%',
  fontSize: '.875rem', lineHeight: 1.6, marginTop: '5rem', padding: '.5rem .75rem',
});

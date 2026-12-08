import { globalStyle, style } from '@vanilla-extract/css';

const control = style({
  minHeight: '3rem', padding: '.75rem 1rem', border: '1px solid #718089', borderRadius: '3px',
  color: '#f3f4ed', background: '#0a121a', font: 'inherit', fontSize: '.9375rem',
  lineHeight: 1.4, cursor: 'pointer', maxWidth: '100%', overflowWrap: 'anywhere',
  selectors: { '&:focus-visible': { outline: '3px solid #fff', outlineOffset: '5px' } },
});
export const menuButton = style([control, { flexShrink: 0 }]);
export const closeButton = control;
export const panel = style({
  position: 'fixed', inset: 0, margin: 0, width: '100%', maxWidth: '100%', height: '100%', maxHeight: '100%',
  padding: 'clamp(1.5rem, 5vw, 5.5rem)', border: 0, color: '#f3f4ed', background: '#0a121a',
  overflowY: 'auto', overflowX: 'hidden', overscrollBehavior: 'contain',
  selectors: { '&::backdrop': { background: '#0a121a' } },
});
export const top = style({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: 'clamp(2rem, 5vh, 4rem)' });
export const title = style({ color: '#d5e9b9', fontSize: '1rem', fontWeight: 400, lineHeight: 1.6 });
export const destinations = style({ display: 'grid', gap: 'clamp(.75rem, 2vh, 1.5rem)', listStyle: 'none', padding: 0, margin: 0 });
export const destination = style({
  display: 'block', width: 'fit-content', maxWidth: '100%', padding: '.25rem 0',
  color: '#f3f4ed', textDecoration: 'none', fontSize: 'clamp(2rem, 4.5vw, 4.5rem)',
  letterSpacing: '-.045em', lineHeight: 1.15, overflowWrap: 'anywhere',
  selectors: {
    '&:hover': { color: '#d5e9b9' },
    '&:focus-visible': { outline: '2px solid #d5e9b9', outlineOffset: '6px' },
    '&[aria-current="location"]': { color: '#d5e9b9', textDecoration: 'underline', textDecorationThickness: '2px', textUnderlineOffset: '.18em' },
  },
});
export const contacts = style({ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', marginTop: 'clamp(2rem, 5vh, 4rem)', paddingTop: '1.5rem', borderTop: '1px solid #33424b' });
globalStyle(`${contacts} a`, { display: 'inline-flex', alignItems: 'center', minHeight: '3rem', color: '#d5e9b9', fontSize: '1rem', lineHeight: 1.5, textUnderlineOffset: '5px' });
globalStyle(`${contacts} a:focus-visible`, { outline: '2px solid #fff', outlineOffset: '5px' });

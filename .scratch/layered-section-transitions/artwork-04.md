# Huge / Google Pay — Layered International City

## Provenance

The built-in image generation tool edited the existing conceptual illustration
`public/images/international-city.webp` into distant city, station/bridge
architecture and foreground terrace planes. The original flattened source is
retained. Generative edits reconstruct occluded scenery and preserve the approved
nighttime navy/teal and amber direction, without claiming exact segmentation or
actual Huge/Google deliverables. No portrait, professional claim or branding was
added.

## Exact generation prompts

### 1. Distant city

Use case: precise-object-edit. Asset type: opaque distant background plate for the existing Huge / Google Pay conceptual portfolio scene. Edit target: provided international-city.webp. Preserve original 1672x941 wide canvas, camera, navy/teal blue-hour painterly architectural style, amber city lights, mountains, clouded sky, distant modern skyline landmarks and their positions, quiet dark left third, and distant river environment. Remove the large near train-station building, train and elevated track at right, the ornate middle-distance stone bridge across the center, nearby right-side heritage buildings along the station, and the entire close foreground terrace with balustrade, bench, lamppost, flowers and overhanging branches. Reconstruct continuous distant waterfront city and river behind all removed objects, filling right and lower canvas. This is the DISTANT plate only, no close terrace, station, train or ornate near bridge. Opaque full-bleed image. No reframing, crop, zoom, new people, logos, writing, UI or game brands. Output a single plate, not a collage.

### 2. Station and bridge architecture

Use case: background-extraction. Asset type: transparent middle architectural plane for the existing Huge / Google Pay conceptual scene. Edit target: provided international-city.webp. Isolate the warmly lit grand train station with its glass arched roof, the train and elevated track, the nearer waterfront heritage buildings around it, and the ornate stone bridge across the center, including its arches and lamps. Preserve exact original size and spatial positions on the full 1672x941 canvas, original perspective, hand-painted navy/teal materials and amber lights. Reconstruct the lower architecture where the removed foreground balustrade/flowers obscured it. Remove all distant skyline towers, mountains, sky, river water, and close terrace furniture/balustrade/lamppost/flowers/overhanging branches. All these regions and open spaces under bridge arches must be true transparent alpha, not dark matte. Do not duplicate distant skyline into windows or gaps. No crop, recenter, zoom, new objects, people, brand logos or readable lettering. Output only this transparent station-and-bridge architecture plane.

### 3. Foreground terrace

Use case: background-extraction. Asset type: transparent foreground terrace plane for the existing Huge / Google Pay conceptual scene. Edit target: provided international-city.webp. Extract ONLY the close wet stone terrace with balustrade, posts and flower planters, the bench at right, the tall nearby lamppost at right, and overhanging tree branches at top right. Preserve exact original scale, size and placement on the full 1672x941 canvas; preserve original painterly navy/teal shadows, amber light and wet reflections. Remove the entire station, train, railway, middle-distance stone river bridge, waterfront buildings, distant skyline, sky, mountains and river. All those areas, the gaps between balusters and spaces around leaves must be genuine transparent alpha. No rectangular matte, opaque glow, or checkerboard painted into pixels. No reframe, zoom, crop, new props, characters, text or branding. Output one transparent foreground plate, not a collage.


## Delivery and inspection

- `public/images/international-city-distant.webp`: opaque city, 271,044 bytes.
- `public/images/international-city-architecture.webp`: transparent station and
  bridge, 211,626 bytes, with 1,158,163 fully transparent pixels.
- `public/images/international-city-foreground.webp`: transparent terrace,
  195,536 bytes, with 1,231,627 fully transparent pixels.
- All delivery canvases measure 1672 × 941. The distant source was 1671 pixels
  wide; encoding normalizes that one-pixel difference. The two cutouts already
  matched the target. Sharp WebP quality 88 retains alpha. See
  [metadata](artwork-04-metadata.json).
- Total runtime artwork for this scene is 678,206 bytes, approximately 358 KB
  more than the former flattened asset. The source remains available unchanged.
- Inspected actual three-plane composition at entry, overlap, reading and native
  page-bottom states, mobile crops, and static alternatives. No exposed canvas
  border, matte or obvious duplicated near subject was observed.
- The opaque city and lower architecture reconstruct occluded details and have
  small generative variations; no pixel-identical segmentation is claimed.
- See [verification](verification-04.md), [production composition](evidence/04/production-reading.jpg)
  and [chapter overlap](evidence/04/production-overlap.jpg).

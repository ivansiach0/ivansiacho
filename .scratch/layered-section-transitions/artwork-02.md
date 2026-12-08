# Opening — Three Depth Planes

## Provenance

The built-in image generation tool edited the existing city-background.webp into
a distant city reconstruction and a transparent rooftop architecture plane.
The existing figure.webp is reused unchanged as the conceptual foreground
portrait. The original city-background.webp is retained as source history.
These are generative reconstructions rather than pixel-identical segmentation.
The approved navy/teal nighttime direction and amber lighting are preserved.

## Exact generation prompts

### 1. Distant city

Use case: precise-object-edit. Asset type: opaque distant-city plate for the existing portfolio Opening. Edit target: provided city-background.webp illustration. Preserve exact original wide 1672x941 canvas, camera framing, all skyline towers and their positions, river, bridge, mountains, clouded blue-hour sky, hand-painted concept-art texture, navy/teal palette and warm amber lights. Remove ONLY the nearby rooftop parapet and metal railing across the bottom/right. Reconstruct the city and river that these occlude, seamlessly continuing the distant environment to the bottom/right canvas edges. No nearby rooftop, no parapet, no railing, no person, no new foreground objects. Preserve the dark quiet left third for text. Opaque full-bleed background. Do not reframe, crop, zoom, add logos, text, UI or game branding. Output one background plate, not a collage.

### 2. Rooftop architecture

Use case: background-extraction. Asset type: transparent intermediate architectural plane for the existing portfolio Opening. Edit target: provided city-background.webp illustration. Extract ONLY the near rooftop concrete parapet and its dark metal railing, including its vertical posts, warm amber-lit concrete upper edge, masonry surface and the right corner. Keep these objects in their original exact positions and size on the original 1672x941 wide canvas; do not crop, zoom or recenter. Preserve painterly texture, perspective, navy/teal shadows and amber light. Remove the entire distant city, river, bridge, mountains and sky. All spaces between railing bars and all regions above/around the rooftop must be actual transparent alpha, not a dark fill. Do not add a person, vegetation, other buildings, cast-shadow rectangle, text, logos or a baked checkerboard. Output a single transparent rooftop-architecture plate only.


## Delivery and inspection

- `public/images/opening-distant.webp`: 1672 × 941, opaque, 226,562 bytes.
- `public/images/opening-rooftop.webp`: 1672 × 941, actual alpha, 71,634 bytes;
  1,410,160 fully transparent pixels.
- `public/images/figure.webp`: existing 1672 × 941 transparent conceptual portrait,
  reused without changes.
- Both generated sources already matched the intended canvas; WebP delivery uses
  Sharp quality 88. See [metadata](artwork-02-metadata.json).
- The three production layers share the same cover framing and right alignment.
  Inspected static and animated compositions for duplicate railings, visible
  mattes, gaps and canvas edges. Reconstructed city fills the area behind the
  separated architecture. The original city-background asset remains available.
- The new city and rooftop together total 298,196 bytes. With the existing figure,
  Opening runtime artwork totals approximately 333 KB, about 91 KB more than the
  previous two-plane set. No other scene artwork changed in this ticket.
- The approved first-chapter visual direction from ticket 01 was used; this
  ticket introduces no new portrait or unreviewed visual world.
- See [verification](verification-02.md) and the
  [production composition](evidence/02/production-home.jpg).

# CrowdComfort — Layered Operations Artwork

## Provenance

The built-in image generation tool edited the existing conceptual illustration
`public/images/building-operations.webp` into three aligned planes. The original
flattened artwork is retained. Generative edits reconstruct occluded scenery
and building structure; they do not claim pixel-identical segmentation or actual
client imagery. The owner-approved nighttime navy/teal and amber direction from
ticket 01 is preserved.

## Exact generation prompts

### 1. Distant city

Use case: precise-object-edit. Asset type: opaque distant-background plate for a layered Professional chapter illustration. Edit target: provided building-operations.webp. Preserve original 1672x941 wide canvas, camera, skyline landmarks in their exact positions, river and bridge, mountains and clouded blue-hour sky, painterly architectural style, navy/teal palette and amber city lights. Remove the entire large close cutaway office/mechanical building at right, including HVAC equipment, pipes, warm office interiors and rooftop equipment. Also remove all foreground walkway, railing, bollard lights, close vegetation and paving. Reconstruct the distant city/river/landscape behind those occluders to fill the entire right and bottom with plausible continuous distant scenery. Keep quiet dark left third. No near buildings, machinery, terrace or walkway; no people, logos, text, UI or game branding. One full-bleed opaque distant city plate, not a collage. No reframing, zoom or crop.

### 2. Operations building

Use case: background-extraction. Asset type: transparent intermediate architectural plate for a layered portfolio scene. Edit target: provided building-operations.webp. Extract only the large nearby cutaway building at right, including its warm offices, interior plants, HVAC units, ventilation ducts, pipework, mechanical floors, rooftop equipment and amber route motif on the facade. Preserve exact original size, position, perspective, painterly navy/teal texture and amber lighting on the full 1672x941 canvas. Reconstruct the lower building where the foreground terrace obstructed it, naturally extending building structure to the canvas bottom at the right. Remove all sky, mountains, distant skyline, river, foreground terrace paving, foreground railing, bollard lights and close foreground plants. Those regions and spaces outside the building must be genuine transparent alpha, no matte or baked checkerboard. Do not recenter, crop or zoom. No people, logos, lettering, UI or new foreground objects. Output one transparent architecture plane only.

### 3. Foreground terrace

Use case: background-extraction. Asset type: transparent foreground terrace plate for a layered portfolio scene. Edit target: provided building-operations.webp. Extract ONLY the close terrace walkway: wet paving, its railing, amber bollard lights, and close plants at the bottom/edges. Preserve exact original size and positions on the original wide 1672x941 canvas, camera, navy/teal painterly materials, amber lighting and reflections. Remove the entire office/mechanical building and every piece of its HVAC machinery, pipework, floors, facade and rooftop, plus all distant skyline, sky, mountains and river. All of those regions and open spaces between rails/plants must be truly transparent alpha; keep only actual close terrace surfaces/objects. Do not include a rectangle of building backdrop or opaque glow behind railings. No crop, zoom, recentering, new props, text, logos or baked checkerboard. Output a single transparent foreground plane, not a collage.


## Delivery and inspection

- `public/images/building-operations-distant.webp`: opaque city, 193,488 bytes.
- `public/images/building-operations-architecture.webp`: transparent building,
  243,074 bytes, with 816,413 fully transparent pixels.
- `public/images/building-operations-foreground.webp`: transparent terrace,
  100,794 bytes, with 1,368,801 fully transparent pixels.
- Delivery canvases are 1672 × 941, aligned with the retained original. The
  generated sources were 1671 × 941; encoding normalizes that one-pixel width
  difference with Sharp WebP quality 88 and preserves alpha. See
  [metadata](artwork-03-metadata.json).
- The three files total 537,356 bytes, approximately 215 KB more than the
  flattened runtime artwork previously used by this chapter. Original source
  artwork remains available; no existing source file is overwritten.
- Inspected the actual three-plane stack in the rendered chapter, at overlap,
  entry, reading, and exit states on desktop/mobile and static alternatives.
  No exposed image edge, rectangular matte, duplicated building or obvious
  composition gap was observed in the checked states.
- The new opaque plate reconstructs the city behind the removed building; the
  architecture continues behind the terrace. The atmosphere and landmark
  details have small generative variations rather than exact segmentation.
- See [verification](verification-03.md), the [reading composition](evidence/03/production-reading.jpg),
  and the [chapter overlap](evidence/03/production-overlap.jpg).

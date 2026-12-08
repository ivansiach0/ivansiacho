# CrowdComfort via VanHack — Layered Artwork

## Provenance and review state

- Tool: built-in image generation, three edits of the existing original
  conceptual illustration, with no external image service at runtime.
- Reference/edit target: `public/images/building-plans.webp`.
- The original flattened illustration is retained. These are reconstructed
  generative layers, not pixel-identical source segmentation.
- Outputs are intended as distant city, intermediate illuminated office building,
  and foreground drafting balcony. Both nearer planes request actual alpha.
- The owner approved the three layers and composite in chat before runtime
  integration. No other scene artwork has been generated or changed.

## Delivery and inspection

- `public/images/building-plans-distant.webp`: opaque city background, 233,074 bytes.
- `public/images/building-plans-architecture.webp`: transparent office building, 128,666 bytes.
- `public/images/building-plans-foreground.webp`: transparent drafting balcony, 192,130 bytes.
- All delivery canvases are 1672 by 941. The first two generated sources were
  1671 pixels wide; encoding normalizes that one-pixel difference to the original
  source canvas. Sharp WebP encoding uses quality 88 and retains alpha.
- Alpha inspection confirms more than one million fully transparent pixels in
  each cutout. The distant background is fully opaque. Full metadata is recorded
  in [artwork-01-metadata.json](artwork-01-metadata.json).
- Inspected the actual HTML layer stack in the browser. All six preview image
  instances loaded at the expected dimensions. The static composite preserves
  the clear left region, waterfront skyline, illuminated building, and drafting
  setup without duplicated foreground subjects or a visible rectangular matte.
- [Layer study and composite](evidence/01/layer-study.jpg) shows the exact WebP
  layers superimposed, with individual planes underneath. The checkerboard is
  preview-page CSS beneath real transparent assets, not baked into the images.
- The initial image above records the static artwork checkpoint. Subsequent
  animated coverage, mobile cropping, contrast and runtime checks are recorded
  in [verification-01.md](verification-01.md); code review is tracked separately.

## Exact generation prompts

### 1. Distant city

Use case: precise-object-edit. Asset type: full-bleed distant background plate for layered portfolio concept artwork. Edit target: the provided building-plans illustration. Preserve the exact original wide 1672x941 framing, camera, perspective, painterly architectural style, navy/teal blue-hour colors and amber windows. Remove the entire foreground drafting table, lamp, pencils, plans, rolled paper, small model buildings, balcony railing, balcony plants and floor. Also remove the large close illuminated glass office building at the right. Reconstruct a continuous distant nighttime waterfront city, river, mountains and sky in all formerly occluded regions. Keep distant original skyline landmarks in their original positions; retain the quiet dark left third. Fill the lower and right regions with plausible distant city/river continuation. This is the BACK plate only, no nearby balcony objects or nearby office block. Opaque full-bleed background. No text, logos, watermark, game brands or UI. Output only this one reconstructed background plate, not a collage.

### 2. Intermediate architecture

Use case: background-extraction. Asset type: transparent intermediate architecture plane for layered portfolio artwork. Edit target: provided building-plans illustration. Isolate ONLY the large nearby illuminated glass office building on the right, including its warm interior floors, rooftop terrace, building vegetation and the amber route motif attached to its facade. Keep it at exactly its original size and position on the original wide 1672x941 canvas; do NOT crop or recenter. Preserve painterly edges, navy/teal materials, amber lighting, camera and perspective. Remove all sky, mountains, distant skyline, river, balcony railings, foreground plants, drafting table, lamp, drawing plans, paper rolls and accessories: these must all be truly transparent. Reconstruct the lower part of this office building behind the removed table as needed, extending to canvas bottom on the right. The rest of the canvas, including the left side, is transparent alpha. No shadow rectangle, no matte, no checkerboard baked into pixels, no text, no logos. Output one transparent architecture plate only, not a collage.

### 3. Foreground drafting balcony

Use case: background-extraction. Asset type: transparent foreground plane for layered portfolio artwork. Edit target: provided building-plans illustration. Isolate ONLY the foreground balcony drafting setup: drafting table and legs, floor-plan sheets with amber route highlights, desk lamp, pencil cup, drawing tools, paper rolls, small wooden model buildings, balcony railing and foreground balcony plants. Preserve their exact original positions and scale on the original wide 1672x941 canvas; do NOT crop or recenter. Remove all sky, mountains, distant city, river, and the large office building on the right: these areas and every open space between foreground objects must be genuinely transparent alpha. Preserve the painterly navy/teal appearance and warm amber lamp light on the actual objects. No giant opaque light halo, no matte, no checkerboard baked into pixels, no backdrop. No new objects, text, logos, game branding. Output this single transparent foreground plate only, not a collage.


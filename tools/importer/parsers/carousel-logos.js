/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-logos.
 * Base block: carousel
 * Source: https://www.gct.com/ (GCT Optimizely LogoSliderBlock)
 * Generated: 2026-06-18
 *
 * Source structure: an award-logo slider:
 *   - a heading ("Award-Winning Experiences")
 *   - a "View all Awards" CTA link
 *   - a horizontal slider of award logo images. Each logo lives in a
 *     `basis-*` slide cell as a `picture`/`img` (Scene7/Dynamic Media URL
 *     preserved as-is). The slider duplicates slides as clones for infinite
 *     scroll, so logos are de-duplicated by image src.
 *
 * Target (carousel block library): 2 columns, multiple rows.
 *   Row 1: block name
 *   Each slide row: [image] | [optional text]
 *   The block heading + "View all Awards" CTA are placed in the first slide's
 *   text cell so the authored title and link are preserved.
 */
export default function parse(element, { document }) {
  // Block-level intro: heading + CTA (not per-slide content).
  const heading = element.querySelector('h1, h2, h3, h4, h5, h6');
  const introCta = Array.from(element.querySelectorAll('a[href]')).find(
    (a) => a.textContent.trim().length > 0,
  );

  // Each logo slide. Prefer the basis-* slide cells; fall back to any picture/img.
  let slides = Array.from(element.querySelectorAll('[class*="basis-"]'));
  // Keep only slide cells that actually contain a logo image.
  slides = slides.filter((s) => s.querySelector('picture, img:not([src^="data:"])'));

  // De-duplicate carousel clones by the underlying image src.
  const seen = new Set();
  const uniqueImages = [];
  const collect = (root) => Array.from(root.querySelectorAll('img:not([src^="data:"])'));
  const sourceImages = slides.length > 0
    ? slides.flatMap((s) => collect(s))
    : collect(element);
  sourceImages.forEach((img) => {
    const src = img.getAttribute('src') || '';
    if (!src || seen.has(src)) return;
    seen.add(src);
    // Prefer the wrapping <picture> if present (keeps responsive sources).
    uniqueImages.push(img.closest('picture') || img);
  });

  // Empty-block guard.
  if (uniqueImages.length === 0 && !heading) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  uniqueImages.forEach((image, index) => {
    if (index === 0 && (heading || introCta)) {
      // First slide carries the block heading + CTA in the text cell.
      const textContent = [];
      if (heading) textContent.push(heading);
      if (introCta) textContent.push(introCta);
      cells.push([[image], textContent]);
    } else {
      // Image-only slide.
      cells.push([[image]]);
    }
  });

  // If there were no images at all but a heading exists, emit a text-only slide.
  if (uniqueImages.length === 0 && heading) {
    const textContent = [heading];
    if (introCta) textContent.push(introCta);
    cells.push([textContent]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-logos', cells });
  element.replaceWith(block);
}

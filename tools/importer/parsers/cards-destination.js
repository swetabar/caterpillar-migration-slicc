/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-destination.
 * Base block: cards
 * Source: https://www.gct.com/ (GCT Optimizely DestinationsGridBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a grid of destination tiles. Each tile is an
 * `.opti-content-area-item` containing:
 *   - a small square image (`picture`/`img`, preserved as-is)
 *   - a title heading with a link (`h3 > a[href]`, e.g. "Austria")
 *   - a "N trips" count paragraph
 * A trailing "Explore All Trips" CTA link sits outside the grid (sibling of the
 * tiles) with a decorative base64 SVG arrow icon.
 *
 * Target (cards block library): 2 columns, multiple rows.
 *   Row 1: block name
 *   Each tile row: [image] | [title heading (with link) + trips count]
 *   The block-level "Explore All Trips" CTA is preserved as a final text-only
 *   card row (image cell left empty) so the authored link is not lost.
 */
export default function parse(element, { document }) {
  const grid = element.querySelector('[id="destinations"], [class*="grid"]') || element;
  let tiles = Array.from(element.querySelectorAll('.opti-content-area-item'));
  if (tiles.length === 0) {
    tiles = Array.from(grid.children);
  }

  const cells = [];

  tiles.forEach((tile) => {
    const image = tile.querySelector('picture, img:not([src^="data:"])');
    const heading = tile.querySelector('h1, h2, h3, h4, h5, h6');
    const paragraphs = Array.from(tile.querySelectorAll('p'));

    const textContent = [];
    if (heading) textContent.push(heading);
    textContent.push(...paragraphs);

    if (!image && textContent.length === 0) return;

    cells.push([
      image ? [image] : '',
      textContent,
    ]);
  });

  // Trailing block-level CTA ("Explore All Trips"): a direct anchor child of the
  // block that is not inside any tile. Drop its decorative base64 arrow icon.
  const blockCta = Array.from(element.querySelectorAll(':scope > a[href], :scope > * > a[href]'))
    .find((a) => !a.closest('.opti-content-area-item'));
  if (blockCta) {
    const decorativeIcon = blockCta.querySelector('img[src^="data:"]');
    if (decorativeIcon) decorativeIcon.remove();
    cells.push(['', [blockCta]]);
  }

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-destination', cells });
  element.replaceWith(block);
}

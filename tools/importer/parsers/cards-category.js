/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-category.
 * Base block: cards
 * Source: https://www.gct.com/ (GCT Optimizely ImageWithContentGridBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a grid of category tiles. Each tile is an
 * `.opti-content-area-item` containing:
 *   - a full-card overlay anchor (`a.absolute.inset-0` with sr-only label) that
 *     duplicates the title link — dropped to avoid duplicate CTAs
 *   - an image (`picture`/`img`, Scene7/Dynamic Media URL preserved as-is)
 *   - a content area with a title heading containing a link (`h3 > a[href]`)
 *     and a descriptive paragraph
 *
 * Target (cards block library): 2 columns, multiple rows.
 *   Row 1: block name
 *   Each card row: [image] | [title heading (with link) + description]
 */
export default function parse(element, { document }) {
  let cards = Array.from(element.querySelectorAll('.opti-content-area-item'));
  if (cards.length === 0) {
    cards = Array.from(element.querySelectorAll('[class*="ImageWithContentBlock"], [class*="grid"] > div'));
  }

  const cells = [];

  cards.forEach((card) => {
    // First cell: category image (Scene7/DM URL preserved as-is).
    const image = card.querySelector('picture, img:not([src^="data:"])');

    // Second cell: text content. The content wrapper holds the title heading
    // (with its link) and the descriptive paragraph. The full-card overlay
    // anchor (sr-only) is intentionally excluded — it duplicates the title link.
    const heading = card.querySelector('h1, h2, h3, h4, h5, h6');
    const paragraphs = Array.from(card.querySelectorAll('p'));

    const textContent = [];
    if (heading) textContent.push(heading);
    textContent.push(...paragraphs);

    if (!image && textContent.length === 0) return;

    cells.push([
      image ? [image] : '',
      textContent,
    ]);
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-category', cells });
  element.replaceWith(block);
}

/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-about.
 * Base block: columns
 * Source: https://www.gct.com/ (GCT Optimizely LetterComponentBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a two-column "letter"/about layout:
 *   - left column: an image (`picture`/`img`, Scene7/Dynamic Media URL preserved)
 *   - right column: a `.richtext-content` block with a heading ("About Grand
 *     Circle"), a body paragraph, and a paragraph with three inline links
 *     (Who We Are / Our Mission / Grand Circle Foundation)
 *
 * Target (columns block library): multiple columns, first row = block name.
 *   Row 2: [image] | [rich text content]
 *
 * Empty spacer paragraphs (`<p>&nbsp;</p>`) are dropped to keep the column clean,
 * while headings, body text, and links are preserved with their semantics.
 */
export default function parse(element, { document }) {
  // Left column: the image.
  const image = element.querySelector('picture, img:not([src^="data:"])');

  // Right column: the rich text content area (fall back to the element itself).
  const richText = element.querySelector('.richtext-content')
    || element.querySelector('[class*="richtext"]');

  const textContent = [];
  if (richText) {
    Array.from(richText.children).forEach((child) => {
      // Drop empty spacer paragraphs (only &nbsp;/whitespace, no links/images).
      const isEmptySpacer = child.tagName === 'P'
        && child.textContent.replace(/ /g, '').trim() === ''
        && !child.querySelector('a, img, picture');
      if (!isEmptySpacer) textContent.push(child);
    });
  } else {
    // Fallback: gather headings/paragraphs that are not inside the image column.
    const nodes = Array.from(element.querySelectorAll('h1, h2, h3, h4, h5, h6, p'))
      .filter((n) => !n.closest('picture'));
    textContent.push(...nodes);
  }

  // Empty-block guard.
  if (!image && textContent.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Single content row with two columns: image | rich text.
  const cells = [[
    image ? [image] : '',
    textContent.length > 0 ? textContent : '',
  ]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-about', cells });
  element.replaceWith(block);
}

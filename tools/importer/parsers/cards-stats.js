/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-stats
 * Base block: cards (no-images variant)
 * Source: https://www.allianz.com/en.html (section 2c — Allianz at a glance)
 * Generated: 2026-07-27
 *
 * Library structure — Cards (no images), 1 column, N rows:
 *   Row 1: block name
 *   Each card row: single cell holding stat content:
 *     - big number (styled as a heading)
 *     - bold label
 *     - caption (optional, may include a link)
 *
 * NOTE: source markup is malformed — each stat .column nests the following
 * .column inside itself. Use :scope > selectors so each card only captures its
 * OWN statistic + text, not the nested siblings.
 */
export default function parse(element, { document }) {
  const statColumns = Array.from(
    element.querySelectorAll('.column.multi-grid-columnLayout-margin'),
  ).filter((col) => col.querySelector(':scope > .statistics'));

  if (statColumns.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  statColumns.forEach((col) => {
    const contentCell = [];

    // Big number → styled as a heading.
    const statValue = col.querySelector(':scope > .statistics .statistic');
    if (statValue && statValue.textContent.trim()) {
      const h = document.createElement('h3');
      h.textContent = statValue.textContent.trim();
      contentCell.push(h);
    }

    // Direct .text children: [0] = bold label, [1] = caption (may include a link).
    const texts = Array.from(col.querySelectorAll(':scope > .text'));
    texts.forEach((textBlock) => {
      const copy = textBlock.querySelector('.c-copy');
      if (copy && copy.textContent.trim()) {
        contentCell.push(copy);
      }
    });

    if (contentCell.length === 0) return;

    // 1-column (no-images) variant: one cell per row.
    cells.push([contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-stats', cells });
  element.replaceWith(block);
}

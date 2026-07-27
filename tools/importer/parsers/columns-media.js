/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-media
 * Base block: columns
 * Source: https://www.allianz.com/en.html (section 2d — Careers at Allianz Group)
 * Generated: 2026-07-27
 *
 * Library structure (columns): first row = block name; subsequent rows = N side-by-side cells.
 * Layout here is a single row of 2 cells:
 *   Cell 1: large image
 *   Cell 2: content — heading + intro text + bulleted list + "Apply now" button
 *
 * The section heading ("Careers at Allianz Group") + lead paragraph live in a
 * SEPARATE first grid and are section default content, so they are NOT captured
 * here. Only the image/content grid (columns with multi-grid-columnLayout-margin)
 * becomes the block.
 */
export default function parse(element, { document }) {
  // The block's columns carry the multi-grid-columnLayout-margin class,
  // distinguishing them from the intro grid's plain columns.
  const cols = Array.from(
    element.querySelectorAll('.column.multi-grid-columnLayout-margin'),
  );

  if (cols.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const imageCol = cols.find((c) => c.querySelector('picture'));
  const contentCol = cols.find(
    (c) => c.querySelector('.headline h1, .headline h2, .headline h3, .headline h4, .text, .button'),
  ) || cols.find((c) => c !== imageCol);

  const image = imageCol ? imageCol.querySelector('picture') : null;

  const contentCell = [];
  if (contentCol) {
    // Heading
    const heading = contentCol.querySelector(
      '.headline h1, .headline h2, .headline h3, .headline h4',
    );
    if (heading) contentCell.push(heading);

    // Body copy — the .c-copy block holds paragraphs + the bulleted list.
    contentCol.querySelectorAll('.text .c-copy, .text > div.c-copy').forEach((copy) => {
      contentCell.push(copy);
    });

    // CTA button — "Apply now".
    contentCol.querySelectorAll('.button.parbase a[href]').forEach((a) => {
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim() || a.getAttribute('href');
      contentCell.push(link);
    });
  }

  if (!image && contentCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Single row, two side-by-side cells: image | content.
  const cells = [[image || '', contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-media', cells });
  element.replaceWith(block);
}

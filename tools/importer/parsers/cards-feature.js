/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-feature
 * Base block: cards
 * Source: https://www.allianz.com/en.html (section 2b — Insights & Specials)
 * Generated: 2026-07-27
 *
 * Library structure (2 columns, N rows):
 *   Row 1: block name
 *   Each card row: [image] | [title (heading) + description + CTA link(s)]
 *
 * Source has 4 feature teasers with alternating image side. Each teaser is a
 * .l-grid__row whose two DIRECT .column.multi-grid-columnLayout-margin children
 * hold the image and the text. Inner link grids also use .l-grid__row but their
 * columns lack the multi-grid-columnLayout-margin class, so they are excluded.
 */
export default function parse(element, { document }) {
  const allRows = Array.from(element.querySelectorAll('.l-grid__row'));
  // Card rows: those with direct card-column children (excludes inner link rows).
  const cardRows = allRows.filter(
    (row) => row.querySelector(':scope > .column.multi-grid-columnLayout-margin'),
  );

  if (cardRows.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  cardRows.forEach((row) => {
    const cols = Array.from(
      row.querySelectorAll(':scope > .column.multi-grid-columnLayout-margin'),
    );

    // Identify the image column and the text column (source order alternates).
    const imageCol = cols.find((c) => c.querySelector('picture'));
    const textCol = cols.find((c) => c.querySelector('.headline h1, .headline h2, .headline h3, .headline h4'))
      || cols.find((c) => c !== imageCol);

    const image = imageCol ? imageCol.querySelector('picture') : null;

    const contentCell = [];
    if (textCol) {
      // Title
      const heading = textCol.querySelector(
        '.headline h1, .headline h2, .headline h3, .headline h4',
      );
      if (heading) contentCell.push(heading);

      // Description
      const copy = textCol.querySelector('.text .c-copy, .text > div.c-copy');
      if (copy) contentCell.push(copy);

      // CTA link(s) — normalize to clean anchors using the label span.
      textCol.querySelectorAll('.link a[href]').forEach((a) => {
        const label = a.querySelector('.c-link__text');
        const link = document.createElement('a');
        link.setAttribute('href', a.getAttribute('href'));
        link.textContent = (label ? label.textContent : a.textContent).trim();
        contentCell.push(link);
      });
    }

    // Skip a card with no image and no content.
    if (!image && contentCell.length === 0) return;

    cells.push([image || '', contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-feature', cells });
  element.replaceWith(block);
}

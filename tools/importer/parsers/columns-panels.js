/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-panels
 * Base block: columns
 * Source: https://www.allianz.com/en.html (wrapper.container, section 2a)
 * Generated: 2026-07-27
 *
 * Library structure (columns): first row = block name; subsequent rows = N side-by-side
 * cells. Here the layout is a single row of 3 panels:
 *   Cell 1: Investor Relations — heading + copy + links
 *   Cell 2: Results 2Q — heading + copy + CTA (inverted/negative panel)
 *   Cell 3: share-price chart iframe (represented as a link to the chart URL)
 *
 * The trailing topic-button grid is default content (handled by the transformer),
 * so only the FIRST multi-column-grid is captured here.
 */
export default function parse(element, { document }) {
  // Use only the first multi-column-grid — the 3-panel layout.
  const grid = element.querySelector('.multi-column-grid');
  const row = grid ? grid.querySelector('.l-grid__row') : element.querySelector('.l-grid__row');

  if (!row) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Direct column children become the side-by-side cells.
  const columns = Array.from(row.querySelectorAll(':scope > .column'));

  const rowCells = [];

  columns.forEach((col) => {
    const cellContent = [];

    // Heading(s)
    col.querySelectorAll('.headline h1, .headline h2, .headline h3, .headline h4').forEach((h) => {
      cellContent.push(h);
    });

    // Body copy — .c-copy blocks (may contain spans / <br>).
    col.querySelectorAll('.text .c-copy, .text > div.c-copy').forEach((copy) => {
      cellContent.push(copy);
    });

    // Text links (.link a) and button links (.button.parbase a).
    col.querySelectorAll('.link a[href], .button.parbase a[href]').forEach((a) => {
      // Normalize to a clean anchor using its text label.
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim() || a.getAttribute('href');
      cellContent.push(link);
    });

    // Chart / share-price iframe — represent as a link to the embed URL.
    const iframe = col.querySelector('iframe[src]');
    if (iframe) {
      const embedLink = document.createElement('a');
      const src = iframe.getAttribute('src');
      embedLink.setAttribute('href', src);
      embedLink.textContent = iframe.getAttribute('title') || src;
      cellContent.push(embedLink);
    }

    rowCells.push(cellContent.length ? cellContent : '');
  });

  if (rowCells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [rowCells];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-panels', cells });
  element.replaceWith(block);
}

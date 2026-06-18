/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-feature.
 * Base block: cards
 * Source: https://www.gct.com/ (GCT Optimizely ColorGridBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a responsive grid of feature cards. Each card is an
 * `.opti-content-area-item` containing an `<article>` with a heading (h4) and a
 * descriptive paragraph. There are NO images in these cards.
 *
 * Target (cards "no images" library variant): 1 column, multiple rows.
 *   Row 1: block name
 *   Each card row: [heading + description text]
 *
 * No-image cards map to a single-column layout (text-only cell per card).
 */
export default function parse(element, { document }) {
  // Each card is an opti content-area item; fall back to the inner article.
  let cards = Array.from(element.querySelectorAll('.opti-content-area-item'));
  if (cards.length === 0) {
    cards = Array.from(element.querySelectorAll('article, [class*="grid"] > div'));
  }

  const cells = [];

  cards.forEach((card) => {
    // The content lives in the article (or directly in the card).
    const article = card.querySelector('article') || card;
    const heading = article.querySelector('h1, h2, h3, h4, h5, h6');
    const paragraphs = Array.from(article.querySelectorAll('p'));

    const textContent = [];
    if (heading) textContent.push(heading);
    textContent.push(...paragraphs);

    if (textContent.length === 0) return;

    // Single-column (no images) card row.
    cells.push([textContent]);
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-feature', cells });
  element.replaceWith(block);
}

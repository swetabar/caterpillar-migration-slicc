/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-trip.
 * Base block: cards
 * Source: https://www.gct.com/ (GCT Optimizely TripTileCardsBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a horizontal carousel of trip tiles. Each tile is a
 * `.group` card containing:
 *   - a trip image (`.aspect-video img`, Scene7/Dynamic Media URL preserved as-is)
 *   - an overline category (`p.ds-overline-m`, e.g. "River Cruise")
 *   - a title heading with a link (`h3 > a[href]`)
 *   - a star rating made of decorative base64 SVG icons plus a review count span
 *   - price paragraphs (e.g. "From $4,295", "Includes airfare")
 *   - a duration paragraph (e.g. "13 Days")
 *
 * Target (cards block library): 2 columns, multiple rows.
 *   Row 1: block name
 *   Each card row: [image] | [title heading + description text + CTA]
 *
 * The decorative base64 SVG star icons are dropped (they are rating glyphs, not
 * authored content); the textual review count, price, and duration are kept.
 */
export default function parse(element, { document }) {
  // Each card is a `.group` wrapper. Fall back to the tile basis container.
  let cards = Array.from(element.querySelectorAll('.group'));
  if (cards.length === 0) {
    cards = Array.from(element.querySelectorAll('[class*="basis-"] > div'));
  }

  const cells = [];

  cards.forEach((card) => {
    // First cell: the trip image. Prefer the aspect-video media image; fall back
    // to any non-data-URI image in the card.
    let image = card.querySelector('.aspect-video img, picture, img');
    // Avoid picking a decorative inline SVG data-URI as the card image.
    if (image && image.tagName === 'IMG' && (image.getAttribute('src') || '').startsWith('data:')) {
      image = card.querySelector('img:not([src^="data:"]), picture');
    }

    // Second cell: text content (overline, title, rating count, price, duration).
    const textContent = [];
    const overline = card.querySelector('p.ds-overline-m, [class*="overline"]');
    const heading = card.querySelector('h1, h2, h3, h4, h5, h6');
    if (overline) textContent.push(overline);
    if (heading) textContent.push(heading);

    // Review count (textual) — keep, drop the decorative star SVGs.
    const reviewCount = card.querySelector('span.ds-body-m');
    if (reviewCount) {
      const p = document.createElement('p');
      p.textContent = reviewCount.textContent.trim();
      textContent.push(p);
    }

    // Remaining text paragraphs (price, "includes airfare", duration), excluding
    // the overline already captured.
    const otherParagraphs = Array.from(card.querySelectorAll('p')).filter(
      (p) => p !== overline && !p.classList.contains('ds-overline-m'),
    );
    textContent.push(...otherParagraphs);

    // Skip empty cards.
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

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-trip', cells });
  element.replaceWith(block);
}

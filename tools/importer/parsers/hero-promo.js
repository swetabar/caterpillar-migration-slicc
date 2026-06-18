/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-promo.
 * Base block: hero
 * Source: https://www.gct.com/ (GCT Optimizely HeroPromoBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a background image (Scene7/Dynamic Media URL, preserved as-is
 * for the DM transformer) with a centered text overlay containing a heading,
 * a subheading paragraph, and a single CTA button.
 *
 * Target (hero block library): 1 column, 3 rows.
 *   Row 1: block name
 *   Row 2: background image (optional)
 *   Row 3: title / subheading / CTA (optional)
 */
export default function parse(element, { document }) {
  // Background image (Scene7/DM URL preserved as-is). Prefer the <picture>, fall
  // back to a bare <img>.
  const bgImage = element.querySelector('picture, img');

  // The text overlay sits in an absolutely-positioned container over the image.
  const overlay = element.querySelector('.absolute.inset-0, [class*="inset-0"]');
  const scope = overlay || element;

  const heading = scope.querySelector('h1, h2, h3, h4, h5, h6');
  // Subheading: paragraphs that are not the CTA wrapper.
  const paragraphs = Array.from(scope.querySelectorAll('p'));
  // CTA links inside the overlay.
  const ctaLinks = Array.from(scope.querySelectorAll('a[href]'));

  // Empty-block guard.
  if (!bgImage && !heading && paragraphs.length === 0 && ctaLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (optional).
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: title / subheading / CTA (optional). All elements go in a single cell,
  // so the row is [[...nodes]] (one column whose cell holds multiple nodes).
  const contentCell = [];
  if (heading) contentCell.push(heading);
  contentCell.push(...paragraphs);
  contentCell.push(...ctaLinks);
  if (contentCell.length > 0) {
    cells.push([contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-promo', cells });
  element.replaceWith(block);
}

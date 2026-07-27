/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-overlay
 * Base block: hero
 * Source: https://www.allianz.com/en.html (div.stage.container div.c-stage)
 * Generated: 2026-07-27
 *
 * Library structure (1 column, 3 rows):
 *   Row 1: block name
 *   Row 2: background image (optional)
 *   Row 3: title (heading) + subheading + CTA (optional)
 */
export default function parse(element, { document }) {
  // Row 2: background image — the stage's <picture> banner asset.
  // Validated selector: picture.c-stage__image (source). Fallbacks for variation.
  const bgImage = element.querySelector(
    'picture.c-stage__image, picture.c-image, .c-stage__wrapper > picture, picture',
  );

  // Row 3 content: heading, optional subheading paragraph, CTA link.
  // Validated selectors from source: .headline h1.c-heading and .button a.c-button.
  const heading = element.querySelector(
    '.headline h1, .headline h2, h1.c-heading, .c-stage__content h1, .c-stage__content h2',
  );
  const subheading = element.querySelector(
    '.c-stage__content p, .headline + p, .c-stage__paragraph-content p',
  );
  const ctaLinks = Array.from(
    element.querySelectorAll('.button.parbase a, a.c-button, .c-stage__content a[href]'),
  );

  // Empty-block guard: bail gracefully if no meaningful content found.
  if (!heading && !bgImage && ctaLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (only if present)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: single cell holding heading + subheading + CTA(s)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (subheading) contentCell.push(subheading);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-overlay', cells });
  element.replaceWith(block);
}

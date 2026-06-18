/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-fullbleed.
 * Base block: hero
 * Source: https://www.gct.com/ (GCT Optimizely FullBleedHeroImageBlock)
 * Generated: 2026-06-18
 *
 * Source structure: a full-bleed clickable image. The block is an <a> wrapping a
 * <picture>/<img> (Scene7/Dynamic Media URL). A DM transformer rewrites the Scene7
 * URL into a carrier anchor, so we preserve the anchor/image content as-is.
 *
 * Target (hero block library): 1 column, 3 rows.
 *   Row 1: block name
 *   Row 2: background image (optional)
 *   Row 3: title / subheading / CTA (optional)
 */
export default function parse(element, { document }) {
  // The clickable hero is an anchor wrapping the image. Preserve it so the link
  // (CTA) is retained around the background asset.
  const link = element.querySelector('a[href]');

  // Background image (Scene7/DM URL preserved as-is for the DM transformer).
  const bgImage = element.querySelector('picture, img');

  // Optional overlay text content (title / subheading). In the GCT source this
  // overlay is present but empty; include any text nodes that exist.
  const overlay = element.querySelector('.absolute, [class*="inset-0"]');
  const headings = overlay
    ? Array.from(overlay.querySelectorAll('h1, h2, h3, h4, h5, h6'))
    : [];
  const paragraphs = overlay
    ? Array.from(overlay.querySelectorAll('p'))
    : [];

  // Empty-block guard: bail if there is no image and no link/content.
  if (!bgImage && !link && headings.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (optional). Preserve the wrapping anchor when present
  // so the hero's call-to-action link survives the import.
  if (link && (link.contains(bgImage) || !bgImage)) {
    cells.push([link]);
  } else if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: title / subheading / CTA (optional). Only add when content exists.
  const contentCell = [];
  contentCell.push(...headings);
  contentCell.push(...paragraphs);
  // If the link is a standalone CTA (not wrapping the image) include it here.
  if (link && bgImage && !link.contains(bgImage)) {
    contentCell.push(link);
  }
  if (contentCell.length > 0) {
    // Single cell holding multiple nodes => row is [[...nodes]].
    cells.push([contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-fullbleed', cells });
  element.replaceWith(block);
}

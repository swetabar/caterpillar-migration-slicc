/* eslint-disable */
/* global WebImporter */
/**
 * Parser for embed-social
 * Base block: embed (social variant)
 * Source: https://www.allianz.com/en.html (section 2e — Stay up to date / social feed)
 * Generated: 2026-07-27
 *
 * Library structure — Embed (social), 1 column, 2 rows:
 *   Row 1: block name
 *   Row 2: single cell with a URL to the external social content
 *
 * The source embeds a Flockler social feed. The feed is rendered client-side, so
 * no iframe/script src survives in the cleaned DOM — the only stable identifier is
 * the embed UUID on the `#flockler-embed-{uuid}` container. Flockler's canonical
 * embed loader URL is https://plugins.flockler.com/embed/{uuid}, which we emit as
 * the external URL for this block.
 *
 * The section heading ("Stay up to date") is section default content and is NOT
 * captured here.
 */
export default function parse(element, { document }) {
  let embedUrl = null;

  // Preferred: derive the canonical Flockler embed URL from the embed container id.
  const flocklerEmbed = element.querySelector('[id^="flockler-embed-"]');
  if (flocklerEmbed) {
    const embedId = flocklerEmbed.id.replace(/^flockler-embed-/, '').trim();
    if (embedId) {
      embedUrl = `https://plugins.flockler.com/embed/${embedId}`;
    }
  }

  // Fallbacks for variation: an explicit iframe/script src, or a Flockler link.
  if (!embedUrl) {
    const iframe = element.querySelector('iframe[src]');
    if (iframe) embedUrl = iframe.getAttribute('src');
  }
  if (!embedUrl) {
    const scriptEl = element.querySelector('script[src*="flockler"], script[src*="embed"]');
    if (scriptEl) embedUrl = scriptEl.getAttribute('src');
  }
  if (!embedUrl) {
    const feedLink = element.querySelector('a[href*="flockler.com"]');
    if (feedLink) embedUrl = feedLink.getAttribute('href');
  }

  // Empty-block guard: no embeddable URL found.
  if (!embedUrl) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Normalize protocol-relative URLs.
  if (embedUrl.startsWith('//')) embedUrl = `https:${embedUrl}`;

  // Single cell holding the external URL as a link.
  const link = document.createElement('a');
  link.setAttribute('href', embedUrl);
  link.textContent = embedUrl;

  const cells = [[link]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'embed-social', cells });
  element.replaceWith(block);
}

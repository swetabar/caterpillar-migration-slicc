/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Allianz site-wide cleanup.
 *
 * Removes non-authorable site chrome so the import contains only the
 * page-level authorable content that lives inside
 * <main id="onemarketing-main-wrapper">.
 *
 * All selectors below were verified against migration-work/cleaned.html
 * (Bright Data capture of https://www.allianz.com/en.html):
 *   - #overlay ............................. line 2   (page-shell overlay)
 *   - div.header_container / <header.c-header> line 6/11 (global header "rc2")
 *   - #onemarketing-search-opener + .c-searchbar (global search, inside header)
 *   - footer#onemarketing-footer-wrapper ... line 2578 (global footer "rc5")
 *   - #onetrust-consent-sdk ................ line 2843 (cookie consent + its iframe)
 *
 * NOTE: an authorable <iframe class="c-iframe" id="iframe59923899"> (Allianz
 * share-price chart) lives INSIDE main (line 1628), so we must NOT blanket
 * remove <iframe>. The only non-authorable iframe (.ot-text-resize) is a
 * descendant of #onetrust-consent-sdk and is removed together with it.
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Overlays / cookie consent that can block block-matching. Remove early so
    // parsers never see them. Selectors from captured DOM.
    WebImporter.DOMUtils.remove(element, [
      '#overlay',              // page-shell dim overlay (cleaned.html line 2)
      '#onetrust-consent-sdk', // OneTrust cookie consent SDK (line 2843)
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable global chrome. Removed after block parsing so parsers
    // have already extracted authorable content from within main.
    WebImporter.DOMUtils.remove(element, [
      // Global header ("rc2"): the <header> element plus its parsys wrapper.
      'div.header_container',
      'header.c-header',
      // Global search (part of the header shell).
      '#onemarketing-search-opener',
      '.c-searchbar',
      '.c-skip-link',
      // Global footer ("rc5").
      'footer#onemarketing-footer-wrapper',
      // Non-authorable leftovers / head-level elements.
      'link',
      'noscript',
    ]);
  }
}

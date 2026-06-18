/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: GCT (Grand Circle Travel) site-wide cleanup.
 *
 * Removes non-authorable site chrome and Optimizely/Next.js runtime noise so the
 * imported document contains only page-level authorable content (hero, trip
 * cards, promos, letter component, logo slider, etc.).
 *
 * Every selector below was validated against migration-work/cleaned.html for the
 * GCT homepage scrape (Bright Data capture of https://www.gct.com/). Source line
 * references are noted inline. No selectors are guessed.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // The scraped <body> ships with a scroll-lock applied by the cookie/modal
    // overlay machinery: `class="gct" data-scroll-locked="1"
    // style="pointer-events: none;"` (cleaned.html line 1). Left in place this
    // can suppress interaction during parsing; normalize it before block parsing.
    // The body is the element's owner-document body, not `element` itself.
    const body = element.ownerDocument && element.ownerDocument.body;
    if (body) {
      body.removeAttribute('data-scroll-locked');
      if (body.style && body.style.pointerEvents === 'none') {
        body.style.removeProperty('pointer-events');
      }
    }

    // Overlay / modal chrome that is not authorable page content and can wrap or
    // mask real content during block matching.
    //   - #WebPop: Optimizely "Sign Up for Our Emails" email-capture modal form
    //     (cleaned.html line 1478), rendered inside a randomized radix dialog id.
    //   - reCAPTCHA response holder (cleaned.html line 1510).
    WebImporter.DOMUtils.remove(element, [
      '#WebPop',
      'textarea#g-recaptcha-response',
      '.g-recaptcha-response',
      '.g-recaptcha-bubble-arrow',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // --- Non-authorable site chrome (header / nav / footer) ---
    //   - <header class="relative mb-0.5 bg-white shadow-md"> (cleaned.html line 26)
    //   - <nav class="flex flex-auto ..."> inside the header (lines 78, 123)
    //   - <footer class="footer-style-dark"> (cleaned.html line 1105)
    // Header/footer/nav are auto-populated by the EDS shell and must be stripped.
    WebImporter.DOMUtils.remove(element, [
      'header',
      'nav',
      'footer',
    ]);

    // --- Cookie consent banner ---
    // Fixed-position sibling rendered after the footer (cleaned.html line 1458):
    // <div class="... fixed bottom-0 left-0 right-0 z-50 w-full ... bg-[#090909e6] ...">
    // containing the "We use cookies ..." copy and an "Accept" button. Targeted by
    // its distinctive fixed-to-viewport-bottom utility classes.
    element
      .querySelectorAll('div.fixed.bottom-0.left-0.right-0.z-50')
      .forEach((el) => el.remove());

    // --- Optimizely / analytics runtime inputs ---
    // Hidden state-carrier <input>s injected by the Optimizely SDK
    // (cleaned.html lines 197, 198, 1467). Not author content.
    WebImporter.DOMUtils.remove(element, [
      '#page-analytics',
      '#analytics-user-status',
      '#analytics-feature-flags',
    ]);

    // --- Next.js / Optimizely / tracking runtime elements ---
    //   - <next-route-announcer> Next.js a11y route announcer (line 1472)
    //   - <iframe> Optimizely client_storage frame (lines 1468, 1470),
    //     reCAPTCHA frames (lines 1507, 1544), LiveIntent sync frame (line 1535)
    //   - script/style/link/noscript/source: serialization noise, never authorable
    WebImporter.DOMUtils.remove(element, [
      'next-route-announcer',
      'iframe',
      'script',
      'style',
      'link',
      'noscript',
      'source',
    ]);

    // --- Attribute scrubbing ---
    // Strip tracking / behavioral attributes that survive on real content nodes.
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('onclick');
      el.removeAttribute('data-scroll-locked');
      el.removeAttribute('data-state');
    });
  }
}

/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Allianz section boundaries + section metadata.
 *
 * Template-agnostic: reads section definitions from `payload.template.sections`
 * (populated from tools/importer/page-templates.json). For the homepage
 * template the sections are, in document order:
 *   A  Hero (stage)                     style: (none)  first section
 *   B  News carousel                    style: (none)
 *   2a Highlight panels + topic buttons style: (none)
 *   2b Insights & Specials              style: highlight
 *   2c Allianz at a glance (stats)      style: (none)
 *   2d Careers at Allianz Group         style: highlight
 *   2e Stay up to date (social feed)    style: (none)
 *   2f Find us in your market (CTA)     style: dark
 *
 * Behaviour (beforeTransform — section anchors must be resolved BEFORE the
 * block parsers run, because the homepage's block selectors coincide with the
 * section selectors: each parser calls element.replaceWith(table), which both
 * destroys the anchor element and shifts the surviving <div> siblings'
 * nth-of-type() index. Running here, while the original DOM is intact, avoids
 * both problems):
 *   - Insert an <hr> before every section except the first (7 breaks for the
 *     homepage's 8 sections), producing EDS section boundaries.
 *   - For every section with a `style`, insert a "Section Metadata" block
 *     immediately after the section's container so it falls inside that
 *     section's boundary (3 blocks: 2b, 2d, 2f).
 *
 * All section selectors come from page-templates.json, which was validated
 * against migration-work/cleaned.html:
 *   - Hero:     #onemarketing-main-wrapper div.stage.container div.c-stage
 *   - Carousel: #onemarketing-main-wrapper div.carousel.container
 *   - 2a-2f:    #onemarketing-main-wrapper > div.parsys
 *                 > div.wrapper.container:nth-of-type(2..7)
 * The <hr> and the Section Metadata <table> are both non-<div> elements, so
 * inserting them among the parsys <div> children does not disturb the
 * div:nth-of-type() counting the block parsers rely on afterwards. Elements are
 * also resolved up front, before any mutation, as a second safeguard.
 */

const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

/**
 * Resolve the first element of a section by trying each selector in the
 * section's selector list (arrays allow a specific selector plus fallbacks).
 */
function findSectionFirstElement(root, section) {
  const selectors = Array.isArray(section.selector)
    ? section.selector
    : [section.selector];
  for (let i = 0; i < selectors.length; i += 1) {
    const sel = selectors[i];
    if (!sel) continue;
    const el = root.querySelector(sel);
    if (el) return el;
  }
  return null;
}

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.beforeTransform) return;

  const template = payload && payload.template;
  const sections = template && template.sections;
  if (!Array.isArray(sections) || sections.length < 2) return;

  const doc = element.ownerDocument;

  // Resolve every section's first element BEFORE mutating the DOM so that
  // inserting <hr>/metadata for one section cannot shift the lookups of the
  // others.
  const resolved = sections.map((section) => ({
    section,
    firstEl: findSectionFirstElement(element, section),
  }));

  // Process in reverse document order (documented section-transformer
  // convention): handling later sections first keeps earlier, not-yet-handled
  // sections in place.
  for (let i = resolved.length - 1; i >= 0; i -= 1) {
    const { section, firstEl } = resolved[i];
    if (!firstEl) {
      // eslint-disable-next-line no-console
      console.warn('Section transformer: no element matched for section', section.id || section.name);
      continue;
    }

    // Section Metadata block for styled sections. createBlock() returns a
    // <table>; inserting it after the section container keeps it inside this
    // section's boundary and does not affect div:nth-of-type() counts.
    if (section.style) {
      const block = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      firstEl.after(block);
    }

    // Section break before every non-first section (content always precedes it).
    if (i > 0) {
      const hr = doc.createElement('hr');
      firstEl.before(hr);
    }
  }
}

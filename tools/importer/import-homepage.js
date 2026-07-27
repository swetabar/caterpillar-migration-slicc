/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroOverlayParser from './parsers/hero-overlay.js';
import carouselNewsParser from './parsers/carousel-news.js';
import columnsPanelsParser from './parsers/columns-panels.js';
import cardsFeatureParser from './parsers/cards-feature.js';
import cardsStatsParser from './parsers/cards-stats.js';
import columnsMediaParser from './parsers/columns-media.js';
import embedSocialParser from './parsers/embed-social.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/allianz-cleanup.js';
import sectionsTransformer from './transformers/allianz-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Allianz corporate homepage with hero stage, three-column news carousel, highlight/columns panels, feature-teaser cards, stat tiles, careers media block, social feed and closing contact CTA',
  urls: [
    'https://www.allianz.com/en.html',
  ],
  blocks: [
    {
      name: 'hero-overlay',
      instances: [
        '#onemarketing-main-wrapper div.stage.container div.c-stage',
        '.stage.container .c-stage',
      ],
    },
    {
      name: 'carousel-news',
      instances: [
        '#onemarketing-main-wrapper div.carousel.container',
        'div.carousel.container',
      ],
    },
    {
      name: 'columns-panels',
      instances: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2)',
      ],
    },
    {
      name: 'cards-feature',
      instances: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3)',
      ],
    },
    {
      name: 'cards-stats',
      instances: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4)',
      ],
    },
    {
      name: 'columns-media',
      instances: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5)',
      ],
    },
    {
      name: 'embed-social',
      instances: [
        '#onemarketing-main-wrapper div.flockler-integration',
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6)',
      ],
    },
  ],
  sections: [
    {
      id: 'A',
      name: 'Hero (stage)',
      selector: [
        '#onemarketing-main-wrapper div.stage.container div.c-stage',
        '.stage.container .c-stage',
      ],
      style: null,
      blocks: ['hero-overlay'],
      defaultContent: [],
    },
    {
      id: 'B',
      name: 'News carousel',
      selector: [
        '#onemarketing-main-wrapper div.carousel.container',
        'div.carousel.container',
      ],
      style: null,
      blocks: ['carousel-news'],
      defaultContent: [],
    },
    {
      id: '2a',
      name: 'Highlight panels + topic buttons',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2)',
      ],
      style: null,
      blocks: ['columns-panels'],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2) .button.parbase',
      ],
    },
    {
      id: '2b',
      name: 'Insights & Specials',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3)',
      ],
      style: 'highlight',
      blocks: ['cards-feature'],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3) .headline',
      ],
    },
    {
      id: '2c',
      name: 'Allianz at a glance (stats)',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4)',
      ],
      style: null,
      blocks: ['cards-stats'],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4) .headline',
      ],
    },
    {
      id: '2d',
      name: 'Careers at Allianz Group',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5)',
      ],
      style: 'highlight',
      blocks: ['columns-media'],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5) .headline',
      ],
    },
    {
      id: '2e',
      name: 'Stay up to date (social feed)',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6)',
      ],
      style: null,
      blocks: ['embed-social'],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6) .headline',
      ],
    },
    {
      id: '2f',
      name: 'Find us in your market (contact CTA)',
      selector: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(7)',
      ],
      style: 'dark',
      blocks: [],
      defaultContent: [
        '#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(7) .c-wrapper.centeraligned',
      ],
    },
  ],
};

// PARSER REGISTRY
const parsers = {
  'hero-overlay': heroOverlayParser,
  'carousel-news': carouselNewsParser,
  'columns-panels': columnsPanelsParser,
  'cards-feature': cardsFeatureParser,
  'cards-stats': cardsStatsParser,
  'columns-media': columnsMediaParser,
  'embed-social': embedSocialParser,
};

// TRANSFORMER REGISTRY - cleanup runs first, then sections (if 2+ sections)
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 * @param {string} hookName - The hook name ('beforeTransform' or 'afterTransform')
 * @param {Element} element - The DOM element to transform (typically document.body or main)
 * @param {Object} payload - The payload containing { document, url, html, params }
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 * @param {Document} document - The DOM document
 * @param {Object} template - The embedded PAGE_TEMPLATE object
 * @returns {Array} Array of block instances found on the page
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  const seen = new Set();

  template.blocks.forEach((blockDef) => {
    // Use the first selector (per block) that matches, so union selectors don't double-match.
    let matched = false;
    blockDef.instances.forEach((selector) => {
      if (matched) return;
      let elements = [];
      try {
        elements = document.querySelectorAll(selector);
      } catch (e) {
        console.warn(`Invalid selector for "${blockDef.name}": ${selector}`);
        return;
      }
      if (elements.length === 0) return;
      elements.forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
      matched = true;
    });
    if (!matched) {
      console.warn(`Block "${blockDef.name}" not found with any selector`);
    }
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

// EXPORT DEFAULT CONFIGURATION
export default {
  transform: (payload) => {
    const {
      document, url, html, params,
    } = payload;

    const main = document.body;

    // 1. beforeTransform (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // Already replaced by earlier parser
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform (final cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, ''),
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};

/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroFullbleedParser from './parsers/hero-fullbleed.js';
import cardsTripParser from './parsers/cards-trip.js';
import cardsFeatureParser from './parsers/cards-feature.js';
import cardsCategoryParser from './parsers/cards-category.js';
import heroPromoParser from './parsers/hero-promo.js';
import cardsDestinationParser from './parsers/cards-destination.js';
import columnsAboutParser from './parsers/columns-about.js';
import carouselLogosParser from './parsers/carousel-logos.js';

// TRANSFORMER IMPORTS
import gctCleanupTransformer from './transformers/gct-cleanup.js';
import gctDmImagesTransformer from './transformers/gct-dm-images.js';

// PARSER REGISTRY
const parsers = {
  'hero-fullbleed': heroFullbleedParser,
  'cards-trip': cardsTripParser,
  'cards-feature': cardsFeatureParser,
  'cards-category': cardsCategoryParser,
  'hero-promo': heroPromoParser,
  'cards-destination': cardsDestinationParser,
  'columns-about': columnsAboutParser,
  'carousel-logos': carouselLogosParser,
};

// TRANSFORMER REGISTRY
// Cleanup runs first; DM-images runs in afterTransform after parsers have
// built their image cells, rewriting Scene7 <img> into carrier anchors.
const transformers = [
  gctCleanupTransformer,
  gctDmImagesTransformer,
];

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'GCT homepage with full-bleed hero, trip tile cards, image CTA promos, rich text intros, hero promo banner, letter/about component, and logo slider',
  urls: [
    'https://www.gct.com/',
  ],
  blocks: [
    {
      name: 'hero-fullbleed',
      instances: ['div[class*="FullBleedHeroImageBlock"]'],
    },
    {
      name: 'cards-trip',
      instances: ['section[class*="TripTileCardsBlock"]'],
    },
    {
      name: 'cards-feature',
      instances: ['div[class*="ColorGridBlock"]'],
    },
    {
      name: 'cards-category',
      instances: ['div[class*="ImageWithContentGridBlock"]'],
    },
    {
      name: 'hero-promo',
      instances: ['div[class*="HeroPromoBlock"]'],
    },
    {
      name: 'cards-destination',
      instances: ['div[class*="DestinationsGridBlock"]'],
    },
    {
      name: 'columns-about',
      instances: ['div[class*="LetterComponentBlock"]'],
    },
    {
      name: 'carousel-logos',
      instances: ['div[class*="LogoSliderBlock"]'],
    },
  ],
};

/**
 * Execute all page transformers for a specific hook
 * @param {string} hookName - 'beforeTransform' or 'afterTransform'
 * @param {Element} element - The DOM element to transform
 * @param {Object} payload - { document, url, html, params }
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

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, params } = payload;

    const main = document.body;

    // 1. beforeTransform transformers (initial cleanup)
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page using embedded template
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block using registered parsers
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return; // Already replaced by earlier parser
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url: payload.url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform transformers (final cleanup + DM image rewrite)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, payload.url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index',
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

/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-overlay.js
  function parse(element, { document }) {
    const bgImage = element.querySelector(
      "picture.c-stage__image, picture.c-image, .c-stage__wrapper > picture, picture"
    );
    const heading = element.querySelector(
      ".headline h1, .headline h2, h1.c-heading, .c-stage__content h1, .c-stage__content h2"
    );
    const subheading = element.querySelector(
      ".c-stage__content p, .headline + p, .c-stage__paragraph-content p"
    );
    const ctaLinks = Array.from(
      element.querySelectorAll(".button.parbase a, a.c-button, .c-stage__content a[href]")
    );
    if (!heading && !bgImage && ctaLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (subheading) contentCell.push(subheading);
    contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-overlay", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-news.js
  function parse2(element, { document }) {
    const slideEls = Array.from(
      element.querySelectorAll(".swiper-slide.c-carousel__three-column__slide")
    );
    const slides = slideEls.length ? slideEls : Array.from(element.querySelectorAll(".c-teaser"));
    if (slides.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    slides.forEach((slide) => {
      const image = slide.querySelector(
        "picture.c-teaser__image, picture.c-image, picture"
      );
      const linkArea = slide.querySelector("a.c-teaser__link-area, a[href]");
      const href = linkArea ? linkArea.getAttribute("href") : null;
      const title = slide.querySelector(
        ".c-carousel__content--teaser h2, h2.c-heading, h2, h3"
      );
      const copyParagraphs = Array.from(
        slide.querySelectorAll(".c-copy p, .c-carousel__text--teaser p")
      );
      const contentCell = [];
      if (title) contentCell.push(title);
      copyParagraphs.forEach((p) => contentCell.push(p));
      if (href) {
        const cta = document.createElement("a");
        cta.setAttribute("href", href);
        cta.textContent = title ? title.textContent.trim() : "Read more";
        contentCell.push(cta);
      }
      if (!image && contentCell.length === 0) return;
      cells.push([image || "", contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-news", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-panels.js
  function parse3(element, { document }) {
    const grid = element.querySelector(".multi-column-grid");
    const row = grid ? grid.querySelector(".l-grid__row") : element.querySelector(".l-grid__row");
    if (!row) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const columns = Array.from(row.querySelectorAll(":scope > .column"));
    const rowCells = [];
    columns.forEach((col) => {
      const cellContent = [];
      col.querySelectorAll(".headline h1, .headline h2, .headline h3, .headline h4").forEach((h) => {
        cellContent.push(h);
      });
      col.querySelectorAll(".text .c-copy, .text > div.c-copy").forEach((copy) => {
        cellContent.push(copy);
      });
      col.querySelectorAll(".link a[href], .button.parbase a[href]").forEach((a) => {
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim() || a.getAttribute("href");
        cellContent.push(link);
      });
      const iframe = col.querySelector("iframe[src]");
      if (iframe) {
        const embedLink = document.createElement("a");
        const src = iframe.getAttribute("src");
        embedLink.setAttribute("href", src);
        embedLink.textContent = iframe.getAttribute("title") || src;
        cellContent.push(embedLink);
      }
      rowCells.push(cellContent.length ? cellContent : "");
    });
    if (rowCells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [rowCells];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-panels", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-feature.js
  function parse4(element, { document }) {
    const allRows = Array.from(element.querySelectorAll(".l-grid__row"));
    const cardRows = allRows.filter(
      (row) => row.querySelector(":scope > .column.multi-grid-columnLayout-margin")
    );
    if (cardRows.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cardRows.forEach((row) => {
      const cols = Array.from(
        row.querySelectorAll(":scope > .column.multi-grid-columnLayout-margin")
      );
      const imageCol = cols.find((c) => c.querySelector("picture"));
      const textCol = cols.find((c) => c.querySelector(".headline h1, .headline h2, .headline h3, .headline h4")) || cols.find((c) => c !== imageCol);
      const image = imageCol ? imageCol.querySelector("picture") : null;
      const contentCell = [];
      if (textCol) {
        const heading = textCol.querySelector(
          ".headline h1, .headline h2, .headline h3, .headline h4"
        );
        if (heading) contentCell.push(heading);
        const copy = textCol.querySelector(".text .c-copy, .text > div.c-copy");
        if (copy) contentCell.push(copy);
        textCol.querySelectorAll(".link a[href]").forEach((a) => {
          const label = a.querySelector(".c-link__text");
          const link = document.createElement("a");
          link.setAttribute("href", a.getAttribute("href"));
          link.textContent = (label ? label.textContent : a.textContent).trim();
          contentCell.push(link);
        });
      }
      if (!image && contentCell.length === 0) return;
      cells.push([image || "", contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-stats.js
  function parse5(element, { document }) {
    const statColumns = Array.from(
      element.querySelectorAll(".column.multi-grid-columnLayout-margin")
    ).filter((col) => col.querySelector(":scope > .statistics"));
    if (statColumns.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    statColumns.forEach((col) => {
      const contentCell = [];
      const statValue = col.querySelector(":scope > .statistics .statistic");
      if (statValue && statValue.textContent.trim()) {
        const h = document.createElement("h3");
        h.textContent = statValue.textContent.trim();
        contentCell.push(h);
      }
      const texts = Array.from(col.querySelectorAll(":scope > .text"));
      texts.forEach((textBlock) => {
        const copy = textBlock.querySelector(".c-copy");
        if (copy && copy.textContent.trim()) {
          contentCell.push(copy);
        }
      });
      if (contentCell.length === 0) return;
      cells.push([contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-stats", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  function parse6(element, { document }) {
    const cols = Array.from(
      element.querySelectorAll(".column.multi-grid-columnLayout-margin")
    );
    if (cols.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const imageCol = cols.find((c) => c.querySelector("picture"));
    const contentCol = cols.find(
      (c) => c.querySelector(".headline h1, .headline h2, .headline h3, .headline h4, .text, .button")
    ) || cols.find((c) => c !== imageCol);
    const image = imageCol ? imageCol.querySelector("picture") : null;
    const contentCell = [];
    if (contentCol) {
      const heading = contentCol.querySelector(
        ".headline h1, .headline h2, .headline h3, .headline h4"
      );
      if (heading) contentCell.push(heading);
      contentCol.querySelectorAll(".text .c-copy, .text > div.c-copy").forEach((copy) => {
        contentCell.push(copy);
      });
      contentCol.querySelectorAll(".button.parbase a[href]").forEach((a) => {
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim() || a.getAttribute("href");
        contentCell.push(link);
      });
    }
    if (!image && contentCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[image || "", contentCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-media", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/embed-social.js
  function parse7(element, { document }) {
    let embedUrl = null;
    const flocklerEmbed = element.querySelector('[id^="flockler-embed-"]');
    if (flocklerEmbed) {
      const embedId = flocklerEmbed.id.replace(/^flockler-embed-/, "").trim();
      if (embedId) {
        embedUrl = `https://plugins.flockler.com/embed/${embedId}`;
      }
    }
    if (!embedUrl) {
      const iframe = element.querySelector("iframe[src]");
      if (iframe) embedUrl = iframe.getAttribute("src");
    }
    if (!embedUrl) {
      const scriptEl = element.querySelector('script[src*="flockler"], script[src*="embed"]');
      if (scriptEl) embedUrl = scriptEl.getAttribute("src");
    }
    if (!embedUrl) {
      const feedLink = element.querySelector('a[href*="flockler.com"]');
      if (feedLink) embedUrl = feedLink.getAttribute("href");
    }
    if (!embedUrl) {
      element.replaceWith(...element.childNodes);
      return;
    }
    if (embedUrl.startsWith("//")) embedUrl = `https:${embedUrl}`;
    const link = document.createElement("a");
    link.setAttribute("href", embedUrl);
    link.textContent = embedUrl;
    const cells = [[link]];
    const block = WebImporter.Blocks.createBlock(document, { name: "embed-social", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/allianz-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#overlay",
        // page-shell dim overlay (cleaned.html line 2)
        "#onetrust-consent-sdk"
        // OneTrust cookie consent SDK (line 2843)
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        // Global header ("rc2"): the <header> element plus its parsys wrapper.
        "div.header_container",
        "header.c-header",
        // Global search (part of the header shell).
        "#onemarketing-search-opener",
        ".c-searchbar",
        ".c-skip-link",
        // Global footer ("rc5").
        "footer#onemarketing-footer-wrapper",
        // Non-authorable leftovers / head-level elements.
        "link",
        "noscript"
      ]);
    }
  }

  // tools/importer/transformers/allianz-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function findSectionFirstElement(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const sel = selectors[i];
      if (!sel) continue;
      const el = root.querySelector(sel);
      if (el) return el;
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    if (hookName !== TransformHook2.beforeTransform) return;
    const template = payload && payload.template;
    const sections = template && template.sections;
    if (!Array.isArray(sections) || sections.length < 2) return;
    const doc = element.ownerDocument;
    const resolved = sections.map((section) => ({
      section,
      firstEl: findSectionFirstElement(element, section)
    }));
    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, firstEl } = resolved[i];
      if (!firstEl) {
        console.warn("Section transformer: no element matched for section", section.id || section.name);
        continue;
      }
      if (section.style) {
        const block = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        firstEl.after(block);
      }
      if (i > 0) {
        const hr = doc.createElement("hr");
        firstEl.before(hr);
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Allianz corporate homepage with hero stage, three-column news carousel, highlight/columns panels, feature-teaser cards, stat tiles, careers media block, social feed and closing contact CTA",
    urls: [
      "https://www.allianz.com/en.html"
    ],
    blocks: [
      {
        name: "hero-overlay",
        instances: [
          "#onemarketing-main-wrapper div.stage.container div.c-stage",
          ".stage.container .c-stage"
        ]
      },
      {
        name: "carousel-news",
        instances: [
          "#onemarketing-main-wrapper div.carousel.container",
          "div.carousel.container"
        ]
      },
      {
        name: "columns-panels",
        instances: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2)"
        ]
      },
      {
        name: "cards-feature",
        instances: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3)"
        ]
      },
      {
        name: "cards-stats",
        instances: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4)"
        ]
      },
      {
        name: "columns-media",
        instances: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5)"
        ]
      },
      {
        name: "embed-social",
        instances: [
          "#onemarketing-main-wrapper div.flockler-integration",
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6)"
        ]
      }
    ],
    sections: [
      {
        id: "A",
        name: "Hero (stage)",
        selector: [
          "#onemarketing-main-wrapper div.stage.container div.c-stage",
          ".stage.container .c-stage"
        ],
        style: null,
        blocks: ["hero-overlay"],
        defaultContent: []
      },
      {
        id: "B",
        name: "News carousel",
        selector: [
          "#onemarketing-main-wrapper div.carousel.container",
          "div.carousel.container"
        ],
        style: null,
        blocks: ["carousel-news"],
        defaultContent: []
      },
      {
        id: "2a",
        name: "Highlight panels + topic buttons",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2)"
        ],
        style: null,
        blocks: ["columns-panels"],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(2) .button.parbase"
        ]
      },
      {
        id: "2b",
        name: "Insights & Specials",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3)"
        ],
        style: "highlight",
        blocks: ["cards-feature"],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(3) .headline"
        ]
      },
      {
        id: "2c",
        name: "Allianz at a glance (stats)",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4)"
        ],
        style: null,
        blocks: ["cards-stats"],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(4) .headline"
        ]
      },
      {
        id: "2d",
        name: "Careers at Allianz Group",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5)"
        ],
        style: "highlight",
        blocks: ["columns-media"],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(5) .headline"
        ]
      },
      {
        id: "2e",
        name: "Stay up to date (social feed)",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6)"
        ],
        style: null,
        blocks: ["embed-social"],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(6) .headline"
        ]
      },
      {
        id: "2f",
        name: "Find us in your market (contact CTA)",
        selector: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(7)"
        ],
        style: "dark",
        blocks: [],
        defaultContent: [
          "#onemarketing-main-wrapper > div.parsys > div.wrapper.container:nth-of-type(7) .c-wrapper.centeraligned"
        ]
      }
    ]
  };
  var parsers = {
    "hero-overlay": parse,
    "carousel-news": parse2,
    "columns-panels": parse3,
    "cards-feature": parse4,
    "cards-stats": parse5,
    "columns-media": parse6,
    "embed-social": parse7
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    const seen = /* @__PURE__ */ new Set();
    template.blocks.forEach((blockDef) => {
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
            section: blockDef.section || null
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
  var import_homepage_default = {
    transform: (payload) => {
      const {
        document,
        url,
        html,
        params
      } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();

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

  // tools/importer/parsers/hero-fullbleed.js
  function parse(element, { document }) {
    const link = element.querySelector("a[href]");
    const bgImage = element.querySelector("picture, img");
    const overlay = element.querySelector('.absolute, [class*="inset-0"]');
    const headings = overlay ? Array.from(overlay.querySelectorAll("h1, h2, h3, h4, h5, h6")) : [];
    const paragraphs = overlay ? Array.from(overlay.querySelectorAll("p")) : [];
    if (!bgImage && !link && headings.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (link && (link.contains(bgImage) || !bgImage)) {
      cells.push([link]);
    } else if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    contentCell.push(...headings);
    contentCell.push(...paragraphs);
    if (link && bgImage && !link.contains(bgImage)) {
      contentCell.push(link);
    }
    if (contentCell.length > 0) {
      cells.push([contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-fullbleed", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-trip.js
  function parse2(element, { document }) {
    let cards = Array.from(element.querySelectorAll(".group"));
    if (cards.length === 0) {
      cards = Array.from(element.querySelectorAll('[class*="basis-"] > div'));
    }
    const cells = [];
    cards.forEach((card) => {
      let image = card.querySelector(".aspect-video img, picture, img");
      if (image && image.tagName === "IMG" && (image.getAttribute("src") || "").startsWith("data:")) {
        image = card.querySelector('img:not([src^="data:"]), picture');
      }
      const textContent = [];
      const overline = card.querySelector('p.ds-overline-m, [class*="overline"]');
      const heading = card.querySelector("h1, h2, h3, h4, h5, h6");
      if (overline) textContent.push(overline);
      if (heading) textContent.push(heading);
      const reviewCount = card.querySelector("span.ds-body-m");
      if (reviewCount) {
        const p = document.createElement("p");
        p.textContent = reviewCount.textContent.trim();
        textContent.push(p);
      }
      const otherParagraphs = Array.from(card.querySelectorAll("p")).filter(
        (p) => p !== overline && !p.classList.contains("ds-overline-m")
      );
      textContent.push(...otherParagraphs);
      if (!image && textContent.length === 0) return;
      cells.push([
        image ? [image] : "",
        textContent
      ]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-trip", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-feature.js
  function parse3(element, { document }) {
    let cards = Array.from(element.querySelectorAll(".opti-content-area-item"));
    if (cards.length === 0) {
      cards = Array.from(element.querySelectorAll('article, [class*="grid"] > div'));
    }
    const cells = [];
    cards.forEach((card) => {
      const article = card.querySelector("article") || card;
      const heading = article.querySelector("h1, h2, h3, h4, h5, h6");
      const paragraphs = Array.from(article.querySelectorAll("p"));
      const textContent = [];
      if (heading) textContent.push(heading);
      textContent.push(...paragraphs);
      if (textContent.length === 0) return;
      cells.push([textContent]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-category.js
  function parse4(element, { document }) {
    let cards = Array.from(element.querySelectorAll(".opti-content-area-item"));
    if (cards.length === 0) {
      cards = Array.from(element.querySelectorAll('[class*="ImageWithContentBlock"], [class*="grid"] > div'));
    }
    const cells = [];
    cards.forEach((card) => {
      const image = card.querySelector('picture, img:not([src^="data:"])');
      const heading = card.querySelector("h1, h2, h3, h4, h5, h6");
      const paragraphs = Array.from(card.querySelectorAll("p"));
      const textContent = [];
      if (heading) textContent.push(heading);
      textContent.push(...paragraphs);
      if (!image && textContent.length === 0) return;
      cells.push([
        image ? [image] : "",
        textContent
      ]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-category", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-promo.js
  function parse5(element, { document }) {
    const bgImage = element.querySelector("picture, img");
    const overlay = element.querySelector('.absolute.inset-0, [class*="inset-0"]');
    const scope = overlay || element;
    const heading = scope.querySelector("h1, h2, h3, h4, h5, h6");
    const paragraphs = Array.from(scope.querySelectorAll("p"));
    const ctaLinks = Array.from(scope.querySelectorAll("a[href]"));
    if (!bgImage && !heading && paragraphs.length === 0 && ctaLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    contentCell.push(...paragraphs);
    contentCell.push(...ctaLinks);
    if (contentCell.length > 0) {
      cells.push([contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-destination.js
  function parse6(element, { document }) {
    const grid = element.querySelector('[id="destinations"], [class*="grid"]') || element;
    let tiles = Array.from(element.querySelectorAll(".opti-content-area-item"));
    if (tiles.length === 0) {
      tiles = Array.from(grid.children);
    }
    const cells = [];
    tiles.forEach((tile) => {
      const image = tile.querySelector('picture, img:not([src^="data:"])');
      const heading = tile.querySelector("h1, h2, h3, h4, h5, h6");
      const paragraphs = Array.from(tile.querySelectorAll("p"));
      const textContent = [];
      if (heading) textContent.push(heading);
      textContent.push(...paragraphs);
      if (!image && textContent.length === 0) return;
      cells.push([
        image ? [image] : "",
        textContent
      ]);
    });
    const blockCta = Array.from(element.querySelectorAll(":scope > a[href], :scope > * > a[href]")).find((a) => !a.closest(".opti-content-area-item"));
    if (blockCta) {
      const decorativeIcon = blockCta.querySelector('img[src^="data:"]');
      if (decorativeIcon) decorativeIcon.remove();
      cells.push(["", [blockCta]]);
    }
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-destination", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-about.js
  function parse7(element, { document }) {
    const image = element.querySelector('picture, img:not([src^="data:"])');
    const richText = element.querySelector(".richtext-content") || element.querySelector('[class*="richtext"]');
    const textContent = [];
    if (richText) {
      Array.from(richText.children).forEach((child) => {
        const isEmptySpacer = child.tagName === "P" && child.textContent.replace(/ /g, "").trim() === "" && !child.querySelector("a, img, picture");
        if (!isEmptySpacer) textContent.push(child);
      });
    } else {
      const nodes = Array.from(element.querySelectorAll("h1, h2, h3, h4, h5, h6, p")).filter((n) => !n.closest("picture"));
      textContent.push(...nodes);
    }
    if (!image && textContent.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[
      image ? [image] : "",
      textContent.length > 0 ? textContent : ""
    ]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-about", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-logos.js
  function parse8(element, { document }) {
    const heading = element.querySelector("h1, h2, h3, h4, h5, h6");
    const introCta = Array.from(element.querySelectorAll("a[href]")).find(
      (a) => a.textContent.trim().length > 0
    );
    let slides = Array.from(element.querySelectorAll('[class*="basis-"]'));
    slides = slides.filter((s) => s.querySelector('picture, img:not([src^="data:"])'));
    const seen = /* @__PURE__ */ new Set();
    const uniqueImages = [];
    const collect = (root) => Array.from(root.querySelectorAll('img:not([src^="data:"])'));
    const sourceImages = slides.length > 0 ? slides.flatMap((s) => collect(s)) : collect(element);
    sourceImages.forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (!src || seen.has(src)) return;
      seen.add(src);
      uniqueImages.push(img.closest("picture") || img);
    });
    if (uniqueImages.length === 0 && !heading) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    uniqueImages.forEach((image, index) => {
      if (index === 0 && (heading || introCta)) {
        const textContent = [];
        if (heading) textContent.push(heading);
        if (introCta) textContent.push(introCta);
        cells.push([[image], textContent]);
      } else {
        cells.push([[image]]);
      }
    });
    if (uniqueImages.length === 0 && heading) {
      const textContent = [heading];
      if (introCta) textContent.push(introCta);
      cells.push([textContent]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-logos", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/gct-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      const body = element.ownerDocument && element.ownerDocument.body;
      if (body) {
        body.removeAttribute("data-scroll-locked");
        if (body.style && body.style.pointerEvents === "none") {
          body.style.removeProperty("pointer-events");
        }
      }
      WebImporter.DOMUtils.remove(element, [
        "#WebPop",
        "textarea#g-recaptcha-response",
        ".g-recaptcha-response",
        ".g-recaptcha-bubble-arrow"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header",
        "nav",
        "footer"
      ]);
      element.querySelectorAll("div.fixed.bottom-0.left-0.right-0.z-50").forEach((el) => el.remove());
      WebImporter.DOMUtils.remove(element, [
        "#page-analytics",
        "#analytics-user-status",
        "#analytics-feature-flags"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "next-route-announcer",
        "iframe",
        "script",
        "style",
        "link",
        "noscript",
        "source"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("onclick");
        el.removeAttribute("data-scroll-locked");
        el.removeAttribute("data-state");
      });
    }
  }

  // tools/importer/transformers/gct-dm-images.js
  function detectDynamicMediaUrl(urlStr) {
    let u;
    try {
      u = new URL(urlStr, "https://x/");
    } catch (e) {
      return false;
    }
    if (u.pathname.startsWith("/is/image/")) {
      return "scene7";
    }
    if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(u.hostname) && u.pathname.startsWith("/adobe/assets/urn:")) {
      return "dm-openapi";
    }
    return false;
  }
  var LINKED_DM_INLINE_WRAPPER_TAGS = /* @__PURE__ */ new Set(["PICTURE"]);
  var LINKED_DM_WRAPPER_SIBLING_TAGS = /* @__PURE__ */ new Set(["SOURCE"]);
  function findLinkedDmCarrier(img) {
    if (!img || !img.parentElement) return null;
    let node = img;
    let parent = img.parentElement;
    while (parent && LINKED_DM_INLINE_WRAPPER_TAGS.has(parent.tagName)) {
      let foundNode = false;
      for (const child of parent.children) {
        if (child === node) {
          foundNode = true;
        } else if (!LINKED_DM_WRAPPER_SIBLING_TAGS.has(child.tagName)) {
          return null;
        }
      }
      if (!foundNode) return null;
      node = parent;
      parent = parent.parentElement;
    }
    if (!parent || parent.tagName !== "A") return null;
    if (parent.children.length !== 1 || parent.children[0] !== node) return null;
    if (parent.textContent.trim() !== "") return null;
    return parent;
  }
  var EMPTY_ALT_SENTINEL = "Image without alt text";
  function altToLinkText(alt) {
    return alt || EMPTY_ALT_SENTINEL;
  }
  function transform2(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const doc = element.ownerDocument;
    element.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (!detectDynamicMediaUrl(src)) return;
      const alt = img.getAttribute("alt") || "";
      const linkedAnchor = findLinkedDmCarrier(img);
      if (linkedAnchor) {
        linkedAnchor.setAttribute("title", src);
        linkedAnchor.textContent = altToLinkText(alt);
        return;
      }
      const parent = img.parentElement;
      if (parent && parent.tagName === "A") {
        console.warn("DM image inside mixed-content anchor, skipped:", src);
        return;
      }
      const a = doc.createElement("a");
      a.href = src;
      a.textContent = altToLinkText(alt);
      img.replaceWith(a);
    });
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-fullbleed": parse,
    "cards-trip": parse2,
    "cards-feature": parse3,
    "cards-category": parse4,
    "hero-promo": parse5,
    "cards-destination": parse6,
    "columns-about": parse7,
    "carousel-logos": parse8
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "GCT homepage with full-bleed hero, trip tile cards, image CTA promos, rich text intros, hero promo banner, letter/about component, and logo slider",
    urls: [
      "https://www.gct.com/"
    ],
    blocks: [
      {
        name: "hero-fullbleed",
        instances: ['div[class*="FullBleedHeroImageBlock"]']
      },
      {
        name: "cards-trip",
        instances: ['section[class*="TripTileCardsBlock"]']
      },
      {
        name: "cards-feature",
        instances: ['div[class*="ColorGridBlock"]']
      },
      {
        name: "cards-category",
        instances: ['div[class*="ImageWithContentGridBlock"]']
      },
      {
        name: "hero-promo",
        instances: ['div[class*="HeroPromoBlock"]']
      },
      {
        name: "cards-destination",
        instances: ['div[class*="DestinationsGridBlock"]']
      },
      {
        name: "columns-about",
        instances: ['div[class*="LetterComponentBlock"]']
      },
      {
        name: "carousel-logos",
        instances: ['div[class*="LogoSliderBlock"]']
      }
    ]
  };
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, payload.url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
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

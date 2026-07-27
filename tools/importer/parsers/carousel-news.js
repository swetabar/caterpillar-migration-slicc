/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-news
 * Base block: carousel
 * Source: https://www.allianz.com/en.html (div.carousel.container)
 * Generated: 2026-07-27
 *
 * Library structure (2 columns, N rows):
 *   Row 1: block name
 *   Each slide row: [image] | [title (heading) + description + CTA link]
 */
export default function parse(element, { document }) {
  // Each slide is a swiper-slide holding a c-teaser. Validated against source.
  const slideEls = Array.from(
    element.querySelectorAll('.swiper-slide.c-carousel__three-column__slide'),
  );
  // Fallback: if the swiper markup differs, use any teaser directly.
  const slides = slideEls.length
    ? slideEls
    : Array.from(element.querySelectorAll('.c-teaser'));

  // Empty-block guard.
  if (slides.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  slides.forEach((slide) => {
    // Cell 1: slide image (mandatory).
    const image = slide.querySelector(
      'picture.c-teaser__image, picture.c-image, picture',
    );

    // The whole teaser links to the article; capture its href for the CTA.
    const linkArea = slide.querySelector('a.c-teaser__link-area, a[href]');
    const href = linkArea ? linkArea.getAttribute('href') : null;

    // Cell 2 content: title (heading), date + description paragraphs, CTA link.
    const title = slide.querySelector(
      '.c-carousel__content--teaser h2, h2.c-heading, h2, h3',
    );
    const copyParagraphs = Array.from(
      slide.querySelectorAll('.c-copy p, .c-carousel__text--teaser p'),
    );

    const contentCell = [];
    if (title) contentCell.push(title);
    copyParagraphs.forEach((p) => contentCell.push(p));

    // CTA: create a link element preserving the article URL.
    if (href) {
      const cta = document.createElement('a');
      cta.setAttribute('href', href);
      // Use the title text as the link label when available, else a generic label.
      cta.textContent = title ? title.textContent.trim() : 'Read more';
      contentCell.push(cta);
    }

    // Skip empty slides (neither image nor content).
    if (!image && contentCell.length === 0) return;

    cells.push([image || '', contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-news', cells });
  element.replaceWith(block);
}

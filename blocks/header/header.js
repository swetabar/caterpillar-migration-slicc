// Allianz header/navigation block.
// Content-first: all copy, links, and images live in /content/nav.plain.html.
// This module fetches that fragment, reads its DOM, and builds the interactive
// header (metabar with locale country grid, two-level megamenu, search).

/**
 * Fetch the nav fragment. Localhost/aem up serves /content/nav.plain.html;
 * DA/EDS production serves ${navPath}.plain.html.
 * @param {string} navPath nav doc path without the .plain.html suffix
 * @returns {Promise<Document|null>}
 */
async function fetchNav(navPath) {
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) {
    resp = await fetch(`${navPath}.plain.html`);
  }
  if (!resp.ok) return null;
  const html = await resp.text();
  return new DOMParser().parseFromString(html, 'text/html');
}

/**
 * Close all open megamenu panels and the locale/search overlays.
 * @param {Element} nav
 */
function closeAll(nav) {
  nav.querySelectorAll('.nav-item-is-open').forEach((li) => li.classList.remove('nav-item-is-open'));
  const locale = nav.querySelector('.nav-locale');
  if (locale) locale.classList.remove('nav-locale-is-open');
  const search = nav.querySelector('.nav-search');
  if (search) search.classList.remove('nav-search-is-open');
}

/**
 * Build the brand/logo element from the fragment's first section.
 * @param {Element} section
 * @returns {Element}
 */
function buildBrand(section) {
  const brand = document.createElement('div');
  brand.className = 'nav-brand';
  const link = section.querySelector('a');
  if (link) {
    const a = document.createElement('a');
    a.href = link.getAttribute('href') || '/';
    a.setAttribute('aria-label', 'Allianz home');
    const img = link.querySelector('img');
    if (img) {
      const i = document.createElement('img');
      i.src = img.getAttribute('src');
      i.alt = img.getAttribute('alt') || 'Allianz';
      i.loading = 'eager';
      a.append(i);
    }
    brand.append(a);
  }
  return brand;
}

/**
 * Build the two-level megamenu from the fragment's navigation list.
 * Structure: <ul><li>top<ul><li>group<ul><li>link</li></ul></li></ul></li></ul>
 * @param {Element} listRoot the top-level <ul> from the nav section
 * @param {Element} nav the nav container (for close handling)
 * @returns {Element}
 */
function buildMainNav(listRoot, nav) {
  const wrapper = document.createElement('nav');
  wrapper.className = 'nav-main';
  wrapper.setAttribute('aria-label', 'Main navigation');
  const topList = document.createElement('ul');
  topList.className = 'nav-list';

  [...listRoot.children].forEach((topLi) => {
    const topLink = topLi.querySelector(':scope > a');
    if (!topLink) return;
    const item = document.createElement('li');
    item.className = 'nav-item';

    const trigger = document.createElement('a');
    trigger.className = 'nav-item-link';
    trigger.href = topLink.getAttribute('href') || '#';
    trigger.textContent = topLink.textContent.trim();

    const groups = topLi.querySelector(':scope > ul');
    if (groups && groups.children.length) {
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      const caret = document.createElement('span');
      caret.className = 'nav-caret';
      caret.setAttribute('aria-hidden', 'true');
      trigger.append(caret);
      item.append(trigger);

      // Level-2 panel
      const panel = document.createElement('div');
      panel.className = 'nav-panel';
      const grid = document.createElement('div');
      grid.className = 'nav-panel-grid';
      [...groups.children].forEach((groupLi) => {
        const groupLink = groupLi.querySelector(':scope > a');
        const col = document.createElement('div');
        col.className = 'nav-group';
        if (groupLink) {
          const gh = document.createElement('a');
          gh.className = 'nav-group-title';
          gh.href = groupLink.getAttribute('href') || '#';
          gh.textContent = groupLink.textContent.trim();
          col.append(gh);
        }
        const links = groupLi.querySelector(':scope > ul');
        if (links) {
          const ul = document.createElement('ul');
          ul.className = 'nav-group-list';
          [...links.children].forEach((linkLi) => {
            const a = linkLi.querySelector('a');
            if (!a) return;
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = a.getAttribute('href') || '#';
            link.textContent = a.textContent.trim();
            li.append(link);
            ul.append(li);
          });
          col.append(ul);
        }
        grid.append(col);
      });
      panel.append(grid);
      item.append(panel);

      // Desktop hover
      item.addEventListener('mouseenter', () => {
        if (window.matchMedia('(min-width: 900px)').matches) {
          closeAll(nav);
          item.classList.add('nav-item-is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
      item.addEventListener('mouseleave', () => {
        if (window.matchMedia('(min-width: 900px)').matches) {
          item.classList.remove('nav-item-is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
      // Mobile / keyboard: click toggles the panel
      trigger.addEventListener('click', (e) => {
        if (!window.matchMedia('(min-width: 900px)').matches) {
          e.preventDefault();
          const isOpen = item.classList.contains('nav-item-is-open');
          closeAll(nav);
          if (!isOpen) {
            item.classList.add('nav-item-is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        }
      });
    } else {
      item.append(trigger);
    }

    topList.append(item);
  });

  wrapper.append(topList);
  return wrapper;
}

/**
 * Build the search control (icon opener + input form). Built in JS per the
 * nav.plain.html contract (no form controls in the fragment).
 * @param {Element} nav
 * @returns {Element}
 */
function buildSearch(nav) {
  const search = document.createElement('div');
  search.className = 'nav-search';

  const opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'nav-search-opener';
  opener.setAttribute('aria-label', 'Open search');
  opener.setAttribute('aria-expanded', 'false');

  const form = document.createElement('form');
  form.className = 'nav-search-form';
  form.setAttribute('role', 'search');
  form.action = '/en/search.html';

  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.className = 'nav-search-input';
  input.setAttribute('aria-label', 'Search');

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'nav-search-submit';
  submit.setAttribute('aria-label', 'Search');

  form.append(input, submit);

  opener.addEventListener('click', () => {
    const isOpen = search.classList.contains('nav-search-is-open');
    closeAll(nav);
    if (!isOpen) {
      search.classList.add('nav-search-is-open');
      opener.setAttribute('aria-expanded', 'true');
      input.focus();
    }
  });

  search.append(opener, form);
  return search;
}

/**
 * Build the locale (Products & Services) country-grid selector from the
 * fragment's last section.
 * @param {Element} section
 * @param {Element} nav
 * @returns {Element}
 */
function buildLocale(section, nav) {
  const locale = document.createElement('div');
  locale.className = 'nav-locale';

  const paras = section.querySelectorAll(':scope > p');
  const triggerLabel = paras[0] ? paras[0].textContent.trim() : 'Products & Services';
  const headline = paras[1] ? paras[1].textContent.trim() : '';
  const subline = paras[2] ? paras[2].textContent.trim() : '';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-locale-toggle';
  toggle.setAttribute('aria-haspopup', 'true');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = triggerLabel;
  const caret = document.createElement('span');
  caret.className = 'nav-caret';
  caret.setAttribute('aria-hidden', 'true');
  toggle.append(caret);

  const panel = document.createElement('div');
  panel.className = 'nav-locale-panel';
  if (headline) {
    const h = document.createElement('p');
    h.className = 'nav-locale-headline';
    h.textContent = headline;
    panel.append(h);
  }
  if (subline) {
    const s = document.createElement('p');
    s.className = 'nav-locale-subline';
    s.textContent = subline;
    panel.append(s);
  }

  const sourceList = section.querySelector('ul');
  const grid = document.createElement('ul');
  grid.className = 'nav-locale-grid';
  if (sourceList) {
    [...sourceList.children].forEach((li) => {
      const item = document.createElement('li');
      const img = li.querySelector('img');
      if (img) {
        const flag = document.createElement('img');
        flag.src = img.getAttribute('src');
        flag.alt = img.getAttribute('alt') || '';
        flag.loading = 'lazy';
        item.append(flag);
      }
      const name = document.createElement('span');
      name.textContent = li.textContent.trim();
      item.append(name);
      grid.append(item);
    });
  }
  panel.append(grid);

  toggle.addEventListener('click', () => {
    const isOpen = locale.classList.contains('nav-locale-is-open');
    closeAll(nav);
    if (!isOpen) {
      locale.classList.add('nav-locale-is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });

  locale.append(toggle, panel);
  return locale;
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = block.closest('header')?.dataset?.navPath;
  const navPath = navMeta || '/content/nav';
  const doc = await fetchNav(navPath);
  block.textContent = '';
  if (!doc) return;

  const sections = [...doc.body.children].filter((el) => el.tagName === 'DIV');
  const brandSection = sections[0];
  const navSection = sections[1];
  const localeSection = sections[3] || sections[sections.length - 1];

  const nav = document.createElement('div');
  nav.className = 'nav';

  // Hamburger (mobile)
  const hamburger = document.createElement('button');
  hamburger.type = 'button';
  hamburger.className = 'nav-hamburger';
  hamburger.setAttribute('aria-label', 'Open navigation menu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.innerHTML = '<span class="nav-hamburger-icon"></span>';

  // Metabar (top row): logo + locale selector
  const metabar = document.createElement('div');
  metabar.className = 'nav-metabar';
  if (brandSection) metabar.append(buildBrand(brandSection));
  if (localeSection) metabar.append(buildLocale(localeSection, nav));

  // Main row: logo (mobile) + main nav + search
  const mainRow = document.createElement('div');
  mainRow.className = 'nav-mainrow';
  const listRoot = navSection ? navSection.querySelector('ul') : null;
  if (listRoot) mainRow.append(buildMainNav(listRoot, nav));
  mainRow.append(buildSearch(nav));

  nav.append(hamburger, metabar, mainRow);
  block.append(nav);

  // Hamburger toggle (mobile)
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-is-open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('nav-open-lock', isOpen);
    if (!isOpen) closeAll(nav);
  });

  // Close panels on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) closeAll(nav);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll(nav);
  });

  // Viewport resize handling: reset mobile state when crossing to desktop
  const desktopMq = window.matchMedia('(min-width: 900px)');
  const handleViewport = () => {
    if (desktopMq.matches) {
      nav.classList.remove('nav-is-open');
      document.body.classList.remove('nav-open-lock');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
      closeAll(nav);
    } else {
      closeAll(nav);
    }
  };
  desktopMq.addEventListener('change', handleViewport);
}

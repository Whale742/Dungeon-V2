/* Dungeon Abyss 2.0 — Lightweight Dark-Fantasy GUI SVG Icon Registry
   Used inside Circular Icon Buttons (.abyss-ui-icon-btn) and Menu Cards.
   All icons inherit `currentColor` (antique bronze / pale gold). */
(() => {
  'use strict';

  const ICON_PATHS = {
    // Collapse / Expand: single chevron; rotate 180deg via CSS for opposite state
    'chevron-up': '<path d="M4.5 14.5L12 7L19.5 14.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 16.5L12 14L14.5 16.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>',
    'chevron-down': '<path d="M4.5 9.5L12 17L19.5 9.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 7.5L12 10L14.5 7.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>',
    'back': '<path d="M11 6L5 12L11 18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 12H19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M15.5 9L19 12L15.5 15" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>',
    'home': '<path d="M3.8 11.4L12 4.4L20.2 11.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10.2V19.2H17.8V10.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M10.2 19.2V14.4C10.2 13.4 11 12.6 12 12.6C13 12.6 13.8 13.4 13.8 14.4V19.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    'live2d-on': '<path d="M12 4.2L13.7 9.3L18.8 11L13.7 12.7L12 17.8L10.3 12.7L5.2 11L10.3 9.3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17.8 4.8L18.4 6.6L20.2 7.2L18.4 7.8L17.8 9.6L17.2 7.8L15.4 7.2L17.2 6.6Z" fill="currentColor"/><path d="M5.4 16.2C6.8 18.2 9.2 19.4 12 19.4C14.8 19.4 17.2 18.2 18.6 16.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>',
    'live2d-off': '<path d="M12 4.8L13.5 9.5L18.2 11L13.5 12.5L12 17.2L10.5 12.5L5.8 11L10.5 9.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" opacity="0.52"/><path d="M4.8 19.2L19.2 4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    'scroll': '<path d="M7 5.2H17.5C18.6 5.2 19.5 6.1 19.5 7.2C19.5 8.3 18.6 9.2 17.5 9.2H16.5V16.8C16.5 18 15.5 19 14.3 19H6.5C5.4 19 4.5 18.1 4.5 17C4.5 15.9 5.4 15 6.5 15H7.5V7.2C7.5 6.1 6.6 5.2 5.5 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 9.5H14M10 12.5H13.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>',
    'settings': '<circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 3.2V5.6M12 18.4V20.8M3.2 12H5.6M18.4 12H20.8M5.8 5.8L7.5 7.5M16.5 16.5L18.2 18.2M18.2 5.8L16.5 7.5M7.5 16.5L5.8 18.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.4 2.4" opacity="0.6"/>',
    'volume-on': '<path d="M4.5 9.5H8L13 5.5V18.5L8 14.5H4.5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M16 9.2C17.2 10.4 17.2 13.6 16 14.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M18.4 6.8C20.8 9.2 20.8 14.8 18.4 17.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>',
    'volume-off': '<path d="M4.5 9.5H8L13 5.5V18.5L8 14.5H4.5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M16 9.2L20.2 14.8M20.2 9.2L16 14.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    'fullscreen': '<path d="M4.5 9V4.5H9M15 4.5H19.5V9M19.5 15V19.5H15M9 19.5H4.5V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    'fullscreen-exit': '<path d="M9 4.5V9H4.5M15 4.5V9H19.5M19.5 15H15V19.5M4.5 15H9V19.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    'refresh': '<path d="M19 12A7 7 0 1 1 16.9 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17.5 3.8V7.6H13.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    'info': '<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11V16.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.15" fill="currentColor"/>'
  };

  function buildSvgMarkup(name, extraClass = '') {
    const body = ICON_PATHS[name];
    if (!body) return '';
    const cls = extraClass ? `abyss-ui-icon ${extraClass}` : 'abyss-ui-icon';
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  function hydrate(root = document) {
    if (!root?.querySelectorAll) return;
    root.querySelectorAll('[data-gui-icon]').forEach((el) => {
      const iconName = el.getAttribute('data-gui-icon');
      if (!iconName || !ICON_PATHS[iconName]) return;
      if (el.querySelector('.abyss-ui-icon')) return;
      el.insertAdjacentHTML('afterbegin', buildSvgMarkup(iconName));
    });
  }

  function setIcon(el, name) {
    if (!el || !ICON_PATHS[name]) return;
    el.setAttribute('data-gui-icon', name);
    const existing = el.querySelector('.abyss-ui-icon');
    const markup = buildSvgMarkup(name);
    if (existing) {
      existing.outerHTML = markup;
    } else {
      el.insertAdjacentHTML('afterbegin', markup);
    }
  }

  function register(name, pathMarkup) {
    if (!name || !pathMarkup) return;
    ICON_PATHS[name] = pathMarkup;
  }

  function list() {
    return Object.keys(ICON_PATHS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => hydrate(document));
  } else {
    hydrate(document);
  }

  window.AbyssGuiIcons = {
    hydrate,
    buildSvgMarkup,
    setIcon,
    register,
    list
  };
})();

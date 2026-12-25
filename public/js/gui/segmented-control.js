/* Dungeon Abyss 2.0 — Reusable Segmented Control Component
   Supports 2..N options, measured thumb positioning via GPU transform,
   rapid switching without drift, keyboard navigation (Arrow/Home/End),
   and ResizeObserver layout sync. */
(() => {
  'use strict';

  const INSTANCES = new WeakMap();

  class AbyssSegmentedControl {
    /**
     * @param {HTMLElement} rootEl
     * @param {{ onChange?: (detail: { value: string, index: number, button: HTMLButtonElement }) => void }} [opts]
     */
    constructor(rootEl, opts = {}) {
      if (!rootEl) throw new Error('AbyssSegmentedControl requires a root element');
      this.root = rootEl;
      this.onChange = typeof opts.onChange === 'function' ? opts.onChange : null;
      this.thumb = rootEl.querySelector('.abyss-ui-segmented__thumb');
      if (!this.thumb) {
        this.thumb = document.createElement('span');
        this.thumb.className = 'abyss-ui-segmented__thumb';
        this.thumb.setAttribute('aria-hidden', 'true');
        this.root.prepend(this.thumb);
      }

      this._resizeObserver = null;
      this._rafId = 0;

      this.root.classList.add('is-initializing');
      this._bindEvents();
      this._observeResize();

      // Determine initial value
      const initial = this._getButtons().find(
        (btn) => btn.classList.contains('is-active') || btn.getAttribute('aria-selected') === 'true'
      ) || this._getButtons().find((btn) => !btn.disabled);

      if (initial) {
        this._applySelection(initial, { silent: true });
      }

      // Remove initialization no-transition flag after first paint
      this._rafId = requestAnimationFrame(() => {
        this._rafId = requestAnimationFrame(() => {
          this.root.classList.remove('is-initializing');
          this.sync();
        });
      });

      INSTANCES.set(rootEl, this);
    }

    _getButtons() {
      return Array.from(this.root.querySelectorAll('.abyss-ui-segmented__option'));
    }

    _getOptionValue(btn, index) {
      return btn.dataset.value ?? btn.dataset.tab ?? String(index);
    }

    _bindEvents() {
      this._onClick = (e) => {
        const btn = e.target.closest('.abyss-ui-segmented__option');
        if (!btn || !this.root.contains(btn) || btn.disabled) return;
        this._applySelection(btn, { silent: false });
      };

      this._onKeyDown = (e) => {
        const current = e.target.closest('.abyss-ui-segmented__option');
        if (!current || !this.root.contains(current)) return;

        const enabled = this._getButtons().filter((b) => !b.disabled);
        if (enabled.length < 2) return;
        const idx = enabled.indexOf(current);
        if (idx === -1) return;

        let nextIdx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIdx = (idx + 1) % enabled.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIdx = (idx - 1 + enabled.length) % enabled.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = enabled.length - 1;
        }

        if (nextIdx !== null) {
          e.preventDefault();
          const target = enabled[nextIdx];
          target.focus();
          this._applySelection(target, { silent: false });
        }
      };

      this.root.addEventListener('click', this._onClick);
      this.root.addEventListener('keydown', this._onKeyDown);
    }

    _observeResize() {
      if (typeof ResizeObserver !== 'undefined') {
        this._resizeObserver = new ResizeObserver(() => this.sync());
        this._resizeObserver.observe(this.root);
      }
      this._onWindowResize = () => this.sync();
      window.addEventListener('resize', this._onWindowResize, { passive: true });
    }

    _applySelection(targetBtn, { silent = false } = {}) {
      const buttons = this._getButtons();
      const index = buttons.indexOf(targetBtn);
      if (index === -1) return;

      const value = this._getOptionValue(targetBtn, index);
      const prevValue = this.root.dataset.activeValue;

      this.root.style.setProperty('--seg-count', String(Math.max(1, buttons.length)));
      this.root.dataset.activeValue = value;
      this.root.dataset.activeTab = value;

      buttons.forEach((btn) => {
        const active = btn === targetBtn;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        btn.setAttribute('tabindex', active ? '0' : '-1');
      });

      this.sync();

      if (!silent && value !== prevValue) {
        const detail = { value, index, button: targetBtn };
        if (this.onChange) this.onChange(detail);
        this.root.dispatchEvent(new CustomEvent('segmentedchange', { bubbles: true, detail }));
      }
    }

    setValue(value, { silent = false } = {}) {
      const buttons = this._getButtons();
      const target = buttons.find((btn, idx) => this._getOptionValue(btn, idx) === String(value));
      if (!target || target.disabled) return false;
      this._applySelection(target, { silent });
      return true;
    }

    getValue() {
      return this.root.dataset.activeValue || '';
    }

    sync() {
      const buttons = this._getButtons();
      const count = Math.max(1, buttons.length);
      this.root.style.setProperty('--seg-count', String(count));

      const activeBtn = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
      if (!activeBtn) return;

      const left = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;
      if (width > 0) {
        this.root.style.setProperty('--seg-thumb-x', `${left}px`);
        this.root.style.setProperty('--seg-thumb-w', `${width}px`);
      } else {
        // Fallback when parent container is currently hidden (display: none)
        const idx = Math.max(0, buttons.indexOf(activeBtn));
        const pad = parseFloat(getComputedStyle(this.root).paddingLeft) || 3;
        this.root.style.setProperty('--seg-thumb-w', `calc((100% - ${pad * 2}px) / ${count})`);
        this.root.style.setProperty(
          '--seg-thumb-x',
          `calc(${pad}px + (100% - ${pad * 2}px) * ${idx} / ${count})`
        );
      }
    }

    destroy() {
      cancelAnimationFrame(this._rafId);
      this.root.removeEventListener('click', this._onClick);
      this.root.removeEventListener('keydown', this._onKeyDown);
      window.removeEventListener('resize', this._onWindowResize);
      if (this._resizeObserver) this._resizeObserver.disconnect();
      INSTANCES.delete(this.root);
    }

    static getInstance(el) {
      return INSTANCES.get(el) || null;
    }

    static attach(el, opts) {
      return INSTANCES.get(el) || new AbyssSegmentedControl(el, opts);
    }

    static initAll(root = document) {
      if (!root?.querySelectorAll) return [];
      return Array.from(root.querySelectorAll('[data-gui-segmented]')).map((el) =>
        AbyssSegmentedControl.attach(el)
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AbyssSegmentedControl.initAll(document));
  } else {
    AbyssSegmentedControl.initAll(document);
  }

  window.AbyssSegmentedControl = AbyssSegmentedControl;
})();

/* Interactive codex mounted on the lobby war table. */
(() => {
  'use strict';

  const CHAPTERS = window.ABYSS_TUTORIAL_CHAPTERS;
  const pages = CHAPTERS.flatMap((chapter) => chapter.pages.map(([title, intro, detail]) => ({
    title, intro, detail, chapter: chapter.title
  })));
  const lastSpread = pages.length / 2 - 1;
  const coverArt = '<div class="grimoire-cover-art"><p>深淵遠征指南</p></div>';
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  class AbyssTutorialTableScene {
    constructor(options) {
      Object.assign(this, options);
      this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
      this.active = false;
      this.ready = false;
      this.turnId = 0;
      this.turnDirection = 0;
      this.spread = 0;
      this.suppressClickUntil = 0;
      this.pagesEl = this.bookEl.querySelector('.grimoire-pages');
      this.leftPage = this.pagesEl.querySelector('.grimoire-page--left');
      this.rightPage = this.pagesEl.querySelector('.grimoire-page--right');
      this.cover = this.bookEl.querySelector('.grimoire-cover');
      this.turns = this.bookEl.querySelector('.grimoire-turns');
      this.chrome = this.sceneEl.querySelectorAll('.tutorial-topbar, .tutorial-bottom-bar');
      this.cover.innerHTML = coverArt;
      const lobbyBook = document.createElement('span');
      lobbyBook.className = 'grimoire-book war-table-book-model';
      for (const piece of this.bookEl.querySelectorAll('.grimoire-binding, .grimoire-ribbon, .grimoire-block--right, .grimoire-cover')) {
        lobbyBook.append(piece.cloneNode(true));
      }
      this.lobbyProp.append(lobbyBook);
      this.camera = new window.AbyssTutorialTableCamera({
        hall: this.lobbyAspectBox,
        prop: lobbyBook.querySelector('.grimoire-cover-art'),
        shot: this.sceneEl.querySelector('.tutorial-table-shot'),
        tabletop: this.sceneEl.querySelector('.tutorial-camera-plane'),
        book: this.cover.firstElementChild,
        setPan: this.setCameraPan
      });
      this.buildTabs();
      this.bindEvents();
    }

    buildTabs() {
      let first = 0;
      for (const chapter of CHAPTERS) {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'grimoire-tab-btn';
        tab.dataset.spread = first / 2;
        tab.title = chapter.title;
        tab.setAttribute('aria-label', '翻至' + chapter.title + '章');
        tab.textContent = chapter.tab;
        this.tabsEl.append(tab);
        first += chapter.pages.length;
      }
    }

    bindEvents() {
      this.btnBack.addEventListener('click', () => {
        if (this.ready) this.playSfx('clickCancel');
        this.exit();
      });
      this.btnPrev.addEventListener('click', () => this.turnTo(this.spread - 1));
      this.btnNext.addEventListener('click', () => this.turnTo(this.spread + 1));
      this.tabsEl.addEventListener('click', (event) => {
        const tab = event.target.closest('[data-spread]');
        if (tab) this.turnTo(Number(tab.dataset.spread));
      });
      this.tabsEl.addEventListener('pointerover', (event) => {
        const tab = event.target.closest('[data-spread]');
        if (tab && tab !== event.relatedTarget?.closest?.('[data-spread]')) {
          this.playHover();
        }
      });

      this.pagesEl.addEventListener('click', (event) => {
        if (performance.now() < this.suppressClickUntil) return;
        const corner = event.target.closest('[data-turn]');
        if (corner) this.turnTo(this.spread + Number(corner.dataset.turn));
        const entry = event.target.closest('[data-spread]');
        if (entry) this.turnTo(Number(entry.dataset.spread));
      });
      this.pagesEl.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'touch' || !event.isPrimary) return;
        this.swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      this.pagesEl.addEventListener('pointercancel', () => {
        this.swipeStart = null;
      });
      this.pagesEl.addEventListener('pointerup', (event) => {
        const start = this.swipeStart;
        if (!start || event.pointerId !== start.id) return;
        this.swipeStart = null;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) < 45 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
        this.suppressClickUntil = performance.now() + 350;
        this.turnTo(this.spread + (dx < 0 ? 1 : -1));
      });
    }

    makePage(index, side, interactive = false) {
      const page = pages[index];
      const paper = document.createElement('article');
      paper.className = 'codex-paper codex-paper--' + side;
      if (index === 0) paper.classList.add('codex-paper--title');
      paper.innerHTML = '<header><span></span><h3></h3></header><div class="codex-copy"></div><footer></footer>';
      paper.querySelector('header span').textContent = page.chapter;
      paper.querySelector('h3').textContent = page.title;
      paper.querySelector('footer').textContent = String(index + 1).padStart(2, '0');
      const copy = paper.querySelector('.codex-copy');
      if (page.intro) {
        const intro = document.createElement('p');
        intro.textContent = page.intro;
        copy.append(intro);
      }
      if (index === 1) {
        const contents = document.createElement('div');
        contents.className = 'codex-contents';
        let first = 0;
        for (const chapter of CHAPTERS) {
          const entry = document.createElement(interactive ? 'button' : 'div');
          if (interactive) {
            entry.type = 'button';
            entry.dataset.spread = first / 2;
          }
          const label = document.createElement('span');
          const number = document.createElement('span');
          label.textContent = chapter.title;
          number.textContent = String(first + 1).padStart(2, '0');
          entry.append(label, number);
          contents.append(entry);
          first += chapter.pages.length;
        }
        copy.append(contents);
      } else if (Array.isArray(page.detail)) {
        const list = document.createElement('ul');
        for (const text of page.detail) {
          const item = document.createElement('li');
          item.textContent = text;
          list.append(item);
        }
        copy.append(list);
      } else if (page.detail) {
        const note = document.createElement('p');
        note.className = 'codex-note';
        note.textContent = page.detail;
        copy.append(note);
      }
      const hasNextPage = side === 'left' ? index > 0 : index < pages.length - 1;
      if (interactive && hasNextPage) {
        const corner = document.createElement('button');
        corner.type = 'button';
        corner.className = 'codex-corner';
        corner.dataset.turn = side === 'left' ? '-1' : '1';
        corner.setAttribute('aria-label', side === 'left' ? '翻到上一跨頁' : '翻到下一跨頁');
        corner.textContent = side === 'left' ? '‹' : '›';
        paper.append(corner);
      }
      return paper;
    }

    stackDepths(spread) {
      const progress = spread / lastSpread;
      return { left: .12 + .70 * progress, right: .94 - .70 * progress };
    }

    setStacks(left, right) {
      this.bookEl.style.setProperty('--left-fill', left);
      this.bookEl.style.setProperty('--right-fill', right);
    }

    updateChrome() {
      const number = this.spread * 2;
      const chapter = pages[number].chapter;
      this.pageIndicatorEl.textContent = chapter + ' · ' + (number + 1) + '–' + (number + 2) + ' / ' + pages.length;
      this.btnPrev.disabled = this.spread === 0;
      this.btnNext.disabled = this.spread === lastSpread;

      let activeTab;
      for (const tab of this.tabsEl.children) {
        tab.removeAttribute('aria-current');
        if (Number(tab.dataset.spread) <= this.spread) activeTab = tab;
      }
      activeTab?.setAttribute('aria-current', 'true');
    }

    showSpread() {
      const number = this.spread * 2;
      this.leftPage.replaceChildren(this.makePage(number, 'left', true));
      this.rightPage.replaceChildren(this.makePage(number + 1, 'right', true));
      this.updateChrome();
    }

    clearTurns() {
      this.turnId += 1;
      this.turnDirection = 0;
      this.turns.replaceChildren();
    }

    makeLeaf(front, back, type) {
      const leaf = document.createElement('div');
      leaf.className = 'grimoire-leaf grimoire-leaf--' + type;
      for (const [side, material] of [['front', front], ['back', back]]) {
        const face = document.createElement('div');
        face.className = 'grimoire-leaf-face grimoire-leaf-face--' + side;
        face.append(material);
        leaf.append(face);
      }
      this.turns.append(leaf);
      return leaf;
    }

    swingLeaf(leaf, { from, to, duration, delay = 0, heft = false }) {
      const depth = Math.max(26, Math.min(54, this.sceneEl.clientHeight * .062));
      const [startAngle, startFill] = from;
      const [endAngle, endFill] = to;
      const middleDepth = (startFill + endFill) / 2 * depth;
      const animation = leaf.animate([
        { transform: 'translateZ(' + (startFill * depth + 1) + 'px) rotateY(' + startAngle + 'deg)', easing: 'cubic-bezier(.54,.05,.74,.71)' },
        { transform: 'translateZ(' + (middleDepth + (heft ? 8 : 13)) + 'px) rotateY(-88deg) rotateZ(' + (heft ? -1 : -3) + 'deg)', offset: .49, easing: 'cubic-bezier(.16,.39,.29,1)' },
        { transform: 'translateZ(' + (endFill * depth + 1) + 'px) rotateY(' + endAngle + 'deg)' }
      ], { duration, delay, fill: 'both' });
      return animation.finished;
    }

    async flipCover(opening) {
      const { left, right } = this.stackDepths(this.spread);
      const art = this.cover.firstElementChild.cloneNode(true);
      const leftPage = this.makePage(this.spread * 2, 'left');
      const leaf = this.makeLeaf(art, leftPage, 'cover');
      const closed = [0, 1];
      const open = [-180, left];
      this.cover.hidden = true;
      this.bookEl.classList.add('has-pages');
      this.bookEl.classList.remove('is-unbound');
      this.setStacks(opening ? left : 0, opening ? right : 1);
      if (!this.reducedMotion.matches) {
        await this.swingLeaf(leaf, { from: opening ? closed : open, to: opening ? open : closed, duration: 790, heft: true });
      }
      leaf.remove();
      this.cover.hidden = opening;
      this.bookEl.classList.toggle('has-pages', opening);
      this.bookEl.classList.toggle('is-unbound', opening);
    }

    turnTo(target) {
      if (!this.ready || target < 0 || target > lastSpread || target === this.spread) return;

      const focusedPage = this.pagesEl.contains(document.activeElement);
      const start = this.spread;
      const forward = target > start;
      const direction = forward ? 1 : -1;
      const focusAfterTurn = focusedPage ? (forward ? this.btnNext : this.btnPrev) : null;
      const distance = Math.abs(target - start);
      const fastTurn = distance > 1;
      this.playSfx(fastTurn ? 'bookFast' : 'bookPage');

      // Cancel overlapping leaves when reversing direction so pages do not clip through each other.
      if (this.turnDirection && this.turnDirection !== direction) {
        this.clearTurns();
        this.showSpread();
      }

      const turnId = ++this.turnId;
      this.turnDirection = direction;
      this.spread = target;
      const oldDepth = this.stackDepths(start);
      const nextDepth = this.stackDepths(target);

      // Leave the outgoing page underneath the turn on its receiving side.
      if (forward) this.rightPage.replaceChildren(this.makePage(target * 2 + 1, 'right', true));
      else this.leftPage.replaceChildren(this.makePage(target * 2, 'left', true));

      this.updateChrome();
      this.setStacks(nextDepth.left, nextDepth.right);

      if (focusAfterTurn || document.activeElement === this.btnNext && this.btnNext.disabled ||
          document.activeElement === this.btnPrev && this.btnPrev.disabled) {
        const fallback = forward ? this.btnPrev : this.btnNext;
        const focus = focusAfterTurn && !focusAfterTurn.disabled ? focusAfterTurn : fallback;
        focus.focus({ preventScroll: true });
      }

      if (!this.reducedMotion.matches) {
        const count = Math.min(distance, 5);
        const fastDuration = fastTurn ? this.getFastTurnDuration() : 0;
        const leafDuration = fastTurn ? fastDuration * .68 : 600;
        const stagger = fastTurn ? (fastDuration - leafDuration) / (count - 1) : 0;
        const leaves = [];
        const animations = [];
        for (let leafIndex = 0; leafIndex < count; leafIndex++) {
          const isCoveringTop = leafIndex === 0;
          const isLast = leafIndex === count - 1;
          const rightIndex = forward ? start * 2 + 1 : target * 2 + 1;
          const leftIndex = forward ? target * 2 : start * 2;
          const front = (forward ? isCoveringTop : isLast)
            ? this.makePage(rightIndex, 'right') : this.makeFlyleaf();
          const back = (forward ? isLast : isCoveringTop)
            ? this.makePage(leftIndex, 'left') : this.makeFlyleaf();
          const leaf = this.makeLeaf(front, back, 'paper');
          leaf.style.zIndex = String(20 + count - leafIndex);
          const offset = leafIndex * .012;
          leaves.push(leaf);
          animations.push(this.swingLeaf(leaf, {
            from: forward ? [0, oldDepth.right - offset] : [-180, oldDepth.left - offset],
            to: forward ? [-180, nextDepth.left + offset] : [0, nextDepth.right + offset],
            duration: leafDuration,
            delay: leafIndex * stagger
          }));
        }
        Promise.allSettled(animations).then(() => {
          if (turnId === this.turnId) {
            this.turnDirection = 0;
            this.turns.replaceChildren();
            this.showSpread();
            return;
          }
          if (!leaves[0].isConnected || this.turnDirection !== direction) return;
          if (forward) this.leftPage.replaceChildren(this.makePage(target * 2, 'left', true));
          else this.rightPage.replaceChildren(this.makePage(target * 2 + 1, 'right', true));
          for (const leaf of leaves) leaf.remove();
        });
      } else {
        this.turnDirection = 0;
        this.turns.replaceChildren();
        this.showSpread();
      }
    }

    makeFlyleaf() {
      const paper = document.createElement('div');
      paper.className = 'codex-flyleaf';
      return paper;
    }

    setReady(ready) {
      this.ready = ready;
      this.sceneEl.classList.toggle('is-ready', ready);
      for (const element of [...this.chrome, this.pagesEl, this.tabsEl]) element.inert = !ready;
    }

    async enter(trigger) {
      if (this.active) return;
      this.active = true;
      this.trigger = trigger;
      this.spread = 0;
      this.showSpread();
      this.setStacks(0, 1);
      this.sceneEl.hidden = false;
      this.setReady(false);
      this.lobbyAspectBox.style.transform = '';
      this.lobbyInert = this.lobbyLayers.map((el) => el.inert);
      this.lobbyLayers.forEach((el) => { el.inert = true; });
      this.sceneEl.focus({ preventScroll: true });
      this.onStateChange('tutorial');
      document.body.classList.add('is-tutorial-active');

      if (!this.reducedMotion.matches) {
        this.camera.prepare();
        this.playSfx('swooshIn');
        await this.camera.play(true);
        await wait(130);
      }

      this.playSfx('bookOpen');
      await this.flipCover(true);
      this.setReady(true);
      this.btnBack.focus({ preventScroll: true });
    }

    async exit() {
      if (!this.ready) return;
      this.setReady(false);
      this.clearTurns();
      this.showSpread();
      this.sceneEl.focus({ preventScroll: true });
      await this.flipCover(false);
      this.playSfx('bookClose');
      if (!this.reducedMotion.matches) {
        this.camera.prepare();
        this.playSfx('swooshOut');
        await this.camera.play(false);
      }

      this.sceneEl.hidden = true;
      this.camera.reset();
      document.body.classList.remove('is-tutorial-active');
      this.lobbyLayers.forEach((el, index) => { el.inert = this.lobbyInert[index]; });
      this.active = false;
      this.onStateChange('lobby');
      this.trigger?.focus({ preventScroll: true });
    }

    handleKeydown(event) {
      if (!this.active) return false;
      if (event.key === 'Tab') {
        // Keep keyboard focus in the visible dialog throughout the camera move.
        const buttons = [...this.sceneEl.querySelectorAll('button:not(:disabled)')]
          .filter((button) => !button.closest('[inert]'));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const active = document.activeElement;
        if (!first || !buttons.includes(active) || (event.shiftKey ? active === first : active === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus({ preventScroll: true });
        }
        return true;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        this.exit();
        return true;
      }
      const targets = {
        ArrowLeft: this.spread - 1, PageUp: this.spread - 1,
        ArrowRight: this.spread + 1, PageDown: this.spread + 1,
        Home: 0, End: lastSpread
      };
      if (!Object.hasOwn(targets, event.key)) return false;
      event.preventDefault();
      this.turnTo(targets[event.key]);
      return true;
    }
  }

  window.AbyssTutorialTableScene = AbyssTutorialTableScene;
})();

/* The lobby plate and the relief tabletop share one reversible camera timeline. */
(() => {
  'use strict';

  const DURATION = 1720;
  const TRAVEL = 'cubic-bezier(.38,.12,.59,.92)';

  class AbyssTutorialTableCamera {
    constructor({ hall, prop, shot, tabletop, book, setPan }) {
      Object.assign(this, { hall, prop, shot, tabletop, book, setPan });
      this.moves = [];
    }

    prepare() {
      this.reset();
      const viewport = this.shot.getBoundingClientRect();
      const hall = this.hall.getBoundingClientRect();
      const prop = this.prop.getBoundingClientRect();
      const book = this.book.getBoundingClientRect();
      const viewportScale = viewport.width / this.shot.clientWidth;
      const hallX = hall.left + hall.width / 2;
      const hallY = hall.top + hall.height / 2;
      const propX = prop.left + prop.width / 2;
      const propY = prop.top + prop.height / 2;
      const bookX = book.left + book.width / 2;
      const bookY = book.top + book.height / 2;
      const bookCenter = (bookX - viewport.left) / viewport.width;
      const aimX = (x) => viewport.left + x * viewport.width;
      const aimY = (y) => viewport.top + y * viewport.height;

      const push = (offset, x, y, scale) => {
        const dx = (aimX(x) - hallX - (propX - hallX) * scale) / viewportScale;
        const dy = (aimY(y) - hallY - (propY - hallY) * scale) / viewportScale;
        return { offset, transform: `translate3d(${dx}px,${dy}px,0) scale(${scale})`, easing: TRAVEL };
      };
      const orbit = (offset, x, y, scale, pitch, yaw, roll) => {
        const dx = (aimX(x) - bookX) / viewportScale;
        const dy = (aimY(y) - bookY) / viewportScale;
        return {
          offset,
          transform: `translate3d(${dx}px,${dy}px,0) scale(${scale}) rotateZ(${roll}deg) rotateY(${yaw}deg) rotateX(${pitch}deg)`,
          easing: TRAVEL
        };
      };

      const options = { duration: DURATION, fill: 'both' };
      this.moves = [
        this.hall.animate([
          { offset: 0, transform: 'none', easing: 'cubic-bezier(.46,.04,.64,.91)' },
          push(.28, .38, .62, 1.72),
          push(.46, .49, .55, 2.95),
          push(.63, .58, .52, 4.25),
          push(1, .66, .48, 5.0)
        ], options),
        this.shot.animate([
          { offset: 0, opacity: 0 },
          { offset: .39, opacity: 0, easing: 'cubic-bezier(.48,.02,.48,.96)' },
          { offset: .54, opacity: 1 },
          { offset: 1, opacity: 1 }
        ], options),
        this.prop.closest('.war-table-book-prop').animate([
          { offset: 0, opacity: 1 },
          { offset: .42, opacity: 1 },
          { offset: .48, opacity: 0 },
          { offset: 1, opacity: 0 }
        ], options),
        this.tabletop.animate([
          orbit(0, .31, .66, .68, 74, 18, -15),
          orbit(.39, .44, .62, .68, 65, 16, -13),
          orbit(.57, .55, .55, 1.15, 47, 11, -9),
          orbit(.79, .55 + (bookCenter - .55) * .68, .50, 1.09, 23, 5, -4),
          { offset: 1, transform: 'none' }
        ], options)
      ];
      for (const move of this.moves) {
        move.pause();
        move.currentTime = 0;
      }
    }

    async play(forward) {
      this.setPan(forward ? 7 : -7, forward ? -4 : 4);
      for (const move of this.moves) {
        move.currentTime = forward ? 0 : DURATION;
        move.playbackRate = forward ? 1 : -1;
        move.play();
      }
      try {
        await Promise.all(this.moves.map((move) => move.finished));
      } finally {
        this.setPan(0, 0);
      }
    }

    reset() {
      this.moves.forEach((move) => move.cancel());
      this.moves = [];
    }
  }

  window.AbyssTutorialTableCamera = AbyssTutorialTableCamera;
})();

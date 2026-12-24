(() => {
  const LOGICAL_HEIGHT = 900;
  // The roster's three columns, gaps and outer padding need at least 1220px.
  const MIN_LOGICAL_WIDTH = 1260;
  const shell = document.querySelector('.game-shell');
  const viewport = shell.querySelector('.game-viewport');
  const stage = viewport.querySelector('.viewport-stage');
  const rotateHeading = shell.querySelector('#rotateHeading');
  const startButton = shell.querySelector('#btnStartFullscreen');
  const entryButton = shell.querySelector('#btnFullscreenEntry');
  const fullscreenButton = shell.querySelector('#btnToggleFullscreen');
  const fullscreenLabel = fullscreenButton.querySelector('span');
  const fullscreenStatus = shell.querySelector('#fullscreenStatus');
  const portraitTouch = matchMedia('(any-pointer: coarse) and (orientation: portrait)');
  const touchInput = matchMedia('(pointer: coarse)');
  const visualViewport = window.visualViewport;
  const requestFullscreen = shell.requestFullscreen ?? shell.webkitRequestFullscreen;
  const exitFullscreen = document.exitFullscreen ?? document.webkitExitFullscreen;
  const fullscreenAvailable = Boolean(
    requestFullscreen && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true)
  );
  const isFullscreen = () => (document.fullscreenElement ?? document.webkitFullscreenElement) === shell;
  let previousFocus;
  let entryDismissed = false;
  let keyboardShift = 0;
  let keyboardFrame;
  let fittedWidth;
  let fittedHeight;

  function positionForKeyboard() {
    keyboardFrame = undefined;
    const input = document.activeElement;
    let shift = 0;
    // Keep the field in view when the on-screen keyboard covers the layout viewport.
    if (!stage.inert && stage.contains(input) && input.matches('input') && visualViewport.scale === 1
      && shell.clientHeight - visualViewport.height > 80) {
      const visibleBottom = visualViewport.offsetTop + visualViewport.height;
      const inputBottom = input.getBoundingClientRect().bottom - keyboardShift;
      shift = Math.min(0, visibleBottom - inputBottom - 12);
    }
    if (shift !== keyboardShift) {
      keyboardShift = shift;
      stage.style.setProperty('--keyboard-shift', `${shift}px`);
    }
  }

  function queueKeyboardPosition() {
    keyboardFrame ??= requestAnimationFrame(positionForKeyboard);
  }

  function fitStage() {
    const { width, height } = viewport.getBoundingClientRect();
    if (!width || !height || (width === fittedWidth && height === fittedHeight)) return;
    fittedWidth = width;
    fittedHeight = height;

    const scale = Math.min(height / LOGICAL_HEIGHT, width / MIN_LOGICAL_WIDTH);
    const logicalWidth = Math.max(MIN_LOGICAL_WIDTH, width / scale);
    stage.style.setProperty('--game-width', `${logicalWidth}px`);
    stage.style.setProperty('--game-height', `${LOGICAL_HEIGHT}px`);
    stage.style.setProperty('--game-scale', scale);
    viewport.dispatchEvent(new Event('gameviewportresize'));
    if (visualViewport) queueKeyboardPosition();
  }

  function syncInput() {
    const blocked = portraitTouch.matches || !entryButton.hidden;
    if (blocked) {
      const focused = document.activeElement;
      if (stage.contains(focused)) previousFocus = focused;
      stage.inert = true;
    } else if (stage.inert) {
      stage.inert = false;
      const focusTarget = previousFocus?.matches('input') ? null : previousFocus;
      focusTarget?.focus({ preventScroll: true });
      previousFocus = null;
    }
  }

  function syncOrientation() {
    fullscreenStatus.textContent = '';
    syncInput();
    if (portraitTouch.matches) rotateHeading.focus({ preventScroll: true });
  }

  function syncFullscreen() {
    const active = isFullscreen();
    if (active) entryDismissed = false;
    const showEntry = fullscreenAvailable && touchInput.matches && !active && !entryDismissed;
    entryButton.hidden = !showEntry;
    startButton.hidden = !fullscreenAvailable || active;
    startButton.tabIndex = showEntry ? -1 : 0;
    startButton.setAttribute('aria-hidden', String(showEntry));
    fullscreenButton.hidden = !fullscreenAvailable;
    fullscreenLabel.textContent = active ? '離開全螢幕' : '全螢幕';
    syncInput();
  }

  function handleFullscreenError() {
    if (!isFullscreen()) entryDismissed = true;
    fullscreenStatus.textContent = portraitTouch.matches
      ? '全螢幕目前無法使用，請手動旋轉裝置。'
      : '全螢幕目前無法使用。';
    syncFullscreen();
  }

  async function toggleFullscreen() {
    entryButton.disabled = startButton.disabled = fullscreenButton.disabled = true;
    fullscreenStatus.textContent = '';
    try {
      if (isFullscreen()) {
        await exitFullscreen.call(document);
      } else {
        await requestFullscreen.call(shell);
        if (isFullscreen() && touchInput.matches) {
          // Browsers can allow fullscreen and still reject orientation locking.
          try {
            await screen.orientation?.lock?.('landscape');
          } catch {
            // The portrait prompt stays available for manual rotation.
          }
        }
      }
    } catch {
      handleFullscreenError();
    } finally {
      entryButton.disabled = startButton.disabled = fullscreenButton.disabled = false;
      syncFullscreen();
    }
  }

  fitStage();
  new ResizeObserver(fitStage).observe(viewport);
  syncFullscreen();
  syncOrientation();
  portraitTouch.addEventListener('change', syncOrientation);
  touchInput.addEventListener('change', syncFullscreen);
  document.addEventListener('fullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenerror', handleFullscreenError);
  entryButton.addEventListener('click', toggleFullscreen);
  startButton.addEventListener('click', toggleFullscreen);
  fullscreenButton.addEventListener('click', toggleFullscreen);
  if (visualViewport) {
    visualViewport.addEventListener('resize', queueKeyboardPosition);
    visualViewport.addEventListener('scroll', queueKeyboardPosition);
    stage.addEventListener('focusin', queueKeyboardPosition);
    stage.addEventListener('focusout', queueKeyboardPosition);
  }
})();

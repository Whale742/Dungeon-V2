(() => {
  const FRAME_HEIGHT = 1080;
  const shell = document.querySelector('.mobile-shell');
  const viewport = shell.querySelector('.game-viewport');
  const frame = shell.querySelector('#showcaseGameFrame');
  const rotateHeading = shell.querySelector('#rotateHeading');
  const startButton = shell.querySelector('#btnStartFullscreen');
  const entryButton = shell.querySelector('#btnFullscreenEntry');
  const status = shell.querySelector('#fullscreenStatus');
  const portrait = matchMedia('(orientation: portrait)');
  const visualViewport = window.visualViewport;
  const requestFullscreen = shell.requestFullscreen ?? shell.webkitRequestFullscreen;
  const exitFullscreen = document.exitFullscreen ?? document.webkitExitFullscreen;
  const fullscreenAvailable = Boolean(
    requestFullscreen && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true)
  );
  const isFullscreen = () => (document.fullscreenElement ?? document.webkitFullscreenElement) === shell;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = () => Boolean(
    navigator.standalone
    || matchMedia('(display-mode: standalone)').matches
    || matchMedia('(display-mode: fullscreen)').matches
  );
  const iosHintText = 'iOS 瀏覽器不支援全螢幕；請點「分享 → 加入主畫面」以全螢幕遊玩。';
  let fullscreenBusy = false;
  let skippedFullscreen = false;
  let frameScale = 1;
  let sizeFrame;
  let fittedWidth;
  let fittedHeight;
  let keyboardShift = 0;
  let keyboardFrame;

  function positionForKeyboard() {
    keyboardFrame = undefined;
    const input = frame.contentDocument?.activeElement;
    let shift = 0;

    // The child viewport stays at 1080px even when the phone keyboard appears.
    if (!frame.inert && input?.matches('input') && visualViewport.scale === 1
      && shell.clientHeight - visualViewport.height > 80) {
      const visibleBottom = visualViewport.offsetTop + visualViewport.height;
      const inputBottom = frame.getBoundingClientRect().top
        + input.getBoundingClientRect().bottom * frameScale - keyboardShift;
      shift = Math.min(0, visibleBottom - inputBottom - 12);
    }

    if (shift !== keyboardShift) {
      keyboardShift = shift;
      frame.style.setProperty('--keyboard-shift', `${shift}px`);
    }
  }

  function queueKeyboardPosition() {
    if (visualViewport) keyboardFrame ??= requestAnimationFrame(positionForKeyboard);
  }

  function fitFrame() {
    sizeFrame = undefined;
    const { width, height } = viewport.getBoundingClientRect();
    if (!width || !height || (width === fittedWidth && height === fittedHeight)) return;
    fittedWidth = width;
    fittedHeight = height;

    frameScale = height / FRAME_HEIGHT;
    frame.style.width = `${width / frameScale}px`;
    frame.style.setProperty('--frame-scale', frameScale);
    queueKeyboardPosition();
  }

  function syncFullscreen() {
    const active = isFullscreen();
    if (active) skippedFullscreen = false;

    const showEntry = fullscreenAvailable && !active && !skippedFullscreen;
    entryButton.hidden = !showEntry;
    startButton.hidden = !fullscreenAvailable || active;
    startButton.tabIndex = showEntry ? -1 : 0;
    startButton.setAttribute('aria-hidden', String(showEntry));
    frame.inert = portrait.matches || showEntry;
    frame.contentDocument?.dispatchEvent(new Event('showcase:fullscreenchange'));
    queueKeyboardPosition();
  }

  function syncOrientation() {
    status.textContent = !fullscreenAvailable && isIOS && !isStandalone() ? iosHintText : '';
    syncFullscreen();
    if (portrait.matches) rotateHeading.focus({ preventScroll: true });
  }

  function showFullscreenError() {
    if (!isFullscreen()) skippedFullscreen = true;
    status.textContent = portrait.matches
      ? '全螢幕目前無法使用，請手動旋轉裝置。'
      : '全螢幕目前無法使用。';
    syncFullscreen();
  }

  async function toggleFullscreen() {
    if (!fullscreenAvailable || fullscreenBusy) return;
    fullscreenBusy = true;
    entryButton.disabled = startButton.disabled = true;
    status.textContent = '';
    try {
      if (isFullscreen()) {
        await exitFullscreen.call(document);
      } else {
        await requestFullscreen.call(shell);
        if (isFullscreen()) {
          // Orientation locking is optional. Manual rotation is always available.
          try {
            await screen.orientation?.lock?.('landscape');
          } catch {
            // The portrait prompt remains visible until the device rotates.
          }
        }
      }
    } catch {
      showFullscreenError();
    } finally {
      fullscreenBusy = false;
      entryButton.disabled = startButton.disabled = false;
      syncFullscreen();
    }
  }

  frame.style.height = `${FRAME_HEIGHT}px`;
  fitFrame();
  new ResizeObserver(() => {
    sizeFrame ??= requestAnimationFrame(fitFrame);
  }).observe(viewport);
  syncOrientation();
  portrait.addEventListener('change', syncOrientation);
  document.addEventListener('fullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenchange', syncFullscreen);
  document.addEventListener('webkitfullscreenerror', showFullscreenError);
  shell.addEventListener('showcase:toggle-fullscreen', toggleFullscreen);
  startButton.addEventListener('click', toggleFullscreen);
  entryButton.addEventListener('click', toggleFullscreen);

  if (visualViewport) {
    visualViewport.addEventListener('resize', queueKeyboardPosition);
    visualViewport.addEventListener('scroll', queueKeyboardPosition);
    frame.addEventListener('load', () => {
      frame.contentDocument?.addEventListener('focusin', queueKeyboardPosition);
      frame.contentDocument?.addEventListener('focusout', queueKeyboardPosition);
    });
  }

  frame.src = './index.html' + location.search + location.hash;
})();

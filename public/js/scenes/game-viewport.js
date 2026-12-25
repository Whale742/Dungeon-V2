(() => {
  const LOGICAL_HEIGHT = 900;
  // The roster's three columns, gaps and outer padding need at least 1220px.
  const MIN_LOGICAL_WIDTH = 1260;
  const shell = document.querySelector('.game-shell');
  const viewport = shell.querySelector('.game-viewport');
  const stage = viewport.querySelector('.viewport-stage');
  const mobileShell = window.frameElement?.closest('.mobile-shell');
  const fullscreenButton = shell.querySelector('#btnToggleFullscreen');
  const fullscreenLabel = fullscreenButton.querySelector('span');
  const fullscreenStatus = shell.querySelector('#fullscreenStatus');
  const visualViewport = window.visualViewport;
  const fullscreenShell = mobileShell ?? shell;
  const fullscreenDocument = fullscreenShell.ownerDocument;
  const requestFullscreen = fullscreenShell.requestFullscreen ?? fullscreenShell.webkitRequestFullscreen;
  const exitFullscreen = document.exitFullscreen ?? document.webkitExitFullscreen;
  const fullscreenAvailable = Boolean(
    requestFullscreen && (fullscreenDocument.fullscreenEnabled ?? fullscreenDocument.webkitFullscreenEnabled ?? true)
  );
  const isFullscreen = () =>
    (fullscreenDocument.fullscreenElement ?? fullscreenDocument.webkitFullscreenElement) === fullscreenShell;
  let keyboardShift = 0;
  let keyboardFrame;
  let stageFrame;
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
    stageFrame = undefined;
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
  }

  function syncFullscreen() {
    const active = isFullscreen();
    const label = active ? '離開全螢幕' : '全螢幕';
    fullscreenButton.hidden = !fullscreenAvailable;
    fullscreenButton.setAttribute('aria-pressed', String(active));
    fullscreenButton.setAttribute('aria-label', label);
    fullscreenButton.title = label;
    if (fullscreenLabel) {
      fullscreenLabel.textContent = label;
    }
    window.AbyssGuiIcons?.setIcon(fullscreenButton, active ? 'fullscreen-exit' : 'fullscreen');
  }

  async function toggleFullscreen() {
    if (mobileShell) {
      // Dispatch synchronously so the top document can use this click's activation.
      mobileShell.dispatchEvent(new Event('showcase:toggle-fullscreen'));
      return;
    }

    fullscreenButton.disabled = true;
    fullscreenStatus.textContent = '';
    try {
      if (isFullscreen()) {
        await exitFullscreen.call(document);
      } else {
        await requestFullscreen.call(shell);
      }
    } catch {
      fullscreenStatus.textContent = '全螢幕目前無法使用。';
    } finally {
      fullscreenButton.disabled = false;
      syncFullscreen();
    }
  }

  fitStage();
  new ResizeObserver(() => {
    stageFrame ??= requestAnimationFrame(fitStage);
  }).observe(viewport);
  syncFullscreen();
  if (mobileShell) {
    document.addEventListener('showcase:fullscreenchange', syncFullscreen);
  } else {
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
  }
  fullscreenButton.addEventListener('click', toggleFullscreen);
  if (!mobileShell && visualViewport) {
    visualViewport.addEventListener('resize', queueKeyboardPosition);
    visualViewport.addEventListener('scroll', queueKeyboardPosition);
    stage.addEventListener('focusin', queueKeyboardPosition);
    stage.addEventListener('focusout', queueKeyboardPosition);
  }
})();

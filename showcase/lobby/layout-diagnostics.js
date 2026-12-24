const stage = document.querySelector('.viewport-stage');
const viewport = stage.parentElement;
const shell = viewport.parentElement;
const textSelectors = [
  '.rotate-panel h1', '.charter-title', '.charter-body', '.ink-input', '.signature-ink-text',
  '.caption-title', '.caption-sub', '.lobby-guide-bar', '.roster-scene-title',
  '.hex-role-caption', '.detail-name', '.detail-en', '.dmg-tag', '.detail-lore',
  '.stat-bar-label', '.stat-bar-val', '.skill-item > span:first-child', '.skill-cd', '.modal-title', '.code-char-slot'
].join(',');
const targetSelectors = [
  '.rotate-start', '.abyss-ui-btn', '.modal-close', '.quill-random-btn', '.ink-input',
  '.join-code-input', '.object-hit-mask', '.hex-portrait-clip'
].join(',');

function box(rect) {
  return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
}

function describe(element) {
  return element.id || element.getAttribute('aria-label') || element.textContent.trim().slice(0, 50)
    || element.classList[0];
}

function intersects(first, second) {
  return first.left < second.right && first.right > second.left
    && first.top < second.bottom && first.bottom > second.top;
}

function visible(element, region) {
  const style = getComputedStyle(element);
  return !element.closest('[hidden], [inert]') && style.visibility === 'visible'
    && style.opacity !== '0' && intersects(element.getBoundingClientRect(), region);
}

function measureTokens(style) {
  const keys = Array.from(style).filter((key) => key.startsWith('--type-') && !key.endsWith('leading'));
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none';
  for (const key of keys) {
    const sample = document.createElement('span');
    sample.style.fontSize = key.endsWith('-scale') || key.endsWith('-deficit')
      ? `calc(100px * var(${key}))` : `var(${key})`;
    probe.append(sample);
  }
  stage.append(probe);
  const values = Object.fromEntries(keys.map((key, index) => {
    const measured = parseFloat(getComputedStyle(probe.children[index]).fontSize);
    return [key, key.endsWith('-scale') || key.endsWith('-deficit') ? measured / 100 : measured];
  }));
  probe.remove();
  return values;
}

function snapshot() {
  const stageStyle = getComputedStyle(stage);
  const safe = viewport.getBoundingClientRect();
  const outer = shell.getBoundingClientRect();
  const scale = Number(stageStyle.getPropertyValue('--game-scale')) || 1;
  const tokens = measureTokens(stageStyle);

  const text = [...document.querySelectorAll(textSelectors)].filter((element) => visible(element, safe))
    .map((element) => {
      const style = getComputedStyle(element);
      const range = document.createRange();
      const rect = element.getBoundingClientRect();
      const fragments = [];
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim()) continue;
        range.selectNodeContents(node);
        fragments.push(...Array.from(range.getClientRects()).filter((fragment) => fragment.width));
      }
      const lines = new Set(fragments.map((fragment) => Math.round(fragment.top))).size;
      return {
        item: describe(element),
        font: style.fontSize,
        displayedCssPx: parseFloat(style.fontSize) * (stage.contains(element) ? scale : 1),
        rect: box(rect),
        lines,
        wrapsInFixedLabel: lines > 1 && element.matches('.hex-role-caption, .stat-bar-label, .skill-cd'),
        overflows: element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1,
        textBeyondBox: fragments.some((fragment) => fragment.left < rect.left - 1 || fragment.right > rect.right + 1)
      };
    });

  const targets = [...document.querySelectorAll(targetSelectors)].filter((element) => visible(element, safe))
    .map((element) => {
      const rect = element.getBoundingClientRect();
      const centerHit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
      return { item: describe(element), rect: box(rect), centerReceivesPointer: element.contains(centerHit) };
    });

  const labels = [...document.querySelectorAll('.hex-role-caption')].filter((element) => visible(element, safe));
  const overlappingHexLabels = [];
  labels.forEach((label, index) => {
    for (const neighbor of labels.slice(index + 1)) {
      if (intersects(label.getBoundingClientRect(), neighbor.getBoundingClientRect())) {
        overlappingHexLabels.push([describe(label), describe(neighbor)]);
      }
    }
  });

  return {
    viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio, zoom: window.visualViewport?.scale },
    available: box(safe),
    safeArea: { top: safe.top - outer.top, right: outer.right - safe.right,
      bottom: outer.bottom - safe.bottom, left: safe.left - outer.left },
    logical: { width: parseFloat(stageStyle.width), height: parseFloat(stageStyle.height) },
    viewportScale: scale,
    textSizeAdjust: stageStyle.textSizeAdjust ?? stageStyle.webkitTextSizeAdjust,
    tokens,
    text,
    targets,
    overlappingHexLabels,
    rosterNotes: '封存原畫、Phase 0.5 技能索引、專屬裝備。'
  };
}

// Loaded only with ?debug=layout. No DOM overlay and no polling.
window.showcaseLayout = Object.freeze({ snapshot });

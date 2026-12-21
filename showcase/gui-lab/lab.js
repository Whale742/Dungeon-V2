/* Dungeon Abyss 2.0 — Native HTML/CSS/JS 9-Slice GUI Lab */
(() => {
  'use strict';

  const ASSETS = [
    {
      id: 'btn-primary',
      name: '主要按鈕框',
      enName: 'Primary Button Frame',
      file: '../assets/gui/btn-primary.png',
      fileName: 'btn-primary.png',
      width: 746,
      height: 167,
      mode: '9-slice',
      defaultSlice: { top: 82, right: 164, bottom: 82, left: 164, fill: true },
      defaultScale: 0.43,
      defaultSize: { w: 360, h: 72 },
      minSize: { w: 180, h: 46 },
      maxSize: { w: 680, h: 140 },
      sampleLabel: '踏入深淵迷宮',
      presets: [
        { label: '緊湊主鈕', w: 220, h: 52 },
        { label: '標準主鈕', w: 360, h: 72 },
        { label: '寬幅召喚', w: 540, h: 76 },
        { label: '厚重典儀', w: 420, h: 112 }
      ]
    },
    {
      id: 'btn-secondary',
      name: '次要按鈕框',
      enName: 'Secondary Button Frame',
      file: '../assets/gui/btn-secondary.png',
      fileName: 'btn-secondary.png',
      width: 706,
      height: 107,
      mode: '9-slice',
      defaultSlice: { top: 52, right: 56, bottom: 52, left: 56, fill: true },
      defaultScale: 0.49,
      defaultSize: { w: 300, h: 52 },
      minSize: { w: 130, h: 36 },
      maxSize: { w: 640, h: 108 },
      sampleLabel: '返回公會大廳',
      presets: [
        { label: '精簡次鈕', w: 156, h: 42 },
        { label: '標準次鈕', w: 300, h: 52 },
        { label: '橫向長條', w: 500, h: 56 },
        { label: '加高操作', w: 360, h: 84 }
      ]
    },
    {
      id: 'panel-frame',
      name: '大型面板框',
      enName: 'Large Panel Frame',
      file: '../assets/gui/panel-frame.png',
      fileName: 'panel-frame.png',
      width: 726,
      height: 368,
      mode: '9-slice',
      defaultSlice: { top: 108, right: 108, bottom: 108, left: 108, fill: false },
      defaultScale: 0.48,
      defaultSize: { w: 480, h: 270 },
      minSize: { w: 180, h: 140 },
      maxSize: { w: 720, h: 460 },
      sampleLabel: '遠征小隊紀要',
      presets: [
        { label: '小提示框', w: 240, h: 164 },
        { label: '標準彈窗', w: 480, h: 270 },
        { label: '寬版清單', w: 660, h: 210 },
        { label: '直式角色卡', w: 310, h: 410 }
      ]
    },
    {
      id: 'hex-class-frame',
      name: '六角職業框',
      enName: 'Hexagonal Class Frame',
      file: '../assets/gui/hex-class-frame.png',
      fileName: 'hex-class-frame.png',
      width: 492,
      height: 413,
      mode: 'hex-overlay',
      defaultSlice: { top: 34, right: 136, bottom: 34, left: 136, fill: false },
      defaultScale: 0.4,
      defaultSize: { w: 180, h: 151 },
      minSize: { w: 84, h: 70 },
      maxSize: { w: 340, h: 285 },
      sampleLabel: '戰士 Warrior',
      presets: [
        { label: '蜂巢小格', w: 108, h: 91 },
        { label: '標準選角', w: 180, h: 151 },
        { label: '大型頭像', w: 244, h: 205 },
        { label: '高解析檢視', w: 316, h: 265 }
      ]
    },
    {
      id: 'slot-frame',
      name: '裝備／背包格',
      enName: 'Inventory Slot Frame',
      file: '../assets/gui/slot-frame.png',
      fileName: 'slot-frame.png',
      width: 316,
      height: 310,
      mode: '9-slice',
      defaultSlice: { top: 88, right: 88, bottom: 88, left: 88, fill: false },
      defaultScale: 0.34,
      defaultSize: { w: 112, h: 112 },
      minSize: { w: 64, h: 64 },
      maxSize: { w: 320, h: 320 },
      sampleLabel: '鋼鐵聖劍',
      presets: [
        { label: '迷你格 68', w: 68, h: 68 },
        { label: '背包格 112', w: 112, h: 112 },
        { label: '裝備欄 156', w: 156, h: 156 },
        { label: '橫向道具卡', w: 268, h: 128 }
      ]
    },
    {
      id: 'bar-frame',
      name: '生命／資源條框',
      enName: 'Health & Resource Bar Frame',
      file: '../assets/gui/bar-frame.png',
      fileName: 'bar-frame.png',
      width: 911,
      height: 119,
      mode: '9-slice-bar',
      defaultSlice: { top: 58, right: 144, bottom: 58, left: 144, fill: false },
      defaultScale: 0.35,
      defaultSize: { w: 460, h: 42 },
      minSize: { w: 180, h: 28 },
      maxSize: { w: 720, h: 80 },
      sampleLabel: 'HP 96 / 120',
      presets: [
        { label: '小怪血條', w: 210, h: 30 },
        { label: '隊員血條', w: 340, h: 38 },
        { label: '標準資源條', w: 460, h: 42 },
        { label: 'Boss 血條', w: 660, h: 58 }
      ]
    }
  ];

  const SAMPLE_PORTRAITS = [
    { name: '戰士', src: '../../public/assets/characters/portraits/Warrior.webp' },
    { name: '法師', src: '../../public/assets/characters/portraits/Mage.webp' },
    { name: '陰陽師', src: '../../public/assets/characters/portraits/Onmyoji.webp' },
    { name: '聖騎士', src: '../../public/assets/characters/portraits/Paladin.webp' }
  ];

  const SAMPLE_EQUIPS = [
    { name: '鋼鐵聖劍', src: '../../public/assets/equipment/exclusive/鋼鐵聖劍.webp' },
    { name: '虛空魔杖', src: '../../public/assets/equipment/exclusive/虛空魔杖.webp' },
    { name: '名刀・朧月', src: '../../public/assets/equipment/exclusive/名刀・朧月.webp' }
  ];

  // State
  const state = {
    assetIdx: 0,
    w: 360,
    h: 72,
    lockAspect: false,
    slice: { top: 82, right: 164, bottom: 82, left: 164, fill: true },
    borderScale: 0.43,
    repeat: 'stretch',
    showGuides: true,
    simState: 'idle',
    backdrop: 'obsidian',
    soundEnabled: true,
    barPercent: 78,
    barTheme: 'hp',
    hexPortraitIdx: 0,
    slotItemIdx: 0,
    clickCount: 0
  };

  // Subtle WebAudio metallic clink for tactile hover/press testing
  let audioCtx = null;
  function playUiTone(type) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'hover') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.045);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.08);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.095);
      }
    } catch {
      // Audio unavailable
    }
  }

  // DOM refs
  const $ = (id) => document.getElementById(id);
  const el = {
    assetList: $('assetList'),
    sizePresets: $('sizePresets'),
    sliderW: $('sliderW'),
    sliderH: $('sliderH'),
    valW: $('valW'),
    valH: $('valH'),
    chkLockAspect: $('chkLockAspect'),
    btnResetDefaults: $('btnResetDefaults'),
    sliceControlsSection: $('sliceControlsSection'),
    sliceTop: $('sliceTop'),
    sliceRight: $('sliceRight'),
    sliceBottom: $('sliceBottom'),
    sliceLeft: $('sliceLeft'),
    sliderBorderScale: $('sliderBorderScale'),
    valBorderScale: $('valBorderScale'),
    selectRepeat: $('selectRepeat'),
    chkShowGuides: $('chkShowGuides'),
    specialControlsSection: $('specialControlsSection'),
    specialHeading: $('specialHeading'),
    specialControlsBody: $('specialControlsBody'),
    statePills: $('statePills'),
    backdropPills: $('backdropPills'),
    stageAssetTitle: $('stageAssetTitle'),
    stageAssetMeta: $('stageAssetMeta'),
    liveDimReadout: $('liveDimReadout'),
    liveRatioReadout: $('liveRatioReadout'),
    stageViewport: $('stageViewport'),
    resizeShell: $('resizeShell'),
    liveComponentMount: $('liveComponentMount'),
    stageGuides: $('stageGuides'),
    resizeHandle: $('resizeHandle'),
    interactionToast: $('interactionToast'),
    sourceImg: $('sourceImg'),
    sourceDimText: $('sourceDimText'),
    sourceGuides: $('sourceGuides'),
    cssCodeBlock: $('cssCodeBlock'),
    copyFeedback: $('copyFeedback'),
    matrixGrid: $('matrixGrid'),
    galleryGrid: $('galleryGrid'),
    btnCopyCss: $('btnCopyCss'),
    btnSoundToggle: $('btnSoundToggle')
  };

  function currentAsset() {
    return ASSETS[state.assetIdx];
  }

  function computeBorderWidths(asset, targetW, targetH, slice, scale) {
    // Clamp border widths so opposite corners never collide even on tiny targets
    let bt = Math.round(slice.top * scale);
    let bb = Math.round(slice.bottom * scale);
    let bl = Math.round(slice.left * scale);
    let br = Math.round(slice.right * scale);

    if (asset.id === 'btn-primary' || asset.id === 'btn-secondary' || asset.id === 'bar-frame') {
      // Horizontal cap assets scale their cap thickness smoothly with height
      const hScale = targetH / asset.height;
      bt = Math.round(slice.top * hScale);
      bb = Math.round(slice.bottom * hScale);
      bl = Math.round(slice.left * hScale);
      br = Math.round(slice.right * hScale);
    }

    if (bt + bb > targetH) {
      const f = targetH / (bt + bb || 1);
      bt = Math.floor(bt * f);
      bb = Math.floor(bb * f);
    }
    if (bl + br > targetW) {
      const f = targetW / (bl + br || 1);
      bl = Math.floor(bl * f);
      br = Math.floor(br * f);
    }
    return { bt, br, bb, bl };
  }

  function buildElementForAsset(asset, w, h, interactive = true) {
    const simClass = state.simState === 'idle' ? '' : ` sim-${state.simState}`;
    const sliceStr = `${state.slice.top} ${state.slice.right} ${state.slice.bottom} ${state.slice.left}${state.slice.fill ? ' fill' : ''}`;
    const bw = computeBorderWidths(asset, w, h, state.slice, state.borderScale);
    const borderWidthCss = `${bw.bt}px ${bw.br}px ${bw.bb}px ${bw.bl}px`;

    if (asset.id === 'btn-primary' || asset.id === 'btn-secondary') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `abyss-btn${simClass}`;
      if (state.simState === 'disabled') btn.disabled = true;
      btn.style.width = `${w}px`;
      btn.style.height = `${h}px`;
      btn.style.borderWidth = borderWidthCss;
      btn.style.borderImageSource = `url("${asset.file}")`;
      btn.style.borderImageSlice = sliceStr;
      btn.style.borderImageWidth = borderWidthCss;
      btn.style.borderImageRepeat = state.repeat;
      btn.style.fontSize = `${Math.max(13, Math.min(24, Math.round(h * 0.28)))}px`;

      const span = document.createElement('span');
      span.className = 'abyss-btn-label';
      span.textContent = asset.sampleLabel;
      btn.appendChild(span);

      if (interactive) {
        btn.addEventListener('pointerenter', () => playUiTone('hover'));
        btn.addEventListener('click', () => {
          state.clickCount += 1;
          playUiTone('click');
          el.interactionToast.textContent = `已觸發「${asset.name}」按壓動效（第 ${state.clickCount} 次點擊，當前尺寸 ${state.w} × ${state.h}px）`;
        });
      }
      return { node: btn, bw };
    }

    if (asset.id === 'panel-frame') {
      const panel = document.createElement('div');
      panel.className = `abyss-panel${simClass}`;
      panel.style.width = `${w}px`;
      panel.style.height = `${h}px`;
      panel.style.borderWidth = borderWidthCss;
      panel.style.borderImageSource = `url("${asset.file}")`;
      panel.style.borderImageSlice = sliceStr;
      panel.style.borderImageWidth = borderWidthCss;
      panel.style.borderImageRepeat = state.repeat;

      const title = document.createElement('h3');
      title.className = 'panel-sample-title';
      title.textContent = '深淵遠征紀要';
      const body = document.createElement('p');
      body.className = 'panel-sample-copy';
      body.textContent = w < 280
        ? '四角青銅雕花鎖定，直邊平順延展。'
        : '四角青銅浮雕鎖定於固定切片區，四條黑鐵直邊隨任意長寬平順伸縮，中央透明區域可自由疊加內容。';
      panel.append(title, body);
      return { node: panel, bw };
    }

    if (asset.id === 'hex-class-frame') {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = `abyss-hex-tile${simClass}`;
      tile.style.width = `${w}px`;
      tile.style.height = `${h}px`;

      const portraitInfo = SAMPLE_PORTRAITS[state.hexPortraitIdx];
      const wrap = document.createElement('span');
      wrap.className = 'abyss-hex-portrait-wrap';
      const pImg = document.createElement('img');
      pImg.className = 'abyss-hex-portrait';
      pImg.src = portraitInfo.src;
      pImg.alt = portraitInfo.name;
      wrap.appendChild(pImg);

      const frameImg = document.createElement('img');
      frameImg.className = 'abyss-hex-frame-img';
      frameImg.src = asset.file;
      frameImg.alt = '';

      tile.append(wrap, frameImg);
      if (interactive) {
        tile.addEventListener('pointerenter', () => playUiTone('hover'));
        tile.addEventListener('click', () => {
          state.hexPortraitIdx = (state.hexPortraitIdx + 1) % SAMPLE_PORTRAITS.length;
          playUiTone('click');
          el.interactionToast.textContent = `已切換六角框預覽職業：${SAMPLE_PORTRAITS[state.hexPortraitIdx].name}`;
          renderAll();
        });
      }
      return { node: tile, bw: { bt: 0, br: 0, bb: 0, bl: 0 } };
    }

    if (asset.id === 'slot-frame') {
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = `abyss-slot${simClass}`;
      slot.style.width = `${w}px`;
      slot.style.height = `${h}px`;
      slot.style.borderWidth = borderWidthCss;
      slot.style.borderImageSource = `url("${asset.file}")`;
      slot.style.borderImageSlice = sliceStr;
      slot.style.borderImageWidth = borderWidthCss;
      slot.style.borderImageRepeat = state.repeat;

      const eq = SAMPLE_EQUIPS[state.slotItemIdx];
      const img = document.createElement('img');
      img.className = 'abyss-slot-item';
      img.src = eq.src;
      img.alt = eq.name;
      slot.appendChild(img);

      if (interactive) {
        slot.addEventListener('pointerenter', () => playUiTone('hover'));
        slot.addEventListener('click', () => {
          state.slotItemIdx = (state.slotItemIdx + 1) % SAMPLE_EQUIPS.length;
          playUiTone('click');
          el.interactionToast.textContent = `已切換裝備格展示道具：${SAMPLE_EQUIPS[state.slotItemIdx].name}`;
          renderAll();
        });
      }
      return { node: slot, bw };
    }

    // bar-frame
    const bar = document.createElement('div');
    bar.className = `abyss-bar${simClass}`;
    bar.style.width = `${w}px`;
    bar.style.height = `${h}px`;

    const track = document.createElement('div');
    track.className = 'abyss-bar-track';
    const insetX = Math.max(8, Math.round(bw.bl * 0.52));
    const insetY = Math.max(4, Math.round(h * 0.24));
    track.style.left = `${insetX}px`;
    track.style.right = `${insetX}px`;
    track.style.top = `${insetY}px`;
    track.style.bottom = `${insetY}px`;

    const fill = document.createElement('div');
    fill.className = `abyss-bar-fill abyss-bar-fill--${state.barTheme}`;
    fill.style.transform = `scaleX(${state.barPercent / 100})`;
    track.appendChild(fill);

    const frame = document.createElement('div');
    frame.className = 'abyss-bar-frame';
    frame.style.borderWidth = borderWidthCss;
    frame.style.borderImageSource = `url("${asset.file}")`;
    frame.style.borderImageSlice = sliceStr;
    frame.style.borderImageWidth = borderWidthCss;
    frame.style.borderImageRepeat = state.repeat;

    const label = document.createElement('div');
    label.className = 'abyss-bar-text';
    const maxVal = state.barTheme === 'hp' ? 120 : 100;
    const curVal = Math.round((state.barPercent / 100) * maxVal);
    const tagMap = { hp: 'HP', shield: 'SHIELD', arcane: 'MP', amber: 'WILL' };
    label.textContent = `${tagMap[state.barTheme]} ${curVal} / ${maxVal}`;

    bar.append(track, frame, label);
    return { node: bar, bw };
  }

  function updateGuideLines(overlayEl, topPx, rightPx, bottomPx, leftPx, totalW, totalH, show) {
    overlayEl.classList.toggle('is-hidden', !show);
    const t = overlayEl.querySelector('.guide-top');
    const b = overlayEl.querySelector('.guide-bottom');
    const l = overlayEl.querySelector('.guide-left');
    const r = overlayEl.querySelector('.guide-right');
    t.style.top = `${(topPx / totalH) * 100}%`;
    b.style.bottom = `${(bottomPx / totalH) * 100}%`;
    l.style.left = `${(leftPx / totalW) * 100}%`;
    r.style.right = `${(rightPx / totalW) * 100}%`;
  }

  function generateCssSnippet(asset, bw) {
    if (asset.mode === 'hex-overlay') {
      return `/* 六角職業框採等比覆蓋 + clip-path 裁切頭像 */
.hex-class-tile {
  width: ${state.w}px;
  aspect-ratio: ${asset.width} / ${asset.height};
  position: relative;
}
.hex-class-portrait {
  clip-path: polygon(25.5% 1.5%, 74.5% 1.5%, 98% 50%, 74.5% 98.5%, 25.5% 98.5%, 2% 50%);
}`;
    }
    const fillKw = state.slice.fill ? ' fill' : '';
    return `.ui-${asset.id} {
  width: ${state.w}px;
  height: ${state.h}px;
  border-style: solid;
  border-color: transparent;
  border-width: ${bw.bt}px ${bw.br}px ${bw.bb}px ${bw.bl}px;
  border-image-source: url("../assets/gui/${asset.fileName}");
  border-image-slice: ${state.slice.top} ${state.slice.right} ${state.slice.bottom} ${state.slice.left}${fillKw};
  border-image-width: ${bw.bt}px ${bw.br}px ${bw.bb}px ${bw.bl}px;
  border-image-repeat: ${state.repeat};
}`;
  }

  function renderSpecialControls(asset) {
    if (asset.id === 'bar-frame') {
      el.specialControlsSection.hidden = false;
      el.specialHeading.textContent = '資源條數值與樣式';
      el.specialControlsBody.innerHTML = `
        <div class="control-row">
          <label for="barPctSlider">填充百分比</label>
          <span class="mono-val" id="barPctVal">${state.barPercent}%</span>
        </div>
        <input type="range" id="barPctSlider" min="0" max="100" value="${state.barPercent}" />
        <div class="preset-row" style="margin-top:8px;">
          <button type="button" class="pill-btn ${state.barTheme === 'hp' ? 'is-active' : ''}" data-btheme="hp">緋紅生命</button>
          <button type="button" class="pill-btn ${state.barTheme === 'shield' ? 'is-active' : ''}" data-btheme="shield">琉璃護盾</button>
          <button type="button" class="pill-btn ${state.barTheme === 'arcane' ? 'is-active' : ''}" data-btheme="arcane">奧術魔力</button>
          <button type="button" class="pill-btn ${state.barTheme === 'amber' ? 'is-active' : ''}" data-btheme="amber">琥珀戰意</button>
        </div>
      `;
      $('barPctSlider').addEventListener('input', (e) => {
        state.barPercent = Number(e.target.value);
        $('barPctVal').textContent = `${state.barPercent}%`;
        renderStageAndMatrix();
      });
      el.specialControlsBody.querySelectorAll('[data-btheme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.barTheme = btn.dataset.btheme;
          renderAll();
        });
      });
    } else if (asset.id === 'hex-class-frame') {
      el.specialControlsSection.hidden = false;
      el.specialHeading.textContent = '封存職業頭像套用';
      el.specialControlsBody.innerHTML = `
        <div class="preset-row">
          ${SAMPLE_PORTRAITS.map((p, i) => `
            <button type="button" class="pill-btn ${state.hexPortraitIdx === i ? 'is-active' : ''}" data-pidx="${i}">${p.name}</button>
          `).join('')}
        </div>
      `;
      el.specialControlsBody.querySelectorAll('[data-pidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.hexPortraitIdx = Number(btn.dataset.pidx);
          renderAll();
        });
      });
    } else if (asset.id === 'slot-frame') {
      el.specialControlsSection.hidden = false;
      el.specialHeading.textContent = '封存專屬裝備預覽';
      el.specialControlsBody.innerHTML = `
        <div class="preset-row">
          ${SAMPLE_EQUIPS.map((eq, i) => `
            <button type="button" class="pill-btn ${state.slotItemIdx === i ? 'is-active' : ''}" data-eidx="${i}">${eq.name}</button>
          `).join('')}
        </div>
      `;
      el.specialControlsBody.querySelectorAll('[data-eidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.slotItemIdx = Number(btn.dataset.eidx);
          renderAll();
        });
      });
    } else {
      el.specialControlsSection.hidden = true;
      el.specialControlsBody.innerHTML = '';
    }
  }

  function selectAsset(idx) {
    state.assetIdx = idx;
    const asset = currentAsset();
    state.w = asset.defaultSize.w;
    state.h = asset.defaultSize.h;
    state.slice = { ...asset.defaultSlice };
    state.borderScale = asset.defaultScale;
    state.lockAspect = asset.mode === 'hex-overlay';

    el.sliderW.min = asset.minSize.w;
    el.sliderW.max = asset.maxSize.w;
    el.sliderH.min = asset.minSize.h;
    el.sliderH.max = asset.maxSize.h;
    el.chkLockAspect.checked = state.lockAspect;

    el.sliceControlsSection.hidden = asset.mode === 'hex-overlay';
    renderAll();
  }

  function renderAssetTabs() {
    el.assetList.innerHTML = '';
    ASSETS.forEach((asset, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = `asset-tab${idx === state.assetIdx ? ' is-selected' : ''}`;
      btn.setAttribute('aria-selected', idx === state.assetIdx ? 'true' : 'false');
      btn.innerHTML = `
        <img class="asset-tab-thumb" src="${asset.file}" alt="" />
        <span>
          <span class="asset-tab-name">${asset.name}</span>
          <span class="asset-tab-dims">${asset.width} × ${asset.height} px</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        playUiTone('hover');
        selectAsset(idx);
      });
      el.assetList.appendChild(btn);
    });
  }

  function renderPresets(asset) {
    el.sizePresets.innerHTML = '';
    asset.presets.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.textContent = `${p.label} (${p.w}×${p.h})`;
      btn.addEventListener('click', () => {
        state.w = p.w;
        state.h = p.h;
        playUiTone('hover');
        renderStageAndMatrix();
      });
      el.sizePresets.appendChild(btn);
    });
  }

  function renderStageAndMatrix() {
    const asset = currentAsset();

    // Sync sliders & numeric inputs
    el.sliderW.value = state.w;
    el.sliderH.value = state.h;
    el.valW.textContent = `${state.w}px`;
    el.valH.textContent = `${state.h}px`;
    el.sliceTop.value = state.slice.top;
    el.sliceRight.value = state.slice.right;
    el.sliceBottom.value = state.slice.bottom;
    el.sliceLeft.value = state.slice.left;
    el.sliderBorderScale.value = state.borderScale;
    el.valBorderScale.textContent = `${state.borderScale.toFixed(2)}×`;
    el.selectRepeat.value = state.repeat;

    // Header metadata
    el.stageAssetTitle.textContent = `${asset.name} (${asset.enName})`;
    el.stageAssetMeta.textContent =
      asset.mode === 'hex-overlay'
        ? `原圖 ${asset.width} × ${asset.height} px — 六角幾何框採等比覆蓋與 clip-path 裁切，點擊可切換封存職業頭像`
        : `原圖 ${asset.width} × ${asset.height} px — 拖曳右下角手把即可即時拉寬／拉高，或直接滑鼠懸停與按壓測試`;
    el.liveDimReadout.textContent = `${state.w} × ${state.h} px`;
    el.liveRatioReadout.textContent = `${(state.w / state.h).toFixed(2)} : 1`;

    // Stage live component
    el.liveComponentMount.innerHTML = '';
    const { node, bw } = buildElementForAsset(asset, state.w, state.h, true);
    el.liveComponentMount.appendChild(node);

    // Stage slice guides
    const showGuideOnStage = state.showGuides && asset.mode !== 'hex-overlay';
    updateGuideLines(el.stageGuides, bw.bt, bw.br, bw.bb, bw.bl, state.w, state.h, showGuideOnStage);

    // Source image + guides
    el.sourceImg.src = asset.file;
    el.sourceDimText.textContent = `${asset.width} × ${asset.height} px`;
    updateGuideLines(
      el.sourceGuides,
      state.slice.top,
      state.slice.right,
      state.slice.bottom,
      state.slice.left,
      asset.width,
      asset.height,
      showGuideOnStage
    );

    // CSS code output
    el.cssCodeBlock.textContent = generateCssSnippet(asset, bw);

    // Multi-aspect matrix
    el.matrixGrid.innerHTML = '';
    asset.presets.forEach((p) => {
      const cell = document.createElement('div');
      cell.className = 'matrix-cell';
      const head = document.createElement('div');
      head.className = 'matrix-cell-head';
      head.innerHTML = `<span>${p.label}</span><span class="mono-val">${p.w} × ${p.h} px</span>`;

      const stage = document.createElement('div');
      stage.className = `matrix-cell-stage bg-${state.backdrop}`;
      // Fit neatly if preset exceeds narrow cell
      const previewScale = p.w > 380 ? 380 / p.w : 1;
      const built = buildElementForAsset(
        asset,
        Math.round(p.w * previewScale),
        Math.round(p.h * previewScale),
        true
      );
      stage.appendChild(built.node);
      cell.append(head, stage);
      el.matrixGrid.appendChild(cell);
    });
  }

  function renderGallery() {
    el.galleryGrid.innerHTML = '';
    ASSETS.forEach((asset, idx) => {
      const card = document.createElement('div');
      card.className = 'gallery-item';
      card.innerHTML = `
        <div class="gallery-thumb-box bg-checker">
          <img src="${asset.file}" alt="${asset.name}" />
        </div>
        <div class="gallery-item-foot">
          <div>
            <div class="gallery-item-name">${asset.name}</div>
            <span class="gallery-item-file">${asset.fileName} · ${asset.width}×${asset.height}</span>
          </div>
          <a class="mini-btn" href="${asset.file}" download="${asset.fileName}">下載 PNG</a>
        </div>
      `;
      card.querySelector('.gallery-thumb-box').addEventListener('click', () => {
        selectAsset(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      el.galleryGrid.appendChild(card);
    });
  }

  function renderAll() {
    const asset = currentAsset();
    renderAssetTabs();
    renderPresets(asset);
    renderSpecialControls(asset);
    renderStageAndMatrix();
  }

  // Event wiring
  el.sliderW.addEventListener('input', () => {
    const asset = currentAsset();
    state.w = Number(el.sliderW.value);
    if (state.lockAspect) {
      state.h = Math.max(asset.minSize.h, Math.min(asset.maxSize.h, Math.round(state.w * (asset.height / asset.width))));
    }
    renderStageAndMatrix();
  });

  el.sliderH.addEventListener('input', () => {
    const asset = currentAsset();
    state.h = Number(el.sliderH.value);
    if (state.lockAspect) {
      state.w = Math.max(asset.minSize.w, Math.min(asset.maxSize.w, Math.round(state.h * (asset.width / asset.height))));
    }
    renderStageAndMatrix();
  });

  el.chkLockAspect.addEventListener('change', () => {
    state.lockAspect = el.chkLockAspect.checked;
  });

  el.btnResetDefaults.addEventListener('click', () => {
    selectAsset(state.assetIdx);
  });

  ['Top', 'Right', 'Bottom', 'Left'].forEach((dir) => {
    const key = dir.toLowerCase();
    el[`slice${dir}`].addEventListener('input', (e) => {
      const asset = currentAsset();
      const maxLim = key === 'top' || key === 'bottom' ? Math.floor(asset.height / 2) : Math.floor(asset.width / 2);
      state.slice[key] = Math.max(0, Math.min(maxLim, Number(e.target.value) || 0));
      renderStageAndMatrix();
    });
  });

  el.sliderBorderScale.addEventListener('input', () => {
    state.borderScale = Number(el.sliderBorderScale.value);
    renderStageAndMatrix();
  });

  el.selectRepeat.addEventListener('change', () => {
    state.repeat = el.selectRepeat.value;
    renderStageAndMatrix();
  });

  el.chkShowGuides.addEventListener('change', () => {
    state.showGuides = el.chkShowGuides.checked;
    renderStageAndMatrix();
  });

  el.statePills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-state]');
    if (!btn) return;
    state.simState = btn.dataset.state;
    el.statePills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderStageAndMatrix();
  });

  el.backdropPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bg]');
    if (!btn) return;
    state.backdrop = btn.dataset.bg;
    el.backdropPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
    el.stageViewport.className = `stage-viewport bg-${state.backdrop}`;
    renderStageAndMatrix();
  });

  el.btnCopyCss.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.cssCodeBlock.textContent);
      el.copyFeedback.textContent = '已複製到剪貼簿';
      setTimeout(() => {
        el.copyFeedback.textContent = 'border-image';
      }, 1800);
    } catch {
      el.copyFeedback.textContent = '請手動選取複製';
    }
  });

  el.btnSoundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    el.btnSoundToggle.setAttribute('aria-pressed', String(state.soundEnabled));
    el.btnSoundToggle.textContent = state.soundEnabled ? '音效：開啟' : '音效：靜音';
  });

  // Draggable resize handle on stage
  let dragState = null;
  el.resizeHandle.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.resizeHandle.setPointerCapture(e.pointerId);
    dragState = { startX: e.clientX, startY: e.clientY, startW: state.w, startH: state.h };
  });

  el.resizeHandle.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const asset = currentAsset();
    const dx = (e.clientX - dragState.startX) * 2;
    const dy = (e.clientY - dragState.startY) * 2;
    let nextW = Math.max(asset.minSize.w, Math.min(asset.maxSize.w, Math.round(dragState.startW + dx)));
    let nextH = Math.max(asset.minSize.h, Math.min(asset.maxSize.h, Math.round(dragState.startH + dy)));
    if (state.lockAspect) {
      nextH = Math.max(asset.minSize.h, Math.min(asset.maxSize.h, Math.round(nextW * (asset.height / asset.width))));
    }
    state.w = nextW;
    state.h = nextH;
    renderStageAndMatrix();
  });

  el.resizeHandle.addEventListener('pointerup', () => {
    dragState = null;
  });

  // Init
  renderGallery();
  selectAsset(0);
})();

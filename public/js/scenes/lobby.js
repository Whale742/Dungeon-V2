/* Dungeon Abyss 2.0 — Standalone Lobby Showcase Controller
   Supports: Parchment Stamp -> Upward Camera Pan -> Cutout Silhouette Lobby -> Rightward Camera Pan to Hall of Heroes */
(() => {
  const viewportStage = document.getElementById('viewportStage');
  const touchInput = window.matchMedia('(any-pointer: coarse)');
  'use strict';

  // Authoritative 15-class data sourced from shared module public/js/core/roles-data.js
  const ROLES_DATA = window.DUNGEON_ROLES_DATA;
  const COMING_SOON_ILLUST = ROLES_DATA.COMING_SOON_ILLUST;
  const ROLES = ROLES_DATA.ROLES;

  const RANDOM_ALIASES = [
    '灰燼守望者', '黑鐵行者', '霧廊旅人', '古銅鑄劍師',
    '深淵抄本者', '孤燈探勘者', '鏽甲老兵', '星塵拾遺者'
  ];

  const state = {
    phase: 'recruitment', // 'recruitment' | 'transitioning' | 'lobby' | 'roster' | 'party'
    adventurerName: '',
    audioEnabled: true,
    live2dEnabled: true, // Default: Dynamic Live2D mode
    cinemaOpenedAt: 0,
    generatedRoomCode: '',
    selectedRoleIdx: null, // null = unselected initial state (uses coming soon.png)
    roomRequestPending: false,
    cameraPanVx: 0,
    cameraPanVy: 0
  };

  // Archived UI audio
  const sfxPaperOpen = new Audio('../assets/sound/ui/paper.mp3');
  const sfxPaperClose = new Audio('../assets/sound/ui/paper_close.mp3');
  const sfxClickNormal = new Audio('../assets/sound/ui/click-normal.mp3');
  const sfxClickCancel = new Audio('../assets/sound/ui/click-cancel.mp3');
  const sfxSwoosh = new Audio('../assets/sound/sfx/swoosh.mp3');
  const sfxSwooshTransition = new Audio('../assets/sound/ui/swoosh-transition.mp3');
  const sfxSwooshBack = new Audio('../assets/sound/ui/swoosh-back.mp3');
  const sfxSignature = new Audio('../assets/sound/ui/signature.mp3');
  const sfxStamp = new Audio('../assets/sound/ui/stamp.mp3');
  sfxPaperOpen.volume = 0.55;
  sfxPaperClose.volume = 0.6;
  sfxClickNormal.volume = 0.6;
  sfxClickCancel.volume = 0.6;
  sfxSwoosh.volume = 0.32;
  sfxSwooshTransition.volume = 0.55;
  sfxSwooshBack.volume = 0.55;
  sfxSignature.volume = 0.65;
  sfxStamp.volume = 0.72;

  function playArchivedAudio(audioObj) {
    if (!state.audioEnabled) return;
    try {
      audioObj.currentTime = 0;
      audioObj.play().catch(() => {});
    } catch {
      // ignore autoplay restriction
    }
  }

  function playStampImpactSfx() {
    playArchivedAudio(sfxStamp);
  }

  function playQuillScratchSfx() {
    playArchivedAudio(sfxSignature);
  }

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    lobbyAspectBox: $('lobbyAspectBox'),
    recruitmentOverlay: $('recruitmentOverlay'),
    parchmentCarrier: $('parchmentCarrier'),
    charterForm: $('charterForm'),
    nameInput: $('adventurerNameInput'),
    btnRandomName: $('btnRandomName'),
    charterError: $('charterError'),
    btnSignCharter: $('btnSignCharter'),
    deskAspectBox: $('deskAspectBox'),
    deskQuill: $('deskQuill'),
    signatureInkText: $('signatureInkText'),
    quillPenRig: $('quillPenRig'),
    waxSealRig: $('waxSealRig'),
    hudPlayerName: $('hudPlayerName'),
    btnReplayIntro: $('btnReplayIntro'),
    btnToggleAudio: $('btnToggleAudio'),
    btnBackToLobby: $('btnBackToLobby'),
    btnToggleLive2D: $('btnToggleLive2D'),
    btnReplayEntrance: $('btnReplayEntrance'),
    rosterCounter: $('rosterCounter'),
    rosterScene: $('rosterScene'),
    live2dStageLayer: $('live2dStageLayer'),
    live2dBgFx: $('live2dBgFx'),
    live2dMesh: $('live2dMesh'),
    live2dFgFx: $('live2dFgFx'),
    heroActionBadge: $('heroActionBadge'),
    lobbyScene: document.querySelector('.scene-lobby'),
    hotspotJoin: $('hotspotJoin'),
    corridorTransition: $('corridorTransition'),
    corridorBlackout: $('corridorBlackout'),
    partyRoomScene: $('partyRoomScene'),
    modalGate: $('modalGate'),
    tutorialTableScene: $('tutorialTableScene'),
    grimoireBook: $('grimoireBook'),
    grimoireTabs: $('grimoireTabs'),
    tutorialPageIndicator: $('tutorialPageIndicator'),
    btnBackFromTutorial: $('btnBackFromTutorial'),
    btnTutorialPrev: $('btnTutorialPrev'),
    btnTutorialNext: $('btnTutorialNext'),
    btnGateChooseCreate: $('btnGateChooseCreate'),
    btnGateChooseJoin: $('btnGateChooseJoin'),
    btnBackToGateFromCreate: $('btnBackToGateFromCreate'),
    btnBackToGateFromJoin: $('btnBackToGateFromJoin'),
    btnConfirmJoinRoom: $('btnConfirmJoinRoom'),
    modalCreate: $('modalCreate'),
    modalJoin: $('modalJoin'),
    generatedRoomSlots: $('generatedRoomSlots'),
    createHostName: $('createHostName'),
    createRoomMsg: $('createRoomMsg'),
    btnCopyRoomCode: $('btnCopyRoomCode'),
    btnRerollRoomCode: $('btnRerollRoomCode'),
    btnConfirmCreateRoom: $('btnConfirmCreateRoom'),
    joinRoomForm: $('joinRoomForm'),
    joinSlotRow: $('joinSlotRow'),
    joinCodeInput: $('joinCodeHiddenInput'),
    joinRoomMsg: $('joinRoomMsg'),
    honeycombGrid: $('honeycombGrid'),
    heroIllustStage: $('heroIllustStage'),
    detailIllustration: $('detailIllustration'),
    heroMysteryOverlay: $('heroMysteryOverlay'),
    mysteryBadgeText: $('mysteryBadgeText'),
    detailName: $('detailName'),
    detailEnName: $('detailEnName'),
    detailDmgType: $('detailDmgType'),
    detailLore: $('detailLore'),
    detailStatBars: $('detailStatBars'),
    detailSkillList: $('detailSkillList'),
    detailEquipGrid: $('detailEquipGrid'),
    particlesCanvas: $('particlesCanvas')
  };

  // =========================================================
  // 2D CAMERA TRANSITIONS: DESK -> UP LOBBY <-> RIGHT ROSTER
  // =========================================================
  let recruitmentTimers = [];
  let quillFrameId = 0;

  function clearRecruitmentTimers() {
    recruitmentTimers.forEach((id) => clearTimeout(id));
    recruitmentTimers = [];
    if (quillFrameId) {
      cancelAnimationFrame(quillFrameId);
      quillFrameId = 0;
    }
    sfxSignature.pause();
    sfxSignature.currentTime = 0;
    sfxStamp.pause();
    sfxStamp.currentTime = 0;
  }

  function animateQuillWriting(playerName, onComplete) {
    el.signatureInkText.textContent = playerName;
    el.charterForm.classList.add('is-signing');
    el.parchmentCarrier.dataset.stage = 'writing';

    function finish() {
      quillFrameId = 0;
      el.deskQuill.classList.remove('is-in-flight');
      el.quillPenRig.hidden = true;
      el.signatureInkText.style.clipPath = 'inset(0)';
      el.parchmentCarrier.dataset.stage = 'paused';
      onComplete();
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    el.signatureInkText.style.clipPath = 'inset(0 100% 0 0)';
    el.deskQuill.classList.add('is-in-flight');
    el.quillPenRig.hidden = false;

    const charCount = Math.max(2, [...playerName].length);
    const writeMs = Math.min(1950, Math.max(1350, charCount * 280));
    const strokes = Math.max(5, charCount * 2.4);
    const start = performance.now();
    let scratchPlayed = false;

    function move(from, to, progress, arc = 0) {
      const p = progress * progress * (3 - 2 * progress);
      const x = from.x + (to.x - from.x) * p;
      const y = from.y + (to.y - from.y) * p - arc * Math.sin(Math.PI * p);
      const angle = from.angle + (to.angle - from.angle) * p;
      const scale = from.scale + (to.scale - from.scale) * p;
      el.quillPenRig.style.transform =
        `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scale(${scale})`;
    }

    function step(now) {
      const elapsed = Math.max(0, now - start);
      const desk = el.deskAspectBox.getBoundingClientRect();
      const overlay = el.recruitmentOverlay.getBoundingClientRect();
      const text = el.signatureInkText.getBoundingClientRect();
      const toLogical = viewportStage.clientWidth / viewportStage.getBoundingClientRect().width;
      const deskScale = desk.width * toLogical / 1344;
      const writingScale = Math.min(0.85, deskScale * 0.66);

      // Artwork coordinates refer to the nib at rest and the center of the bottle opening.
      const deskX = (desk.left - overlay.left) * toLogical;
      const deskY = (desk.top - overlay.top) * toLogical;
      const rest = { x: deskX + 1031 * deskScale, y: deskY + 352 * deskScale, angle: 0, scale: deskScale };
      const ink = { x: deskX + 1058 * deskScale, y: deskY + 188 * deskScale, angle: -53, scale: writingScale };
      const aboveInk = { ...ink, y: ink.y - 24 * deskScale, angle: -47 };
      const line = {
        x: (text.left - overlay.left) * toLogical,
        y: (text.bottom - overlay.top) * toLogical - 3,
        angle: -12,
        scale: writingScale
      };
      const lineEnd = { ...line, x: line.x + text.width * toLogical };

      const writeStart = 1250;
      const writeEnd = writeStart + writeMs;
      if (elapsed < 430) {
        move(rest, aboveInk, elapsed / 430, 18);
      } else if (elapsed < 550) {
        move(aboveInk, ink, (elapsed - 430) / 120);
      } else if (elapsed < 710) {
        move(ink, ink, 0);
      } else if (elapsed < 830) {
        move(ink, aboveInk, (elapsed - 710) / 120);
      } else if (elapsed < writeStart) {
        move(aboveInk, line, (elapsed - 830) / (writeStart - 830), 30);
      } else if (elapsed < writeEnd) {
        if (!scratchPlayed) {
          scratchPlayed = true;
          playQuillScratchSfx(writeMs);
        }
        const u = (elapsed - writeStart) / writeMs;
        const p = u * u * (3 - 2 * u);
        const stroke = u * strokes * 2 * Math.PI;
        const motion = Math.sin(Math.PI * u) * Math.sin(stroke);
        const nib = {
          ...line,
          x: line.x + (lineEnd.x - line.x) * p,
          y: line.y + motion * 4,
          angle: line.angle + motion * 6,
        };
        move(nib, nib, 0);
        el.signatureInkText.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`;
      } else if (elapsed < writeEnd + 460) {
        el.signatureInkText.style.clipPath = 'inset(0)';
        move(lineEnd, rest, (elapsed - writeEnd) / 460, 58);
      } else {
        finish();
        return;
      }

      quillFrameId = requestAnimationFrame(step);
    }

    step(start);
  }

  function triggerRecruitmentSequence(playerName) {
    if (state.phase !== 'recruitment') return;
    clearRecruitmentTimers();
    state.phase = 'transitioning';
    state.adventurerName = playerName;
    el.hudPlayerName.textContent = playerName;
    el.createHostName.textContent = playerName;

    el.nameInput.readOnly = true;
    el.btnSignCharter.disabled = true;
    el.btnRandomName.disabled = true;

    // 1. Dip the quill in ink and sign the parchment.
    animateQuillWriting(playerName, () => {
      // 2. Deliberate beat (~750ms) after writing completes so the signed name rests visibly before stamping
      const stampDelay = 750;

      recruitmentTimers.push(
        setTimeout(() => {
          el.parchmentCarrier.dataset.stage = 'stamped';
          el.waxSealRig.classList.remove('is-slamming');
          void el.waxSealRig.offsetWidth;
          el.waxSealRig.classList.add('is-slamming');

          recruitmentTimers.push(
            setTimeout(() => {
              playStampImpactSfx();
              el.parchmentCarrier.classList.add('is-stamped');
            }, 115)
          );

          // 3. After wax seal settles (~980ms), parchment glides downward + upward camera pan to Grand Guild Hall
          recruitmentTimers.push(
            setTimeout(() => {
              el.parchmentCarrier.dataset.stage = 'sliding-out';
              playArchivedAudio(sfxPaperClose);
              el.parchmentCarrier.classList.add('is-sliding-out');
              document.body.classList.add('camera-lobby');
              state.cameraPanVy = 7.5;
            }, 980)
          );

          // 4. Arrive in Guild Hall & cleanly hide recruitment overlay
          recruitmentTimers.push(
            setTimeout(() => {
              state.cameraPanVy = 0;
              state.phase = 'lobby';
              document.body.classList.remove('phase-recruitment');
              document.body.classList.add('phase-lobby');
              el.recruitmentOverlay.hidden = true;
            }, 2280)
          );
        }, stampDelay)
      );
    });
  }

  function panRightToRoster() {
    if (state.phase !== 'lobby') return;
    closeAllModals();
    state.phase = 'transitioning';
    el.lobbyAspectBox.style.transform = '';
    playArchivedAudio(sfxSwooshTransition);

    document.body.classList.remove('phase-lobby', 'camera-lobby');
    document.body.classList.add('camera-roster');
    // Sweep particles leftward while camera glides rightward into Hall of Heroes
    state.cameraPanVx = -9.5;

    setTimeout(() => {
      state.cameraPanVx = 0;
      state.phase = 'roster';
      document.body.classList.add('phase-roster');
      if (state.live2dEnabled && ROLES[state.selectedRoleIdx]) {
        showAnimatedRole(ROLES[state.selectedRoleIdx], false);
      }
    }, 860);
  }

  function panLeftToLobby() {
    if (state.phase !== 'roster') return;
    el.rosterScene.classList.remove('is-entrance-shrink-reveal');
    setEntranceLayout(false);
    if (live2dStage) live2dStage.clear();
    el.live2dStageLayer.hidden = true;
    el.detailIllustration.classList.remove('is-hidden-for-live2d');
    state.phase = 'transitioning';
    playArchivedAudio(sfxSwooshBack);

    document.body.classList.remove('phase-roster', 'camera-roster');
    document.body.classList.add('camera-lobby');
    state.cameraPanVx = 9.5;

    setTimeout(() => {
      state.cameraPanVx = 0;
      state.phase = 'lobby';
      document.body.classList.add('phase-lobby');
    }, 860);
  }

  function resetToRecruitmentIntro() {
    clearRecruitmentTimers();
    closeAllModals();
    state.phase = 'recruitment';
    state.cameraPanVx = 0;
    state.cameraPanVy = 0;
    el.lobbyAspectBox.style.transform = '';

    el.recruitmentOverlay.hidden = false;
    document.body.classList.remove('phase-lobby', 'phase-roster', 'camera-lobby', 'camera-roster');
    document.body.classList.add('phase-recruitment');

    el.parchmentCarrier.dataset.stage = 'idle';
    el.charterForm.classList.remove('is-signing');
    el.signatureInkText.textContent = '';
    el.signatureInkText.style.clipPath = 'inset(0 100% 0 0)';
    el.deskQuill.classList.remove('is-in-flight');
    el.quillPenRig.hidden = true;
    el.parchmentCarrier.classList.remove('is-sliding-out', 'is-stamped');
    el.waxSealRig.classList.remove('is-slamming');
    el.nameInput.readOnly = false;
    el.btnSignCharter.disabled = false;
    el.btnRandomName.disabled = false;
    el.charterError.textContent = '';

    playArchivedAudio(sfxPaperOpen);
    if (!touchInput.matches) setTimeout(() => el.nameInput.focus(), 400);
  }

  el.charterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cleaned = el.nameInput.value.trim();
    if (!cleaned) {
      el.charterError.textContent = '請先以羽筆署下您的冒險者名號，方可蓋印入會。';
      el.nameInput.focus();
      return;
    }
    el.charterError.textContent = '';
    playArchivedAudio(sfxClickNormal);
    triggerRecruitmentSequence(cleaned);
  });

  el.btnRandomName.addEventListener('click', () => {
    const pick = RANDOM_ALIASES[Math.floor(Math.random() * RANDOM_ALIASES.length)];
    el.nameInput.value = pick;
    el.charterError.textContent = '';
    playArchivedAudio(sfxClickNormal);
    el.nameInput.focus();
  });

  el.btnReplayIntro.addEventListener('click', () => {
    playArchivedAudio(sfxClickNormal);
    resetToRecruitmentIntro();
  });
  el.btnBackToLobby.addEventListener('click', () => {
    playArchivedAudio(sfxClickCancel);
    panLeftToLobby();
  });

  el.btnToggleAudio.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    if (state.audioEnabled) playArchivedAudio(sfxClickNormal);
    el.btnToggleAudio.setAttribute('aria-pressed', String(state.audioEnabled));
    const label = state.audioEnabled ? '音效：開' : '音效：靜音';
    el.btnToggleAudio.setAttribute('aria-label', label);
    el.btnToggleAudio.title = state.audioEnabled ? '音效：開（點擊靜音）' : '音效：靜音（點擊開啟）';
    window.AbyssGuiIcons?.setIcon(el.btnToggleAudio, state.audioEnabled ? 'volume-on' : 'volume-off');
  });

  $('btnToggleFullscreen')?.addEventListener('click', () => {
    playArchivedAudio(sfxClickNormal);
  });

  // =========================================================
  // CUTOUT OBJECT BUTTONS & ROOM MODALS
  // =========================================================
  function generateRoomCode() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return code;
  }

  function renderGeneratedRoomCode() {
    state.generatedRoomCode = generateRoomCode();
    el.generatedRoomSlots.innerHTML = '';
    for (const ch of state.generatedRoomCode) {
      const box = document.createElement('span');
      box.className = 'abyss-ui-slot code-char-slot';
      box.textContent = ch;
      el.generatedRoomSlots.appendChild(box);
    }
    el.createRoomMsg.textContent = '';
  }

  function renderJoinSlots(value) {
    const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    el.joinCodeInput.value = clean;
    el.joinSlotRow.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const box = document.createElement('span');
      box.className = 'abyss-ui-slot code-char-slot';
      box.textContent = clean[i] || '·';
      el.joinSlotRow.appendChild(box);
    }
  }

  function closeAllModals() {
    el.modalGate.hidden = true;
    el.modalCreate.hidden = true;
    el.modalJoin.hidden = true;
  }

  function resetGateVisualState() {
    el.hotspotJoin?.classList.remove('is-unsealing', 'is-opening');
    el.lobbyScene?.classList.remove('is-gate-pushing');
    el.corridorTransition?.classList.remove('is-visible', 'is-paused', 'is-advancing');
    el.corridorBlackout?.classList.remove('is-active');
    document.body.classList.remove('is-entering-party', 'is-in-corridor');
  }

  let partyTimers = [];
  function clearPartyTimers() {
    partyTimers.forEach((id) => clearTimeout(id));
    partyTimers = [];
  }

  let tutorialTable = null;
  function initTutorialTable() {
    if (!window.AbyssTutorialTableScene || !el.tutorialTableScene) return;
    const pageSounds = [1, 2, 3].map((index) => new Audio(`../assets/sound/ui/book-page-${index}.mp3`));
    const fastSound = new Audio('../assets/sound/ui/book-page-fast.mp3');
    const openSound = new Audio('../assets/sound/ui/book-open.mp3');
    const closeSound = new Audio('../assets/sound/ui/book-close.mp3');
    for (const sound of [...pageSounds, fastSound, openSound, closeSound]) {
      sound.preload = 'metadata';
      sound.volume = .6;
    }
    tutorialTable = new window.AbyssTutorialTableScene({
      sceneEl: el.tutorialTableScene,
      lobbyAspectBox: el.lobbyAspectBox,
      lobbyProp: el.lobbyAspectBox.querySelector('.war-table-book-prop'),
      lobbyLayers: [$('cameraRig'), $('lobbyHud'), $('lobbyGuideBar')],
      bookEl: el.grimoireBook,
      tabsEl: el.grimoireTabs,
      pageIndicatorEl: el.tutorialPageIndicator,
      btnBack: el.btnBackFromTutorial,
      btnPrev: el.btnTutorialPrev,
      btnNext: el.btnTutorialNext,
      playHover: () => {},
      playSfx: (name) => {
        if (name === 'clickCancel') playArchivedAudio(sfxClickCancel);
        else if (name === 'clickNormal') playArchivedAudio(sfxClickNormal);
        else if (name === 'swooshIn') playArchivedAudio(sfxSwooshTransition);
        else if (name === 'swooshOut') playArchivedAudio(sfxSwooshBack);
        else if (name === 'bookPage') playArchivedAudio(pageSounds[Math.floor(Math.random() * pageSounds.length)]);
        else if (name === 'bookFast') playArchivedAudio(fastSound);
        else if (name === 'bookOpen') playArchivedAudio(openSound);
        else if (name === 'bookClose') playArchivedAudio(closeSound);
      },
      // Use the bundled clip's measured length while its metadata is loading.
      getFastTurnDuration: () => Number.isFinite(fastSound.duration) && fastSound.duration > 0
        ? fastSound.duration * 1000 : 1160,
      setCameraPan: (vx, vy) => {
        state.cameraPanVx = vx;
        state.cameraPanVy = vy;
      },
      onStateChange: (nextPhase) => {
        state.phase = nextPhase;
      }
    });
  }

  let partyRoom = null;
  function initPartyRoom() {
    if (!window.AbyssPartyRoomScene || !el.partyRoomScene) return;
    partyRoom = new window.AbyssPartyRoomScene({
      rootEl: el.partyRoomScene,
      viewportEl: viewportStage.parentElement,
      isAudioEnabled: () => state.audioEnabled,
      playHover: () => {},
      playSfx: (name) => {
        if (name === 'clickNormal') playArchivedAudio(sfxClickNormal);
        else if (name === 'clickCancel') playArchivedAudio(sfxClickCancel);
        else if (name === 'paperClose') playArchivedAudio(sfxPaperClose);
        else if (name === 'paperOpen') playArchivedAudio(sfxPaperOpen);
      },
      onExitLobby: () => {
        clearPartyTimers();
        state.roomRequestPending = false;
        playArchivedAudio(sfxSwooshBack);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          partyRoom?.leave();
          resetGateVisualState();
          state.phase = 'lobby';
          document.body.classList.add('phase-lobby', 'camera-lobby');
          return;
        }

        // 1. Fade to black over the party room
        state.phase = 'transitioning';
        el.corridorBlackout?.classList.add('is-active');

        // 2. Under full black cover, exit party room & restore lobby
        partyTimers.push(setTimeout(() => {
          partyRoom?.leave();
          el.hotspotJoin?.classList.remove('is-unsealing', 'is-opening');
          el.lobbyScene?.classList.remove('is-gate-pushing');
          el.corridorTransition?.classList.remove('is-visible', 'is-paused', 'is-advancing');
          document.body.classList.remove('is-entering-party', 'is-in-corridor');
          state.phase = 'lobby';
          document.body.classList.add('phase-lobby', 'camera-lobby');
        }, 480));

        // 3. Fade out black curtain to reveal the lobby
        partyTimers.push(setTimeout(() => {
          el.corridorBlackout?.classList.remove('is-active');
        }, 580));
      }
    });
  }

  /**
   * Step A: Lobby -> Open BOTH doors (70deg) -> 2.5D Push-In -> Arrive in Corridor
   * Then pop up the Create / Join Room modal right inside the corridor!
   */
  function openGateToCorridor() {
    if (state.phase !== 'lobby' || state.roomRequestPending) return;
    clearPartyTimers();
    closeAllModals();
    state.phase = 'transitioning';
    state.roomRequestPending = false;
    el.lobbyAspectBox.style.transform = '';
    document.body.classList.add('is-entering-party');
    document.body.classList.remove('phase-lobby');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.corridorTransition.classList.add('is-visible', 'is-paused');
      document.body.classList.add('is-in-corridor');
      state.phase = 'corridor';
      el.modalGate.hidden = false;
      return;
    }

    // Stage 1: Gate unseals & BOTH doors swing inward to 70deg
    el.hotspotJoin.classList.add('is-unsealing');
    playArchivedAudio(sfxSwooshTransition);

    partyTimers.push(setTimeout(() => {
      el.hotspotJoin.classList.add('is-opening');
    }, 180));

    // Stage 2: 2.5D layered push-in straight into the open doorway
    partyTimers.push(setTimeout(() => {
      el.lobbyScene.classList.add('is-gate-pushing');
    }, 520));

    // Stage 3: Enter stone corridor & pause to show Create / Join Room modal
    partyTimers.push(setTimeout(() => {
      el.corridorTransition.classList.add('is-visible');
      void el.corridorTransition.offsetWidth;
      el.corridorTransition.classList.add('is-paused');
      document.body.classList.add('is-in-corridor');
    }, 980));

    partyTimers.push(setTimeout(() => {
      state.phase = 'corridor';
      el.modalGate.hidden = false;
    }, 1360));
  }

  /**
   * Cancel / Back out from Corridor modal -> zoom out of corridor, zoom out lobby, and close doors.
   */
  function returnToLobbyFromCorridor() {
    clearPartyTimers();
    closeAllModals();
    state.roomRequestPending = false;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.phase = 'lobby';
      resetGateVisualState();
      document.body.classList.add('phase-lobby', 'camera-lobby');
      return;
    }

    state.phase = 'transitioning';
    document.body.classList.remove('is-in-corridor');
    playArchivedAudio(sfxSwooshBack);

    // 1. Zoom out & fade out corridor back into the pushed-in open lobby gate
    el.corridorTransition.classList.remove('is-paused', 'is-advancing');
    el.corridorTransition.classList.remove('is-visible');

    // 2. Pull lobby camera back out to full view
    partyTimers.push(setTimeout(() => {
      el.lobbyScene.classList.remove('is-gate-pushing');
    }, 160));

    // 3. Swing both gate doors closed
    partyTimers.push(setTimeout(() => {
      el.hotspotJoin.classList.remove('is-opening');
    }, 520));

    partyTimers.push(setTimeout(() => {
      el.hotspotJoin.classList.remove('is-unsealing');
      document.body.classList.remove('is-entering-party');
      state.phase = 'lobby';
      document.body.classList.add('phase-lobby', 'camera-lobby');
    }, 1180));
  }

  /**
   * Step B: After room Create/Join succeeds inside the corridor ->
   * Zoom deep along corridor -> fade to black -> reveal Oath Hall (prepare-hall.jpeg).
   */
  function advanceCorridorToPartyHall({ roomCode, isHost }) {
    if (state.phase === 'party') return;
    clearPartyTimers();
    closeAllModals();
    state.phase = 'transitioning';
    state.roomRequestPending = false;
    document.body.classList.remove('is-in-corridor');

    const enterPayload = {
      roomCode,
      playerName: state.adventurerName || '無名旅人',
      isHost,
      mode: 'showcase'
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      state.phase = 'party';
      partyRoom?.enter(enterPayload);
      resetGateVisualState();
      return;
    }

    // 1. Zoom deep along the corridor vanishing point
    el.corridorTransition.classList.remove('is-paused');
    void el.corridorTransition.offsetWidth;
    el.corridorTransition.classList.add('is-advancing');
    playArchivedAudio(sfxSwooshTransition);

    // 2. Fade to black as we rush into the abyss
    partyTimers.push(setTimeout(() => {
      el.corridorBlackout?.classList.add('is-active');
    }, 420));

    // 3. Under full black cover, swap into Oath Hall & clean up corridor
    partyTimers.push(setTimeout(() => {
      state.phase = 'party';
      partyRoom?.enter(enterPayload);
      el.corridorTransition.classList.remove('is-visible', 'is-advancing');
      el.lobbyScene.classList.remove('is-gate-pushing');
      el.hotspotJoin.classList.remove('is-unsealing', 'is-opening');
      document.body.classList.remove('is-entering-party', 'is-in-corridor');
    }, 920));

    // 4. Fade out black curtain to reveal Oath Hall
    partyTimers.push(setTimeout(() => {
      el.corridorBlackout?.classList.remove('is-active');
    }, 1020));
  }

  function openLobbyAction(action, trigger) {
    if (action === 'roster') {
      if (state.phase === 'lobby') panRightToRoster();
      return;
    }
    if (action === 'gate') {
      if (state.phase === 'lobby') {
        openGateToCorridor();
      } else if (state.phase === 'corridor') {
        closeAllModals();
        el.modalGate.hidden = false;
      }
      return;
    }
    if (action === 'tutorial') {
      if (state.phase !== 'lobby') return;
      closeAllModals();
      tutorialTable?.enter(trigger);
      return;
    }
    if (state.phase !== 'lobby' && state.phase !== 'corridor') return;
    closeAllModals();
    playArchivedAudio(sfxClickNormal);
    if (action === 'create') {
      renderGeneratedRoomCode();
      el.createHostName.textContent = state.adventurerName || '無名旅人';
      el.modalCreate.hidden = false;
    } else if (action === 'join') {
      renderJoinSlots('');
      el.joinRoomMsg.textContent = '';
      el.modalJoin.hidden = false;
      if (!touchInput.matches) setTimeout(() => el.joinCodeInput.focus(), 60);
    }
  }

  // Bind silhouette hit-masks to glow state + click action
  document.querySelectorAll('.scene-object-btn').forEach((btn) => {
    const mask = btn.querySelector('.object-hit-mask');
    if (mask) {
      mask.addEventListener('pointerenter', () => {
        if (state.phase !== 'lobby') return;
        btn.classList.add('is-hovered');
      });
      mask.addEventListener('pointerleave', () => {
        btn.classList.remove('is-hovered', 'is-pressed');
      });
      mask.addEventListener('pointerdown', () => {
        if (state.phase === 'lobby') btn.classList.add('is-pressed');
      });
      mask.addEventListener('pointerup', () => {
        btn.classList.remove('is-pressed');
      });
    }
    btn.addEventListener('click', () => {
      if (state.phase !== 'lobby') return;
      btn.classList.remove('is-hovered', 'is-pressed');
      playArchivedAudio(sfxClickNormal);
      openLobbyAction(btn.dataset.action, btn);
    });
  });

  // Bottom guide links also highlight the matching cutout silhouette on hover
  document.querySelectorAll('[data-trigger]').forEach((link) => {
    const action = link.dataset.trigger;
    const matchBtn = document.querySelector(`.scene-object-btn[data-action="${action}"]`);
    link.addEventListener('pointerenter', () => {
      if (state.phase === 'lobby' && matchBtn) {
        matchBtn.classList.add('is-hovered');
      }
    });
    link.addEventListener('pointerleave', () => {
      if (matchBtn) matchBtn.classList.remove('is-hovered');
    });
    link.addEventListener('click', () => {
      if (state.phase === 'lobby') {
        playArchivedAudio(sfxClickNormal);
        openLobbyAction(action, link);
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playArchivedAudio(sfxClickCancel);
      if (state.phase === 'corridor') returnToLobbyFromCorridor();
      else closeAllModals();
    });
  });

  [el.modalGate, el.modalCreate, el.modalJoin].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        playArchivedAudio(sfxClickCancel);
        if (state.phase === 'corridor') returnToLobbyFromCorridor();
        else closeAllModals();
      }
    });
  });

  el.btnGateChooseCreate?.addEventListener('click', () => openLobbyAction('create'));
  el.btnGateChooseJoin?.addEventListener('click', () => openLobbyAction('join'));
  el.btnBackToGateFromCreate?.addEventListener('click', () => {
    playArchivedAudio(sfxClickCancel);
    openLobbyAction('gate');
  });
  el.btnBackToGateFromJoin?.addEventListener('click', () => {
    playArchivedAudio(sfxClickCancel);
    openLobbyAction('gate');
  });

  window.addEventListener('keydown', (e) => {
    if (viewportStage.inert) return;
    if (state.phase === 'tutorial' && tutorialTable?.handleKeydown(e)) {
      return;
    }
    if (e.key === 'Escape') {
      if (live2dStage?.playMode === 'entrance') {
        live2dStage.finishEntranceNow();
      } else if (state.phase === 'corridor') {
        returnToLobbyFromCorridor();
      } else if (!el.modalGate.hidden || !el.modalCreate.hidden || !el.modalJoin.hidden) {
        closeAllModals();
      } else if (state.phase === 'roster') {
        panLeftToLobby();
      }
    }
  });

  // Create Room actions (guarded against duplicate submits; Showcase Mode only)
  el.btnRerollRoomCode.addEventListener('click', () => {
    playArchivedAudio(sfxClickNormal);
    renderGeneratedRoomCode();
    el.createRoomMsg.textContent = '已重新鑄造一組新的六位深淵房號。';
  });

  el.btnCopyRoomCode.addEventListener('click', async () => {
    playArchivedAudio(sfxClickNormal);
    try {
      await navigator.clipboard.writeText(state.generatedRoomCode);
      el.createRoomMsg.textContent = `已複製房號「${state.generatedRoomCode}」，可立即分享給同行者。`;
    } catch {
      el.createRoomMsg.textContent = `您的房號為「${state.generatedRoomCode}」。`;
    }
  });

  el.btnConfirmCreateRoom.addEventListener('click', () => {
    if (state.roomRequestPending || (state.phase !== 'corridor' && state.phase !== 'lobby')) return;
    state.roomRequestPending = true;
    playArchivedAudio(sfxClickNormal);
    el.createRoomMsg.textContent = `展示模式：已模擬建立房間「${state.generatedRoomCode}」，正在穿越長廊前往誓約之廳…`;
    setTimeout(() => {
      advanceCorridorToPartyHall({ roomCode: state.generatedRoomCode, isHost: true });
    }, 240);
  });

  // Join Room actions (guarded; FAIL00 / ERR404 simulate join failure staying in corridor)
  el.joinCodeInput.addEventListener('input', () => {
    renderJoinSlots(el.joinCodeInput.value);
    el.joinRoomMsg.textContent = '';
  });

  el.joinRoomForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.roomRequestPending || (state.phase !== 'corridor' && state.phase !== 'lobby')) return;
    const code = el.joinCodeInput.value.trim().toUpperCase();
    if (code.length < 6) {
      el.joinRoomMsg.textContent = '請完整輸入 6 位英數房號以進入誓約之廳。';
      el.joinCodeInput.focus();
      return;
    }
    if (code === 'FAIL00' || code === 'ERR404') {
      el.joinRoomMsg.textContent = `展示模式模擬失敗：找不到房號「${code}」，無法前往準備室。`;
      return;
    }
    state.roomRequestPending = true;
    playArchivedAudio(sfxClickNormal);
    el.joinRoomMsg.textContent = `展示模式：已感應模擬房號「${code}」，正在穿越長廊前往誓約之廳…`;
    setTimeout(() => {
      advanceCorridorToPartyHall({ roomCode: code, isHost: false });
    }, 240);
  });

  // =========================================================
  // HALL OF HEROES — 1-2-3-4-3-2-1 DIAMOND HONEYCOMB & DOSSIER
  // =========================================================
  const MYSTERY_SLOT = ROLES_DATA.MYSTERY_SLOT;

  function initHoneycombRoster() {
    ROLES_DATA.buildHoneycombGrid(el.honeycombGrid, {
      showMystery: true,
      selectedIdx: state.selectedRoleIdx,
      onSelect: (idx) => {
        playArchivedAudio(sfxClickNormal);
        state.selectedRoleIdx = idx;
        renderRosterDetail(idx, true);
      }
    });
  }

  let illustLoadToken = 0;

  function setIllustrationSrc(src, alt) {
    const token = ++illustLoadToken;
    el.detailIllustration.classList.remove('is-entering');
    el.detailIllustration.style.opacity = '0';

    const loader = new Image();
    loader.onload = () => {
      if (token !== illustLoadToken) return;
      el.detailIllustration.src = src;
      el.detailIllustration.alt = alt;
      el.detailIllustration.style.opacity = '';
      void el.detailIllustration.offsetWidth;
      el.detailIllustration.classList.add('is-entering');
    };
    loader.onerror = () => {
      if (token !== illustLoadToken) return;
      el.detailIllustration.src = src;
      el.detailIllustration.alt = alt;
      el.detailIllustration.style.opacity = '';
    };
    loader.src = src;
  }

  function renderPlaceholderDossier(statText, skillTitle, skillTag, equipTag) {
    el.detailStatBars.innerHTML = [
      { label: '生命', cls: 'hp' },
      { label: '攻擊', cls: 'atk' },
      { label: '防禦', cls: 'def' }
    ]
      .map(
        (s) => `
          <div class="stat-bar-row">
            <span class="stat-bar-label">${s.label}</span>
            <div class="bar9-wrap">
              <div class="bar9-track">
                <div class="bar9-fill bar9-fill--${s.cls}" style="transform: scaleX(0.06); opacity: 0.35;"></div>
              </div>
              <div class="bar9-frame" aria-hidden="true"></div>
            </div>
            <span class="stat-bar-val">${statText}</span>
          </div>
        `
      )
      .join('');

    el.detailSkillList.innerHTML = `
      <li class="skill-item">
        <span>${skillTitle}</span>
        <span class="skill-cd">${skillTag}</span>
      </li>
    `;

    el.detailEquipGrid.innerHTML = [1, 2, 3]
      .map(
        () => `
          <div class="equip-card">
            <div class="abyss-ui-slot equip-icon-slot">
              <span class="equip-missing-mark">?</span>
            </div>
            <span class="equip-name">${equipTag}</span>
          </div>
        `
      )
      .join('');
  }

  // =========================================================
  // Roster portrait and entrance.
  let live2dStage = null;
  let entrancePreShrink = false;
  let entranceUiHidden = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function syncEntranceUiClasses() {
    el.rosterScene.classList.toggle('is-entrance-pre-shrink', entrancePreShrink);
    el.rosterScene.classList.toggle('is-entrance-ui-hidden', entranceUiHidden);
  }

  function setEntranceLayout(playing) {
    const stage = el.live2dStageLayer;
    const container = playing ? el.rosterScene : el.heroIllustStage;
    if (stage.parentElement !== container) container.append(stage);
    stage.classList.toggle('is-entrance', playing);
    if (playing) {
      el.rosterScene.classList.remove('is-entrance-shrink-reveal');
    }
    entrancePreShrink = Boolean(playing);
    entranceUiHidden = Boolean(playing);
    syncEntranceUiClasses();
  }

  function showAnimatedRole(role, playEntrance) {
    if (!live2dStage) return;
    const entrance = playEntrance && !reducedMotion.matches;
    setEntranceLayout(false);
    el.live2dStageLayer.hidden = true;
    el.detailIllustration.classList.remove('is-hidden-for-live2d');
    live2dStage.loadRole(role.id, entrance, () => {
      el.live2dStageLayer.hidden = false;
      el.detailIllustration.classList.add('is-hidden-for-live2d');
    }, (error) => {
      setEntranceLayout(false);
      el.live2dStageLayer.hidden = true;
      el.detailIllustration.classList.remove('is-hidden-for-live2d');
      console.warn('職業動畫載入失敗，顯示原始立繪。', role.id, error);
    });
  }

  function initLive2DStage() {
    if (!window.AbyssLive2DStage) return;
    live2dStage = new window.AbyssLive2DStage({
      hostEl: el.live2dStageLayer,
      bgFxCanvas: el.live2dBgFx,
      meshCanvas: el.live2dMesh,
      fgFxCanvas: el.live2dFgFx,
      viewportEl: viewportStage.parentElement,
      isAudioEnabled: () => state.audioEnabled,
      getPortraitRect: () => el.heroIllustStage.getBoundingClientRect(),
      onEntranceChange: setEntranceLayout,
      onEntranceShrink: () => {
        el.rosterScene.classList.add('is-entrance-shrink-reveal');
        entrancePreShrink = false;
        entranceUiHidden = false;
        syncEntranceUiClasses();
      },
      onStageFlash: (alpha) => {
        if (alpha && !reducedMotion.matches) {
          el.rosterScene.style.setProperty('--roster-strike-flash', alpha);
        } else {
          el.rosterScene.style.removeProperty('--roster-strike-flash');
        }
      },
      onActionLabel: (label) => {
        if (!label) {
          el.heroActionBadge.classList.remove('is-visible');
          return;
        }
        el.heroActionBadge.textContent = label;
        el.heroActionBadge.classList.add('is-visible');
      }
    });
  }

  el.btnToggleLive2D.addEventListener('click', () => {
    playArchivedAudio(sfxClickNormal);
    state.live2dEnabled = !state.live2dEnabled;
    el.btnToggleLive2D.setAttribute('aria-pressed', String(state.live2dEnabled));
    const label = state.live2dEnabled ? '動態立繪：開' : '靜態立繪';
    el.btnToggleLive2D.setAttribute('aria-label', label);
    el.btnToggleLive2D.title = state.live2dEnabled ? '動態立繪：開（點擊切換靜態立繪）' : '靜態立繪（點擊開啟動態立繪）';
    window.AbyssGuiIcons?.setIcon(el.btnToggleLive2D, state.live2dEnabled ? 'live2d-on' : 'live2d-off');

    const hasRole = state.selectedRoleIdx !== null && state.selectedRoleIdx < ROLES.length;
    el.btnReplayEntrance.hidden = !(state.live2dEnabled && hasRole);

    if (!state.live2dEnabled) {
      setEntranceLayout(false);
      if (live2dStage) live2dStage.setEnabled(false);
      el.live2dStageLayer.hidden = true;
      el.detailIllustration.classList.remove('is-hidden-for-live2d');
      el.heroActionBadge.classList.remove('is-visible');
    } else if (hasRole && live2dStage) {
      const role = ROLES[state.selectedRoleIdx];
      live2dStage.setEnabled(true);
      showAnimatedRole(role, false);
    }
  });

  el.btnReplayEntrance.addEventListener('click', () => {
    if (!state.live2dEnabled || state.selectedRoleIdx === null || state.selectedRoleIdx >= ROLES.length) return;
    playArchivedAudio(sfxClickNormal);
    const role = ROLES[state.selectedRoleIdx];
    showAnimatedRole(role, true);
  });

  // During pre-shrink entrance phase: clicking anywhere shows hidden UI; clicking center area hides it again.
  el.rosterScene?.addEventListener('click', (e) => {
    if (!entrancePreShrink || state.phase !== 'roster') return;
    if (entranceUiHidden) {
      entranceUiHidden = false;
      syncEntranceUiClasses();
      return;
    }
    if (e.target.closest('.roster-topbar, .roster-honeycomb-col, .roster-dossier-col, button, a, input, select, textarea')) {
      return;
    }
    if (e.target.closest('.roster-hero-col')) {
      entranceUiHidden = true;
      syncEntranceUiClasses();
    }
  });

  // Per-role ground-plane height (% from bottom of .hero-illust-stage)
  // measured from each illustration's planted back/front feet midpoint.
  const ROLE_FLOOR_BOTTOM = {
    warrior: '6.6%',
    mage: '6.2%',
    archer: '6.2%',
    assassin: '6.6%',
    bard: '6.8%',
    alchemist: '6.2%',
    druid: '5.9%',
    paladin: '4.7%',
    gladiator: '4.6%',
    stargazer: '4.4%',
    dreamweaver: '5.1%',
    samurai: '3.3%',
    sage: '3.8%',
    augur: '5.9%',
    onmyoji: '4.2%'
  };

  function renderRosterDetail(idx, fromUserClick = false) {
    const isUnselected = idx === null || idx === undefined;
    const isMystery = !isUnselected && idx >= ROLES.length;

    el.honeycombGrid.querySelectorAll('.hex-roster-btn').forEach((btn) => {
      const sel = !isUnselected && Number(btn.dataset.slotIdx) === idx;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-selected', String(sel));
    });

    if (isUnselected || isMystery) {
      setEntranceLayout(false);
      if (live2dStage) live2dStage.clear();
      el.live2dStageLayer.hidden = true;
      el.btnReplayEntrance.hidden = true;
      el.detailIllustration.classList.remove('is-hidden-for-live2d');
      el.heroActionBadge.classList.remove('is-visible');
      el.heroIllustStage.style.removeProperty('--hero-floor-bottom');
      el.heroIllustStage.classList.add('is-mystery');
      setIllustrationSrc(
        COMING_SOON_ILLUST,
        isUnselected ? '尚未選擇職業剪影' : '未知職業剪影 Coming Soon'
      );
      el.heroMysteryOverlay.hidden = false;

      if (isUnselected) {
        el.rosterCounter.textContent = '-- / 15';
        el.mysteryBadgeText.textContent = 'SELECT A CLASS';
        el.detailName.textContent = '請選擇職業';
        el.detailEnName.textContent = 'Select a Class';
        el.detailDmgType.textContent = '尚未選擇';
        el.detailLore.textContent = '點擊左側菱形蜂巢中的任一職業徽記，即可召現動態 Live2D 角色立繪、入場演出、基礎三圍與專屬裝備。';
        renderPlaceholderDossier('--', '請先由左側選擇任一職業', '--', '未選擇');
      } else {
        el.rosterCounter.textContent = '?? / 15';
        el.mysteryBadgeText.textContent = 'COMING SOON';
        el.detailName.textContent = '? 未知職業';
        el.detailEnName.textContent = 'Coming Soon';
        el.detailDmgType.textContent = 'Coming Soon';
        el.detailLore.textContent = MYSTERY_SLOT.lore;
        renderPlaceholderDossier('??', '尚未揭曉的職業技能', 'Coming Soon', 'Coming Soon');
      }
      return;
    }

    const role = ROLES[idx];
    el.rosterCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${ROLES.length}`;
    el.heroIllustStage.style.setProperty('--hero-floor-bottom', ROLE_FLOOR_BOTTOM[role.id] || '4.8%');
    el.heroIllustStage.classList.remove('is-mystery');
    el.heroMysteryOverlay.hidden = true;
    el.btnReplayEntrance.hidden = !state.live2dEnabled;
    el.heroActionBadge.textContent = '';
    el.heroActionBadge.classList.remove('is-visible');

    // Always keep static fallback updated cleanly
    setIllustrationSrc(role.illustration, `${role.zhName}角色立繪`);

    if (state.live2dEnabled && live2dStage) {
      showAnimatedRole(role, Boolean(fromUserClick));
    } else {
      el.live2dStageLayer.hidden = true;
      el.detailIllustration.classList.remove('is-hidden-for-live2d');
    }

    el.detailName.textContent = role.zhName;
    el.detailEnName.textContent = role.enName;
    el.detailDmgType.textContent = role.damageType === 'phys' ? '物理傷害系' : '魔法傷害系';
    el.detailLore.textContent = role.lore;

    const stats = [
      { label: '生命', val: role.hp, max: 120, cls: 'hp' },
      { label: '攻擊', val: role.atk, max: 16, cls: 'atk' },
      { label: '防禦', val: role.def, max: 12, cls: 'def' }
    ];
    el.detailStatBars.innerHTML = stats
      .map((s) => {
        const ratio = Math.max(0.06, Math.min(1, s.val / s.max));
        return `
          <div class="stat-bar-row">
            <span class="stat-bar-label">${s.label}</span>
            <div class="bar9-wrap">
              <div class="bar9-track">
                <div class="bar9-fill bar9-fill--${s.cls}" style="transform: scaleX(${ratio.toFixed(3)})"></div>
              </div>
              <div class="bar9-frame" aria-hidden="true"></div>
            </div>
            <span class="stat-bar-val">${s.val}</span>
          </div>
        `;
      })
      .join('');

    el.detailSkillList.innerHTML = role.skills
      .map(
        (sk) => `
          <li class="skill-item">
            <span>${sk.name}</span>
            <span class="skill-cd">${sk.cd > 0 ? `CD ${sk.cd}` : '無冷卻'}</span>
          </li>
        `
      )
      .join('');

    el.detailEquipGrid.innerHTML = role.equips
      .map(
        (eq) => `
          <div class="equip-card">
            <div class="abyss-ui-slot equip-icon-slot">
              ${
                eq.icon
                  ? `<img src="${eq.icon}" alt="${eq.name}" loading="lazy" />`
                  : `<span class="equip-missing-mark">待鑄造</span>`
              }
            </div>
            <span class="equip-name">${eq.name}</span>
          </div>
        `
      )
      .join('');
  }

  // Subtle ambient mouse parallax in Lobby Hall
  window.addEventListener('pointermove', (e) => {
    if (state.phase !== 'lobby' || viewportStage.inert || e.pointerType === 'touch') return;
    if (!el.modalGate.hidden || !el.modalCreate.hidden || !el.modalJoin.hidden) return;
    const stageRect = viewportStage.getBoundingClientRect();
    const nx = (e.clientX - stageRect.left) / stageRect.width - 0.5;
    const ny = (e.clientY - stageRect.top) / stageRect.height - 0.5;
    el.lobbyAspectBox.style.transform = `scale(1.02) translate3d(${(-nx * 12).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0)`;
  });

  // =========================================================
  // 2D PARALLAX EMBER & DUST MOTES CANVAS
  // =========================================================
  function startParticles() {
    const canvas = el.particlesCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = (canvas.width = viewportStage.clientWidth);
    let h = (canvas.height = viewportStage.clientHeight);

    new ResizeObserver(() => {
      w = canvas.width = viewportStage.clientWidth;
      h = canvas.height = viewportStage.clientHeight;
    }).observe(viewportStage);

    const motes = Array.from({ length: 44 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.36,
      alpha: 0.16 + Math.random() * 0.42,
      warm: Math.random() > 0.25
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        if (!reducedMotion) {
          const depth = 0.45 + m.r * 0.25;
          m.x += m.vx + state.cameraPanVx * depth;
          m.y += m.vy + state.cameraPanVy * depth;
          if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
          if (m.y > h + 10) { m.y = -10; m.x = Math.random() * w; }
          if (m.x < -10) { m.x = w + 10; m.y = Math.random() * h; }
          if (m.x > w + 10) { m.x = -10; m.y = Math.random() * h; }
        }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.warm
          ? `rgba(218, 174, 108, ${m.alpha})`
          : `rgba(148, 200, 224, ${m.alpha * 0.75})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Boot
  initLive2DStage();
  initTutorialTable();
  initPartyRoom();
  initHoneycombRoster();
  renderRosterDetail(null, false);
  startParticles();
  if (!touchInput.matches) setTimeout(() => el.nameInput.focus(), 250);
})();

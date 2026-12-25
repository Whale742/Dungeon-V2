/* Dungeon Abyss 2.0 — Oath Hall (深淵誓約之廳) PartyRoomScene Controller
   Architecture:
     PartyRoomScene
       ├── Environment (prepare-hall.jpeg, ambient glows, mist, portal)
       ├── CharacterStage (PlayerSlot1..PlayerSlot4 at fixed world coordinates)
       ├── CameraController (entrance | personal | overview | expedition)
       └── Interface (RoleSelection | PartyOverview)
   NOTE: Currently runs in Showcase Simulation Mode (展示模式) since server.js is static HTTP only. */
(() => {
  'use strict';

  const WORLD_SLOTS = [
    { index: 0, seatLabel: '席次 I',   x: 24.0,   y: 66.2 },
    { index: 1, seatLabel: '席次 II',  x: 41.33,  y: 65.0 },
    { index: 2, seatLabel: '席次 III', x: 58.67,  y: 65.0 },
    { index: 3, seatLabel: '席次 IV',  x: 76.0,   y: 66.2 }
  ];

  // Showcase-only placeholder teammates used ONLY when simulating 2/3/4-player parties.
  // Empty seats never spawn characters.
  const SHOWCASE_TEAMMATES = [
    { name: '灰燼守望者', roleId: 'warrior',   ready: true },
    { name: '星塵旅人',   roleId: 'stargazer', ready: false },
    { name: '夜羽刺客',   roleId: 'assassin',  ready: true },
    { name: '詠歌詩人',   roleId: 'bard',      ready: false }
  ];

  const SKILL_KIND_LABELS = {
    basic: '普攻',
    active: '技能',
    passive: '被動'
  };

  // Matches Hall of Heroes (#heroIllustStage) character height (92% of ~692px ≈ 637px)
  // vs party-slot-actor Live2D height at scale=1 (92% of 50% of 900px = 414px).
  const CAM_PERSONAL_SCALE = 1.54;
  const CAM_OVERVIEW_SCALE = 1.0;
  const CAM_EXPEDITION_SCALE = 1.76;

  class PartyRoomScene {
    constructor(opts = {}) {
      this.rootEl = opts.rootEl;
      this.viewportEl = opts.viewportEl;
      this.onExitLobby = opts.onExitLobby || (() => {});
      this.isAudioEnabled = opts.isAudioEnabled || (() => true);
      this.playSfx = opts.playSfx || (() => {});
      this.playHover = opts.playHover || (() => {});

      this.data = window.DUNGEON_ROLES_DATA;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

      this.state = {
        active: false,
        mode: 'showcase', // 'showcase' | 'server' (reserved)
        roomCode: '------',
        isHost: true,
        localSeatIdx: 0,  // 0..3 actual fixed slot index in party
        partySize: 4,     // 1..4 occupied seats in showcase simulation
        cameraMode: 'entrance', // 'entrance' | 'personal' | 'overview' | 'expedition'
        viewMode: 'personal',   // 'personal' | 'overview'
        uiVisible: false,
        statsExpanded: false,
        statsTab: 'radar', // 'radar' | 'skills'
        slots: [null, null, null, null]
      };

      this.slotEls = [];
      this.slotLive2D = [null, null, null, null];
      this.slotLive2DHost = [null, null, null, null];
      this.slotLoadedRole = [null, null, null, null];
      this.localEntrancePlaying = false;
      this.entrancePreShrink = false;
      this.entranceUiHidden = false;
      this.honeycombMask = null;
      this.timers = [];
      this.transitionLock = false;

      this._cacheDom();
      this._initWorldSlots();
      this._initHoneycomb();
      this._initHoneycombDynamicMask();
      this._initStatsSegmentedControl();
      this._bindEvents();
    }

    _cacheDom() {
      const q = (id) => document.getElementById(id);
      this.el = {
        world: q('partyWorld'),
        characterStage: q('partyCharacterStage'),
        roomCodeLabel: q('partyRoomCodeLabel'),
        modePill: q('partyModePill'),
        btnLeave: q('btnPartyLeave'),
        simSeatRow: q('partySimSeatRow'),
        simSizeRow: q('partySimSizeRow'),
        honeycombBox: q('partyHoneycombBox'),
        honeycombScroll: q('partyHoneycombScroll'),
        honeycomb: q('partyHoneycombGrid'),
        statsCard: q('partyStatsCard'),
        statsToggle: q('partyStatsToggle'),
        statsSlider: q('partyStatsCard')?.querySelector('.party-stats-slider'),
        btnStatsCollapse: q('btnPartyStatsCollapse'),
        roleName: q('partyRoleName'),
        roleDmg: q('partyRoleDmg'),
        radarWrap: q('partyRadarWrap'),
        statList: q('partyStatList'),
        traitsRow: q('partyTraitsRow'),
        skillStrip: q('partySkillStrip'),
        memberList: q('partyMemberList'),
        memberCount: q('partyMemberCount'),
        btnReady: q('btnPartyReady'),
        readyHint: q('partyReadyHint'),
        overviewStatus: q('partyOverviewStatus'),
        btnCancelReady: q('btnPartyCancelReady'),
        btnPortalStart: q('btnPartyPortalStart'),
        btnResetExpedition: q('btnPartyResetExpedition')
      };
    }

    _initWorldSlots() {
      this.el.characterStage.innerHTML = '';
      this.slotEls = WORLD_SLOTS.map((slot) => {
        const actor = document.createElement('div');
        actor.className = 'party-slot-actor is-empty';
        actor.dataset.slotIndex = String(slot.index);
        actor.style.setProperty('--slot-x', `${slot.x}%`);
        actor.style.setProperty('--slot-y', `${slot.y}%`);
        actor.innerHTML = `
          <div class="actor-ground-shadow" aria-hidden="true"></div>
          <div class="actor-ready-rune" aria-hidden="true"></div>
          <div class="actor-figure-wrap">
            <img class="actor-static-img" src="${this.data.COMING_SOON_ILLUST}" alt="" draggable="false" />
            <div class="actor-live2d-layer" hidden aria-hidden="true">
              <canvas class="live2d-canvas--bg"></canvas>
              <canvas class="live2d-canvas--mesh"></canvas>
              <canvas class="live2d-canvas--fg"></canvas>
            </div>
            <span class="actor-mystery-q" aria-hidden="true">?</span>
          </div>
          <div class="actor-world-plate">
            <div class="plate-name-row"></div>
            <div class="plate-role"></div>
            <div class="plate-status"></div>
            <button type="button" class="abyss-ui-btn abyss-ui-btn--secondary actor-cancel-ready-btn" data-action="cancel-ready">
              <span>取消準備</span>
            </button>
          </div>
        `;
        this.el.characterStage.appendChild(actor);
        return actor;
      });
      this.slotLive2DHost = this.slotEls.map((actor) => actor.querySelector('.actor-live2d-layer'));
    }

    _getSlotPortraitRect(slotIdx) {
      const actorEl = this.slotEls[slotIdx];
      const figureWrap = actorEl?.querySelector('.actor-figure-wrap');
      return figureWrap ? figureWrap.getBoundingClientRect() : new DOMRect();
    }

    _syncEntranceUiClasses() {
      this.rootEl.classList.toggle('is-entrance-pre-shrink', this.entrancePreShrink);
      this.rootEl.classList.toggle('is-entrance-ui-hidden', this.entranceUiHidden);
    }

    _setLocalEntranceLayout(playing) {
      const localIdx = this.state.localSeatIdx;
      const hostEl = this.slotLive2DHost[localIdx];
      this.localEntrancePlaying = Boolean(playing);
      if (this.localEntrancePlaying) {
        this.rootEl.classList.remove('is-entrance-shrink-reveal');
      }
      this.entrancePreShrink = this.localEntrancePlaying;
      this.entranceUiHidden = this.localEntrancePlaying;
      this.rootEl.classList.toggle('is-local-entrance', this.localEntrancePlaying);
      this._syncEntranceUiClasses();
      if (!hostEl) return;

      const slotWrap = this.slotEls[localIdx]?.querySelector('.actor-figure-wrap');
      const target = this.localEntrancePlaying ? this.rootEl : slotWrap;
      if (target && hostEl.parentElement !== target) {
        target.appendChild(hostEl);
      }
      hostEl.classList.toggle('is-entrance', this.localEntrancePlaying);
    }

    _ensureSlotLive2D(slotIdx) {
      if (this.slotLive2D[slotIdx]) return this.slotLive2D[slotIdx];
      if (!window.AbyssLive2DStage) return null;

      const hostEl = this.slotLive2DHost[slotIdx];
      if (!hostEl) return null;
      const [bgFxCanvas, meshCanvas, fgFxCanvas] = hostEl.querySelectorAll('canvas');
      const isLocal = slotIdx === this.state.localSeatIdx;

      const instance = new window.AbyssLive2DStage({
        hostEl,
        bgFxCanvas,
        meshCanvas,
        fgFxCanvas,
        viewportEl: this.viewportEl,
        idleOnly: !isLocal,
        maxFps: isLocal ? 0 : 24,
        isAudioEnabled: () => isLocal && this.isAudioEnabled(),
        getPortraitRect: () => this._getSlotPortraitRect(slotIdx),
        onEntranceChange: (playing) => {
          if (slotIdx === this.state.localSeatIdx) {
            this._setLocalEntranceLayout(playing);
          }
        },
        onEntranceShrink: () => {
          if (slotIdx === this.state.localSeatIdx) {
            this.rootEl.classList.add('is-entrance-shrink-reveal');
            this.entrancePreShrink = false;
            this.entranceUiHidden = false;
            this._syncEntranceUiClasses();
          }
        },
        onStageFlash: () => {},
        onActionLabel: () => {}
      });
      this.slotLive2D[slotIdx] = instance;
      return instance;
    }

    _recreateSlotLive2D(slotIdx) {
      if (slotIdx === this.state.localSeatIdx && this.localEntrancePlaying) {
        this._setLocalEntranceLayout(false);
      }
      if (this.slotLive2D[slotIdx]) {
        this.slotLive2D[slotIdx].destroy();
        this.slotLive2D[slotIdx] = null;
      }
      const hostEl = this.slotLive2DHost[slotIdx];
      const slotWrap = this.slotEls[slotIdx]?.querySelector('.actor-figure-wrap');
      if (hostEl && slotWrap && hostEl.parentElement !== slotWrap) {
        hostEl.classList.remove('is-entrance');
        slotWrap.appendChild(hostEl);
      }
      this.slotLoadedRole[slotIdx] = null;
    }

    _initHoneycomb() {
      this.data.buildHoneycombGrid(this.el.honeycomb, {
        showMystery: true,
        selectedIdx: null,
        onHover: () => this.playHover(),
        onSelect: (idx, item) => {
          if (!this.state.active || this.state.viewMode !== 'personal') return;
          if (item.isMystery) return;
          this.playSfx('clickNormal');
          this.selectLocalRole(item.id, true);
        }
      });
    }

    _initHoneycombDynamicMask() {
      if (!this.el.honeycombScroll || !window.SurfaceUI?.DynamicMask) return;
      this.honeycombMask = window.SurfaceUI.DynamicMask.attach(this.el.honeycombScroll, {
        maskSize: 38,
        direction: 'vertical',
        edgeBlur: 'none',
        keepMaskOnFocus: true
      });
    }

    _initStatsSegmentedControl() {
      if (!this.el.statsToggle || !window.AbyssSegmentedControl) return;
      this.statsSegmented = window.AbyssSegmentedControl.attach(this.el.statsToggle, {
        onChange: ({ value }) => {
          this.playSfx('clickNormal');
          const tab = value === 'skills' ? 'skills' : 'radar';
          this.state.statsTab = tab;
          if (!this.state.statsExpanded) {
            this.state.statsExpanded = true;
          }
          this._syncStatsCardState();
        }
      });
    }

    _syncStatsCardState() {
      const expanded = Boolean(this.state.statsExpanded);
      this.el.statsCard?.classList.toggle('is-collapsed', !expanded);
      this.el.btnStatsCollapse?.setAttribute('aria-expanded', String(expanded));

      const tab = this.state.statsTab === 'skills' ? 'skills' : 'radar';
      this.el.statsSlider?.setAttribute('data-active-tab', tab);
      if (this.statsSegmented) {
        this.statsSegmented.setValue(tab, { silent: true });
      } else {
        this.el.statsToggle?.setAttribute('data-active-tab', tab);
        this.el.statsToggle?.querySelectorAll('[data-tab]').forEach((btn) => {
          const active = btn.dataset.tab === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
      }
    }

    _bindEvents() {
      this.el.btnLeave.addEventListener('click', () => {
        if (!this.state.active || this.transitionLock) return;
        this.playSfx('clickCancel');
        this.transitionLock = true;
        this.onExitLobby();
      });

      this.el.btnReady.addEventListener('click', () => {
        this.confirmReady();
      });

      this.el.btnCancelReady?.addEventListener('click', () => {
        this.cancelReady();
      });

      this.el.characterStage?.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="cancel-ready"]')) {
          this.cancelReady();
        }
      });

      this.el.btnPortalStart?.addEventListener('click', () => {
        const localSlot = this.state.slots[this.state.localSeatIdx];
        const occupied = this.state.slots.filter(Boolean);
        const allReady = occupied.length > 0 && occupied.every((s) => s.ready);
        if (this.state.viewMode === 'overview' && localSlot?.isHost && allReady) {
          this.playSfx('clickNormal');
          this.triggerExpeditionPreview();
        }
      });

      this.el.btnResetExpedition.addEventListener('click', () => {
        this.playSfx('clickNormal');
        this.setCameraMode('overview');
      });

      this.el.btnStatsCollapse?.addEventListener('click', () => {
        this.playSfx('clickNormal');
        this.state.statsExpanded = !this.state.statsExpanded;
        this._syncStatsCardState();
      });

      if (!this.statsSegmented) {
        this.el.statsToggle?.querySelectorAll('[data-tab]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.playSfx('clickNormal');
            const tab = btn.dataset.tab === 'skills' ? 'skills' : 'radar';
            this.state.statsTab = tab;
            if (!this.state.statsExpanded) {
              this.state.statsExpanded = true;
            }
            this._syncStatsCardState();
          });
        });
      } else {
        // Also expand the card if the user clicks the already-active tab while collapsed
        this.el.statsToggle?.addEventListener('click', (e) => {
          const btn = e.target.closest('.abyss-ui-segmented__option');
          if (!btn || this.state.statsExpanded) return;
          this.playSfx('clickNormal');
          this.state.statsExpanded = true;
          this._syncStatsCardState();
        });
      }

      // During pre-shrink entrance phase: clicking anywhere shows hidden UI; clicking center area hides it again.
      this.rootEl?.addEventListener('click', (e) => {
        if (!this.state.active || !this.entrancePreShrink) return;
        if (this.entranceUiHidden) {
          this.entranceUiHidden = false;
          this._syncEntranceUiClasses();
          return;
        }
        if (e.target.closest('.party-topbar, .party-left-col, .party-right-col, button, a, input, select, textarea')) {
          return;
        }
        if (e.target.closest('.party-center-col')) {
          this.entranceUiHidden = true;
          this._syncEntranceUiClasses();
        }
      });

      // Showcase Seat switcher (1..4)
      this.el.simSeatRow?.querySelectorAll('[data-seat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const seatIdx = Number(btn.dataset.seat);
          if (Number.isInteger(seatIdx) && seatIdx >= 0 && seatIdx < 4) {
            this.playSfx('clickNormal');
            this.setShowcaseLocalSeat(seatIdx);
          }
        });
      });

      // Showcase Party Size switcher (1..4)
      this.el.simSizeRow?.querySelectorAll('[data-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const size = Number(btn.dataset.size);
          if (Number.isInteger(size) && size >= 1 && size <= 4) {
            this.playSfx('clickNormal');
            this.setShowcasePartySize(size);
          }
        });
      });
    }

    _clearTimers() {
      this.timers.forEach((id) => clearTimeout(id));
      this.timers = [];
    }

    _later(fn, ms) {
      const delay = this.reducedMotion.matches ? Math.min(ms, 120) : ms;
      const id = setTimeout(fn, delay);
      this.timers.push(id);
      return id;
    }

    /**
     * Build party roster deterministically for Showcase Mode.
     * In future Server Mode this will be populated directly from authoritative server state.
     */
    _seedShowcaseSlots(playerName, isHost) {
      const slots = [null, null, null, null];
      const localSeat = Math.min(this.state.localSeatIdx, this.state.partySize - 1);
      this.state.localSeatIdx = localSeat;

      let mateCursor = 0;
      for (let i = 0; i < this.state.partySize; i++) {
        if (i === localSeat) {
          slots[i] = {
            seatIndex: i,
            name: playerName || '無名旅人',
            isHost: isHost || i === 0,
            isLocal: true,
            roleId: null,
            ready: false
          };
        } else {
          const mate = SHOWCASE_TEAMMATES[mateCursor++ % SHOWCASE_TEAMMATES.length];
          slots[i] = {
            seatIndex: i,
            name: mate.name,
            isHost: !isHost && i === 0,
            isLocal: false,
            roleId: mate.roleId,
            ready: mate.ready
          };
        }
      }
      this.state.slots = slots;
    }

    /**
     * Enter the Oath Hall scene cleanly after corridor transition.
     */
    enter({ roomCode, playerName, isHost = true, mode = 'showcase' }) {
      this._clearTimers();
      this.transitionLock = false;
      this.state.active = true;
      this.state.mode = mode;
      this.state.roomCode = roomCode || 'DEMO00';
      this.state.isHost = Boolean(isHost);
      this.state.viewMode = 'personal';
      this.state.uiVisible = false;
      this.state.statsExpanded = false;
      this.state.statsTab = 'radar';
      this._syncStatsCardState();

      if (mode === 'showcase') {
        this._seedShowcaseSlots(playerName, isHost);
      }

      this.el.roomCodeLabel.textContent = this.state.roomCode;
      this.el.modePill.textContent = mode === 'showcase' ? '展示模式（模擬連線）' : '正式連線';
      this.el.modePill.classList.toggle('mode-pill--showcase', mode === 'showcase');

      // Reveal Oath Hall scene starting from entrance framing
      this.rootEl.hidden = false;
      this.rootEl.classList.add('is-active');
      this.setCameraMode('entrance');
      this.renderAll();
      requestAnimationFrame(() => this.statsSegmented?.sync());

      // Decelerate smoothly into the local player's actual fixed slot camera
      this._later(() => {
        this.setCameraMode('personal');
      }, 120);

      // Reveal Personal Role Selection UI as camera settles
      this._later(() => {
        this.state.uiVisible = true;
        this._syncSceneClasses();
      }, 480);
    }

    /**
     * Cleanly leave Oath Hall and release all Live2D animation loops & timers.
     */
    leave() {
      this._clearTimers();
      this.state.active = false;
      this.state.uiVisible = false;
      this.entrancePreShrink = false;
      this.entranceUiHidden = false;
      this.transitionLock = false;

      for (let i = 0; i < 4; i++) {
        this._recreateSlotLive2D(i);
      }

      this.rootEl.classList.remove(
        'is-active',
        'is-ui-visible',
        'is-view-personal',
        'is-view-overview',
        'is-cam-entrance',
        'is-cam-personal',
        'is-cam-overview',
        'is-cam-expedition',
        'is-local-entrance',
        'is-entrance-pre-shrink',
        'is-entrance-ui-hidden',
        'is-entrance-shrink-reveal',
        'is-portal-ready'
      );
      this.rootEl.hidden = true;
    }

    setShowcaseLocalSeat(newSeatIdx) {
      if (this.state.mode !== 'showcase') return;
      if (newSeatIdx >= this.state.partySize) {
        this.state.partySize = newSeatIdx + 1;
      }
      const prevLocal = this.state.slots.find((s) => s?.isLocal);
      const savedName = prevLocal?.name || '無名旅人';
      const savedRole = prevLocal?.roleId || null;
      const savedReady = prevLocal?.ready || false;
      const prevIsHost = prevLocal?.isHost ?? true;

      this.state.localSeatIdx = newSeatIdx;
      for (let i = 0; i < 4; i++) {
        this._recreateSlotLive2D(i);
      }
      this._seedShowcaseSlots(savedName, prevIsHost);
      const localSlot = this.state.slots[newSeatIdx];
      if (localSlot) {
        localSlot.roleId = savedRole;
        localSlot.ready = savedReady;
      }

      this.renderAll();
      if (this.state.viewMode === 'personal') {
        this.setCameraMode('personal');
      }
    }

    setShowcasePartySize(newSize) {
      if (this.state.mode !== 'showcase') return;
      const prevLocal = this.state.slots.find((s) => s?.isLocal);
      const savedName = prevLocal?.name || '無名旅人';
      const savedRole = prevLocal?.roleId || null;
      const savedReady = prevLocal?.ready || false;
      const prevIsHost = prevLocal?.isHost ?? true;

      this.state.partySize = newSize;
      if (this.state.localSeatIdx >= newSize) {
        this.state.localSeatIdx = newSize - 1;
      }
      for (let i = 0; i < 4; i++) {
        this._recreateSlotLive2D(i);
      }
      this._seedShowcaseSlots(savedName, prevIsHost);
      const localSlot = this.state.slots[this.state.localSeatIdx];
      if (localSlot) {
        localSlot.roleId = savedRole;
        localSlot.ready = savedReady;
      }

      this.renderAll();
      if (this.state.viewMode === 'personal') {
        this.setCameraMode('personal');
      }
    }

    /**
     * CameraController: transforms ONLY .party-world (never GUI!)
     */
    setCameraMode(mode) {
      this.state.cameraMode = mode;
      let scale = CAM_OVERVIEW_SCALE;
      let tx = 0;
      let ty = 0;

      if (mode === 'entrance') {
        scale = 1.18;
        tx = 0;
        ty = -2;
      } else if (mode === 'personal') {
        const slot = WORLD_SLOTS[this.state.localSeatIdx] || WORLD_SLOTS[0];
        scale = CAM_PERSONAL_SCALE;
        // Move the camera so the local player's fixed world slot is always at exact viewport center.
        tx = 50 - slot.x;
        // Actor box center is at slot.y - 22% (height: 50%, translateY: -94%).
        ty = 50 - (slot.y - 22);
        this.state.viewMode = 'personal';
      } else if (mode === 'overview') {
        scale = CAM_OVERVIEW_SCALE;
        tx = 0;
        ty = 0;
        this.state.viewMode = 'overview';
      } else if (mode === 'expedition') {
        scale = CAM_EXPEDITION_SCALE;
        tx = 0;
        ty = 18;
      }

      this.el.world.style.setProperty('--cam-scale', String(scale));
      this.el.world.style.setProperty('--cam-tx', `${tx.toFixed(2)}%`);
      this.el.world.style.setProperty('--cam-ty', `${ty.toFixed(2)}%`);
      this._syncSceneClasses();
    }

    _syncSceneClasses() {
      const r = this.rootEl;
      r.classList.toggle('is-ui-visible', this.state.uiVisible);
      r.classList.toggle('is-view-personal', this.state.viewMode === 'personal');
      r.classList.toggle('is-view-overview', this.state.viewMode === 'overview');
      r.classList.toggle('is-cam-entrance', this.state.cameraMode === 'entrance');
      r.classList.toggle('is-cam-personal', this.state.cameraMode === 'personal');
      r.classList.toggle('is-cam-overview', this.state.cameraMode === 'overview');
      r.classList.toggle('is-cam-expedition', this.state.cameraMode === 'expedition');

      // Update neighbor dimming in character stage
      this.slotEls.forEach((actorEl, idx) => {
        const slot = this.state.slots[idx];
        const isLocal = Boolean(slot?.isLocal);
        const dim = this.state.viewMode === 'personal' && Boolean(slot) && !isLocal;
        actorEl.classList.toggle('is-neighbor-dim', dim);
      });
    }

    _getRoleById(roleId) {
      if (!roleId) return null;
      return this.data.ROLES.find((r) => r.id === roleId) || null;
    }

    selectLocalRole(roleId, fromUserClick = false) {
      const localSlot = this.state.slots[this.state.localSeatIdx];
      if (!localSlot) return;
      localSlot.roleId = roleId;
      if (roleId) {
        this.state.statsExpanded = true;
      }
      this.renderAll({ playLocalEntrance: fromUserClick });
    }

    /**
     * Update a teammate's role without ever playing their entrance animation.
     * Other players only see teammates in their idle animated portrait state.
     */
    setRemoteRole(slotIdx, roleId) {
      const slot = this.state.slots[slotIdx];
      if (!slot || slot.isLocal) return;
      slot.roleId = roleId || null;
      this.renderAll({ playLocalEntrance: false });
    }

    confirmReady() {
      if (this.transitionLock || !this.state.active) return;
      const localSlot = this.state.slots[this.state.localSeatIdx];
      if (!localSlot || !localSlot.roleId) return;

      const localL2D = this.slotLive2D[this.state.localSeatIdx];
      if (this.localEntrancePlaying && localL2D?.finishEntranceNow) {
        localL2D.finishEntranceNow();
      }
      this._setLocalEntranceLayout(false);
      this.rootEl.classList.remove('is-entrance-shrink-reveal');

      this.transitionLock = true;
      localSlot.ready = true;
      this.playSfx('clickNormal');

      // 0–150ms: Floor rune lights up beneath the local player's feet
      const actorEl = this.slotEls[this.state.localSeatIdx];
      actorEl?.classList.add('is-ready', 'is-ready-confirm');
      this._renderMemberList();

      // 100–350ms: Personal Role Selection GUI retracts
      this._later(() => {
        this.state.uiVisible = false;
        this._syncSceneClasses();
      }, 110);

      // 200–850ms: Smooth Zoom Out to Party Overview camera
      this._later(() => {
        this.setCameraMode('overview');
        this._renderWorldPlates();
        this._renderOverviewBar();
      }, 220);

      // 750–1000ms: Party Overview UI fades in cleanly
      this._later(() => {
        actorEl?.classList.remove('is-ready-confirm');
        this.state.uiVisible = true;
        this.transitionLock = false;
        this._syncSceneClasses();
      }, 760);
    }

    cancelReady() {
      if (this.transitionLock || !this.state.active) return;
      const localSlot = this.state.slots[this.state.localSeatIdx];
      if (!localSlot) return;

      this.transitionLock = true;
      localSlot.ready = false;
      this.playSfx('clickCancel');

      this.state.uiVisible = false;
      this._syncSceneClasses();

      this._later(() => {
        this.setCameraMode('personal');
        this.renderAll();
      }, 160);

      this._later(() => {
        this.state.uiVisible = true;
        this.transitionLock = false;
        this._syncSceneClasses();
      }, 640);
    }

    triggerExpeditionPreview() {
      if (!this.state.active) return;
      this.setCameraMode('expedition');
    }

    renderAll(opts = {}) {
      this._renderSimButtons();
      this._renderCharacterStage(Boolean(opts.playLocalEntrance));
      this._renderLocalDossier();
      this._syncStatsCardState();
      this._renderMemberList();
      this._renderWorldPlates();
      this._renderOverviewBar();
      this._syncSceneClasses();
    }

    _renderSimButtons() {
      this.el.simSeatRow?.querySelectorAll('[data-seat]').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.seat) === this.state.localSeatIdx);
      });
      this.el.simSizeRow?.querySelectorAll('[data-size]').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.size) === this.state.partySize);
      });
    }

    _renderCharacterStage(playLocalEntrance) {
      this.slotEls.forEach((actorEl, idx) => {
        const slot = this.state.slots[idx];
        const staticImg = actorEl.querySelector('.actor-static-img');
        const live2dHost = this.slotLive2DHost[idx];
        const qMark = actorEl.querySelector('.actor-mystery-q');

        if (!slot) {
          actorEl.classList.add('is-empty');
          actorEl.classList.remove('is-local', 'is-teammate', 'is-ready');
          this._recreateSlotLive2D(idx);
          return;
        }

        actorEl.classList.remove('is-empty');
        actorEl.classList.toggle('is-local', slot.isLocal);
        actorEl.classList.toggle('is-teammate', !slot.isLocal);
        actorEl.classList.toggle('is-ready', Boolean(slot.ready));

        const role = this._getRoleById(slot.roleId);
        if (!role) {
          if (slot.isLocal && this.localEntrancePlaying) {
            this._setLocalEntranceLayout(false);
          }
          this.slotLoadedRole[idx] = null;
          if (this.slotLive2D[idx]) this.slotLive2D[idx].clear();
          if (live2dHost) live2dHost.hidden = true;
          staticImg.src = this.data.COMING_SOON_ILLUST;
          staticImg.alt = `${slot.name}（尚未選擇職業）`;
          staticImg.classList.remove('is-hidden-for-live2d');
          staticImg.classList.add('is-mystery-sil');
          qMark.hidden = false;
          return;
        }

        qMark.hidden = true;
        staticImg.classList.remove('is-mystery-sil');
        staticImg.src = role.illustration;
        staticImg.alt = `${slot.name} — ${role.zhName}`;

        const isLocalEntry = slot.isLocal && playLocalEntrance;
        if (this.slotLoadedRole[idx] === role.id && !isLocalEntry) {
          return;
        }

        const l2d = this._ensureSlotLive2D(idx);
        if (l2d) {
          this.slotLoadedRole[idx] = role.id;
          // Teammates never play entrance animations; only idle animated portraits.
          const shouldEnter = slot.isLocal && playLocalEntrance && !this.reducedMotion.matches;
          l2d.loadRole(
            role.id,
            shouldEnter,
            () => {
              if (live2dHost) live2dHost.hidden = false;
              staticImg.classList.add('is-hidden-for-live2d');
            },
            () => {
              if (slot.isLocal) this._setLocalEntranceLayout(false);
              if (live2dHost) live2dHost.hidden = true;
              staticImg.classList.remove('is-hidden-for-live2d');
            }
          );
        } else {
          if (live2dHost) live2dHost.hidden = true;
          staticImg.classList.remove('is-hidden-for-live2d');
        }
      });
    }

    _renderLocalDossier() {
      const localSlot = this.state.slots[this.state.localSeatIdx];
      const role = this._getRoleById(localSlot?.roleId);

      this.el.honeycomb.querySelectorAll('.hex-roster-btn').forEach((btn) => {
        const selected = Boolean(role && btn.dataset.roleId === role.id);
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-selected', String(selected));
      });

      this.el.radarWrap.innerHTML = this.data.buildRadarSvg(role);

      if (!role) {
        this.el.roleName.textContent = '請選擇職業';
        this.el.roleDmg.textContent = '未選擇';
        this.el.statList.innerHTML = `
          <div class="party-stat-row"><span>生命 HP</span><strong>--</strong></div>
          <div class="party-stat-row"><span>攻擊 ATK</span><strong>--</strong></div>
          <div class="party-stat-row"><span>防禦 DEF</span><strong>--</strong></div>
          <div class="party-stat-row"><span>速度 SPD</span><strong>--</strong></div>
        `;
        this.el.traitsRow.innerHTML = '<span class="party-trait-tag">點擊上方蜂巢圖示</span>';
        this.el.skillStrip.innerHTML = '';
        this.el.btnReady.disabled = true;
        this.el.readyHint.textContent = '請先選擇職業後再準備';
        return;
      }

      this.el.roleName.textContent = role.zhName;
      this.el.roleDmg.textContent = role.damageType === 'phys' ? '物理系' : '魔法系';
      this.el.statList.innerHTML = `
        <div class="party-stat-row"><span>生命 HP</span><strong>${role.hp}</strong></div>
        <div class="party-stat-row"><span>攻擊 ATK</span><strong>${role.atk}</strong></div>
        <div class="party-stat-row"><span>防禦 DEF</span><strong>${role.def}</strong></div>
        <div class="party-stat-row"><span>速度 SPD</span><strong>${role.spd}</strong></div>
      `;
      this.el.traitsRow.innerHTML = (role.traits || [])
        .map((t) => `<span class="party-trait-tag">${t}</span>`)
        .join('');

      this.el.skillStrip.innerHTML = role.skills
        .map((sk) => `
          <div class="party-skill-chip" data-kind="${sk.kind || 'active'}">
            <span><span class="party-skill-kind">${SKILL_KIND_LABELS[sk.kind] || '技能'}</span>${sk.name}</span>
            <span class="party-skill-cd">${sk.cd > 0 ? `CD ${sk.cd}` : '無冷卻'}</span>
          </div>
        `)
        .join('');

      this.el.btnReady.disabled = false;
      this.el.readyHint.textContent = `已擇定「${role.zhName}」，可確認準備`;
    }

    _renderMemberList() {
      let occupiedCount = 0;
      this.el.memberList.innerHTML = this.state.slots
        .map((slot, idx) => {
          if (!slot) {
            return `
              <div class="abyss-ui-sub-panel abyss-ui-sub-panel--compact abyss-ui-sub-panel--muted party-member-card is-empty">
                <div class="member-avatar">+</div>
                <div class="member-info">
                  <div class="member-name-row">${WORLD_SLOTS[idx].seatLabel} · 空位</div>
                  <div class="member-meta-row"><span>等待冒險者加入</span></div>
                </div>
              </div>
            `;
          }
          occupiedCount++;
          const role = this._getRoleById(slot.roleId);
          return `
            <div class="abyss-ui-sub-panel abyss-ui-sub-panel--compact party-member-card${slot.isLocal ? ' is-local is-highlighted' : ''}">
              <div class="member-avatar">
                ${role ? `<img src="${role.portrait}" alt="${role.zhName}" />` : '?'}
              </div>
              <div class="member-info">
                <div class="member-name-row">
                  <span>${slot.name}</span>
                  ${slot.isHost ? '<span class="host-crown-badge">房主</span>' : ''}
                </div>
                <div class="member-meta-row">
                  <span>${role ? role.zhName : '選角中…'}</span>
                  <span class="member-status-badge${slot.ready ? ' is-ready' : ''}">
                    ${slot.ready ? '已準備' : (role ? '待準備' : '未選角')}
                  </span>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
      this.el.memberCount.textContent = `${occupiedCount} / 4`;
    }

    _renderWorldPlates() {
      this.slotEls.forEach((actorEl, idx) => {
        const slot = this.state.slots[idx];
        if (!slot) return;
        const role = this._getRoleById(slot.roleId);
        const nameRow = actorEl.querySelector('.plate-name-row');
        const roleEl = actorEl.querySelector('.plate-role');
        const statusEl = actorEl.querySelector('.plate-status');

        nameRow.innerHTML = `${slot.name}${slot.isHost ? ' <span class="host-crown-badge">房主</span>' : ''}`;
        roleEl.textContent = role ? role.zhName : '尚未選擇職業';
        statusEl.textContent = slot.ready ? '已準備就緒' : '準備中…';
        statusEl.classList.toggle('is-ready', Boolean(slot.ready));
      });
    }

    _renderOverviewBar() {
      const occupied = this.state.slots.filter(Boolean);
      const readyCount = occupied.filter((s) => s.ready).length;
      const allReady = occupied.length > 0 && readyCount === occupied.length;
      const localSlot = this.state.slots[this.state.localSeatIdx];
      const canStart = Boolean(localSlot?.isHost && allReady);

      this.el.overviewStatus.innerHTML = allReady
        ? (localSlot?.isHost
            ? `全員已就緒（<strong>${readyCount} / ${occupied.length}</strong>）· 點擊深淵傳送門開始遠征`
            : `全員已就緒（<strong>${readyCount} / ${occupied.length}</strong>）· 等待房主開啟傳送門`)
        : `等待隊友準備中（<strong>${readyCount} / ${occupied.length}</strong>）`;

      this.rootEl.classList.toggle('is-portal-ready', Boolean(this.state.viewMode === 'overview' && canStart));
      if (this.el.btnPortalStart) {
        this.el.btnPortalStart.disabled = !canStart;
      }
    }
  }

  window.AbyssPartyRoomScene = PartyRoomScene;
})();

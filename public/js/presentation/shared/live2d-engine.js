/* Dungeon Abyss 2.0 — Layered roster skeleton, camera and FX. */
(() => {
  'use strict';

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // Smooth bell curve [0..1] peaking around 0.42 for expressive action windup -> hold -> settle
  function afterimageProgress(range, t) {
    if (!range) return 0;
    return clamp((t - range[0]) / (range[1] - range[0]), 0, 1);
  }

  function actionEnvelope(u) {
    if (u <= 0 || u >= 1) return 0;
    if (u < 0.34) return easeOutCubic(u / 0.34);
    if (u < 0.62) return 1.0;
    return 1.0 - easeInOutCubic((u - 0.62) / 0.38);
  }

  class AbyssLive2DStage {
    constructor(opts) {
      this.hostEl = opts.hostEl;
      this.bgFxCanvas = opts.bgFxCanvas;
      this.meshCanvas = opts.meshCanvas;
      this.fgFxCanvas = opts.fgFxCanvas;
      this.onActionLabel = opts.onActionLabel || (() => {});
      this.isAudioEnabled = opts.isAudioEnabled || (() => true);
      this.onEntranceChange = opts.onEntranceChange;
      this.onStageFlash = opts.onStageFlash || (() => {});
      this.getPortraitRect = opts.getPortraitRect;
      this.idleOnly = Boolean(opts.idleOnly);
      this.maxFps = Number(opts.maxFps) > 0 ? Number(opts.maxFps) : 0;
      this._lastFrameMs = 0;

      this.bgCtx = this.bgFxCanvas.getContext('2d');
      this.fgCtx = this.fgFxCanvas.getContext('2d');

      this.partCtx = this.meshCanvas.getContext('2d');
      this.atlases = new Map();
      this.fxImageCache = new Map();
      this.sfxCache = new Map();

      this.activeRoleId = null;
      this.activeRig = null;
      this.activeImg = null;
      this.enabled = true;
      this.running = false;
      this.rafId = 0;
      this.time = 0;
      this.lastTs = 0;

      // Modes: 'idle' | 'entrance'
      this.playMode = 'idle';
      this.entranceElapsed = 0;
      this.entranceSfxFired = false;
      this.entranceMidSfxFired = false;
      this.entranceExtraSfxFired = new Set();
      this.entranceExtraSfxStopped = new Set();

      // Periodic action timer
      this.actionCooldown = 10.0;
      this.actionElapsed = -1;
      this.actionSfxFired = false;
      this.actionRepeatSfxFired = false;
      this.actionFlashAt = -Infinity;
      this.stageFlash = 0;

      // Persistent FX particle pool (butterflies, embers, notes, talismans, cards, leaves)
      this.particles = [];
      this._seedParticles();

      this._boundLoop = this._loop.bind(this);
      this._boundResize = () => this._resize();
      this._resize();
      this._resizeObserver = new ResizeObserver(this._boundResize);
      this._resizeObserver.observe(this.hostEl);
      this._viewportEl = opts.viewportEl || null;
      this._viewportEl?.addEventListener('gameviewportresize', this._boundResize);
    }

    _seedParticles() {
      this.particles = Array.from({ length: 34 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.16,
        size: 0.55 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2.4,
        rot: (Math.random() - 0.5) * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 1.8,
        seed: i * 1.618
      }));
    }

    _resize() {
      const rect = this.hostEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      for (const cvs of [this.bgFxCanvas, this.meshCanvas, this.fgFxCanvas]) {
        if (cvs.width !== w || cvs.height !== h) {
          cvs.width = w;
          cvs.height = h;
        }
      }
    }

    _getFxImage(url) {
      if (!url) return null;
      let entry = this.fxImageCache.get(url);
      if (!entry) {
        const img = new Image();
        entry = { img, loaded: false };
        img.onload = () => {
          entry.loaded = true;
        };
        img.src = url;
        this.fxImageCache.set(url, entry);
      }
      return entry.loaded ? entry.img : null;
    }

    _getSfxAudio(url, voice = 0) {
      const key = voice === 0 ? url : url + '#voice-' + voice;
      let audio = this.sfxCache.get(key);
      if (!audio) {
        audio = new Audio(url);
        this.sfxCache.set(key, audio);
      }
      return audio;
    }

    async _preloadSfx(url, voice = 0) {
      const audio = this._getSfxAudio(url, voice);
      if (audio.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA || audio.error) return;

      await new Promise((resolve) => {
        const events = new AbortController();
        const finish = () => {
          clearTimeout(timeout);
          events.abort();
          resolve();
        };
        // An unavailable sound should never prevent the portrait from entering.
        const timeout = setTimeout(finish, 2000);
        audio.addEventListener('canplaythrough', finish, { signal: events.signal });
        audio.addEventListener('error', finish, { signal: events.signal });
      });
    }

    _playSfx(url, vol = 0.42, voice = 0) {
      if (!url || !this.isAudioEnabled()) return;
      try {
        const audio = this._getSfxAudio(url, voice);
        audio.volume = vol;
        if (audio.currentTime !== 0) audio.currentTime = 0;
        audio.play().catch(() => {});
      } catch {
        // ignore autoplay block
      }
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) this.clear();
    }

    async loadRole(roleId, playEntrance, onReady, onError) {
      this.clear();
      const loadToken = this.loadToken;
      const rig = window.DUNGEON_LIVE2D_RIGS[roleId];
      const model = window.DUNGEON_ROSTER_PARTS?.[roleId];

      try {
        if (!rig || !model) throw new Error('Missing roster rig');
        let atlas = this.atlases.get(roleId);
        if (!atlas) {
          atlas = new Image();
          atlas.src = new URL(
            '../assets/characters/roster-rigs/' + roleId + '.webp?v=6',
            document.baseURI
          ).href;
          await atlas.decode();
          if (loadToken !== this.loadToken) return;
          if (this.atlases.size >= 4) this.atlases.delete(this.atlases.keys().next().value);
          this.atlases.set(roleId, atlas);
        }
        if (loadToken !== this.loadToken || !this.enabled) return;

        const entranceScene = window.AbyssRosterEntrances.scenes[roleId];
        const shouldPlayEntrance = playEntrance && !this.idleOnly;
        if (shouldPlayEntrance) {
          const urls = Object.values(entranceScene.assets || {});
          const preloads = urls.map(async (url) => {
            this._getFxImage(url);
            const entry = this.fxImageCache.get(url);
            await entry.img.decode();
            entry.loaded = true;
          });
          if (entranceScene.preloadSfx && this.isAudioEnabled()) {
            if (entranceScene.cues[0] != null) preloads.push(this._preloadSfx(rig.sfxIntro));
            if (entranceScene.cues[1] != null) {
              preloads.push(this._preloadSfx(rig.sfxAction, rig.sfxIntro === rig.sfxAction ? 1 : 0));
            }
            if (entranceScene.extraSfx) {
              entranceScene.extraSfx.forEach(([, url, , voice = 0]) => preloads.push(this._preloadSfx(url, voice)));
            }
          }
          await Promise.allSettled(preloads);
          if (loadToken !== this.loadToken || !this.enabled) return;
        }

        this.activeRoleId = roleId;
        this.activeRig = rig;
        this.entranceScene = entranceScene;
        this.activeModel = model;
        this.activeImg = atlas;
        this.time = 0;
        Object.values(rig.fxAssets || {}).forEach((url) => this._getFxImage(url));
        this._getFxImage('../assets/combat-fx/common/spirit-mote.png');
        if (roleId === 'samurai' && this.isAudioEnabled()) {
          if (rig.sfxSheathe) this._preloadSfx(rig.sfxSheathe, 0);
          if (rig.sfxIntro) this._preloadSfx(rig.sfxIntro, 0);
          if (rig.sfxActionHeavy) this._preloadSfx(rig.sfxActionHeavy, 0);
          for (let v = 1; v <= 3; v++) this._preloadSfx(rig.sfxAction, v);
        }
        onReady();
        this._resize();
        if (shouldPlayEntrance) this.playEntrance();
        // Render before the next paint so the static fallback never flashes away.
        this._updateAndRender(0);
        this.start();
      } catch (error) {
        if (loadToken !== this.loadToken) return;
        this.clear();
        onError(error);
      }
    }

    playEntrance() {
      if (!this.activeRig) return;
      this.playMode = 'entrance';
      this.onEntranceChange(true);
      this.entranceElapsed = 0;
      this.entranceSfxFired = false;
      this.entranceMidSfxFired = false;
      this.entranceExtraSfxFired = new Set();
      this.entranceExtraSfxStopped = new Set();
      this.actionElapsed = -1;
      this.actionCooldown = 10.0;
      this.onActionLabel('');
      this._resize();
      if (this.enabled) this.start();
    }

    finishEntranceNow() {
      if (this.playMode === 'entrance') {
        this.sfxCache.forEach((audio) => audio.pause());
        this.playMode = 'idle';
        this.entranceElapsed = this.entranceScene.duration;
        this.onEntranceChange(false);
        this._resize();
        this.actionCooldown = 10.0;
      }
    }

    triggerSignatureAction() {
      if (!this.activeRig || this.playMode === 'entrance') return;
      this.actionElapsed = 0;
      this.actionSfxFired = false;
      this.actionRepeatSfxFired = false;
      this.actionSamuraiSlashCursor = 0;
      this.actionSamuraiSheatheSfx = false;
      this.actionSamuraiIntroSfx = false;
      this.actionFlashAt = -Infinity;
      this.onActionLabel(this.activeRig.action.name);
    }

    _playActionStrike(rig, voice = 0) {
      if (rig.action.flashOnStrike) this.actionFlashAt = this.actionElapsed;
      if (!rig.action.silent) this._playSfx(rig.sfxAction, 0.32, voice);
    }

    _setStageFlash(alpha) {
      if (alpha === this.stageFlash) return;
      this.stageFlash = alpha;
      this.onStageFlash(alpha);
    }

    clear() {
      this._setStageFlash(0);
      this.loadToken = {};
      this.onEntranceChange(false);
      this.playMode = 'idle';
      this.actionCooldown = 10.0;
      this.activeModel = null;
      this.sfxCache.forEach((audio) => audio.pause());
      this.activeRoleId = null;
      this.activeRig = null;
      this.activeImg = null;
      this.actionElapsed = -1;
      this.onActionLabel('');
      this.stop();
      this._clearCanvases();
    }

    destroy() {
      this.clear();
      this._resizeObserver?.disconnect();
      this._viewportEl?.removeEventListener('gameviewportresize', this._boundResize);
    }

    _clearCanvases() {
      this.bgCtx.clearRect(0, 0, this.bgFxCanvas.width, this.bgFxCanvas.height);
      this.fgCtx.clearRect(0, 0, this.fgFxCanvas.width, this.fgFxCanvas.height);
      this.partCtx.clearRect(0, 0, this.meshCanvas.width, this.meshCanvas.height);
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this._boundLoop);
    }

    stop() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
    }

    _loop(now) {
      if (!this.running) return;
      if (this.maxFps > 0 && now - this._lastFrameMs < (1000 / this.maxFps)) {
        this.rafId = requestAnimationFrame(this._boundLoop);
        return;
      }
      this._lastFrameMs = now;
      const dt = Math.min(0.12, Math.max(0.001, (now - this.lastTs) / 1000));
      this.lastTs = now;
      this.time += dt;

      // Advance entrance or periodic signature action (skipped in idleOnly mode)
      if (this.activeRig && this.activeImg) {
        if (this.idleOnly) {
          this.actionElapsed = -1;
          this.actionCooldown = 9999;
        }
        this._updateAndRender(dt);
      }

      this.rafId = requestAnimationFrame(this._boundLoop);
    }

    _updateAndRender(dt) {
      const rig = this.activeRig;
      const entrances = window.AbyssRosterEntrances;
      let scene = null;

      // 1. Entrance vs Idle + Periodic Action timeline
      let cam = { x: 0.5, y: 0.5, zoom: 1.0, rot: 0.0, black: 0.0 };
      let entranceNorm = 1.0;
      let actionAmp = 0.0;
      let actionU = 0.0;

      if (this.playMode === 'entrance') {
        this.entranceElapsed += dt;
        scene = this.entranceScene;
        entranceNorm = clamp(this.entranceElapsed / scene.duration, 0, 1);
        cam = entrances.camera(scene.camera, entranceNorm);

        if (!this.entranceSfxFired && scene.cues[0] != null && entranceNorm >= scene.cues[0]) {
          this.entranceSfxFired = true;
          this._playSfx(rig.sfxIntro, 0.38);
        }
        if (!this.entranceMidSfxFired && scene.cues[1] != null && entranceNorm >= scene.cues[1]) {
          this.entranceMidSfxFired = true;
          this._playSfx(rig.sfxAction, 0.4, rig.sfxIntro === rig.sfxAction ? 1 : 0);
        }
        if (scene.extraSfx) {
          scene.extraSfx.forEach(([cueAt, url, vol = 0.4, voice = 0, stopAt = null], idx) => {
            if (!this.entranceExtraSfxFired?.has(idx) && entranceNorm >= cueAt) {
              if (!this.entranceExtraSfxFired) this.entranceExtraSfxFired = new Set();
              this.entranceExtraSfxFired.add(idx);
              this._playSfx(url, vol, voice);
            }
            if (stopAt != null && !this.entranceExtraSfxStopped?.has(idx) && entranceNorm >= stopAt) {
              if (!this.entranceExtraSfxStopped) this.entranceExtraSfxStopped = new Set();
              this.entranceExtraSfxStopped.add(idx);
              const key = voice === 0 ? url : url + '#voice-' + voice;
              const audio = this.sfxCache.get(key);
              if (audio) {
                audio.pause();
                audio.currentTime = 0;
              }
            }
          });
        }
        if (scene.pose) {
          actionU = clamp((entranceNorm - scene.pose[0]) / (scene.pose[1] - scene.pose[0]), 0, 1);
          actionAmp = actionEnvelope(actionU);
        }

        if (scene.stopSfxOnEnd && entranceNorm >= 0.85 && entranceNorm < 1) {
          const fade = 1 - entrances.ease(0.85, 1.0, entranceNorm);
          const targets = [
            ...(scene.cues[0] != null ? [[rig.sfxIntro, 0.38, 0]] : []),
            ...(scene.cues[1] != null ? [[rig.sfxAction, 0.4, rig.sfxIntro === rig.sfxAction ? 1 : 0]] : []),
            ...(scene.extraSfx || []).map(([, url, vol = 0.4, voice = 0]) => [url, vol, voice])
          ];
          for (const [url, baseVol, voice] of targets) {
            if (!url) continue;
            const key = voice === 0 ? url : url + '#voice-' + voice;
            const audio = this.sfxCache.get(key);
            if (audio && !audio.paused) {
              audio.volume = Math.max(0, baseVol * fade);
            }
          }
        }
        if (entranceNorm >= 1) {
          if (scene.stopSfxOnEnd) {
            const keys = [
              ...(scene.cues[0] != null ? [[rig.sfxIntro, 0]] : []),
              ...(scene.cues[1] != null ? [[rig.sfxAction, rig.sfxIntro === rig.sfxAction ? 1 : 0]] : []),
              ...(scene.extraSfx || []).map(([, url, , voice = 0]) => [url, voice])
            ].filter(([url]) => Boolean(url));
            for (const [url, voice] of keys) {
              const key = voice === 0 ? url : url + '#voice-' + voice;
              const audio = this.sfxCache.get(key);
              if (audio) {
                audio.pause();
                audio.currentTime = 0;
              }
            }
          }
          this.playMode = 'idle';
          this.actionCooldown = 10.0;
          this.onEntranceChange(false);
          this._resize();
          scene = null;
        }
      } else {
        // Periodic Signature Action every 10 seconds
        if (this.actionElapsed >= 0) {
          this.actionElapsed += dt;
          const dur = rig.action.duration || 1.6;
          actionU = clamp(this.actionElapsed / dur, 0, 1);
          actionAmp = actionEnvelope(actionU);
          if (!this.actionSfxFired && actionU >= (rig.action.soundAt ?? 0.16)) {
            this.actionSfxFired = true;
            this._playActionStrike(rig);
          }
          if (!this.actionRepeatSfxFired && rig.action.repeatSoundAt != null && actionU >= rig.action.repeatSoundAt) {
            this.actionRepeatSfxFired = true;
            this._playActionStrike(rig, 1);
          }
          if (rig.action.fxType === 'samurai_swallow') {
            if (!this.actionSamuraiSheatheSfx && this.actionElapsed >= 0.0) {
              this.actionSamuraiSheatheSfx = true;
              this._playSfx(rig.sfxSheathe, 0.42, 0);
            }
            if (!this.actionSamuraiIntroSfx && this.actionElapsed >= 1.24) {
              this.actionSamuraiIntroSfx = true;
              this._playSfx(rig.sfxIntro, 0.44, 0);
            }
            const slashTimes = [2.68, 2.755, 2.83, 2.905];
            while ((this.actionSamuraiSlashCursor || 0) < 4 && this.actionElapsed >= slashTimes[this.actionSamuraiSlashCursor || 0]) {
              const idx = this.actionSamuraiSlashCursor || 0;
              this.actionSamuraiSlashCursor = idx + 1;
              if (idx === 3) {
                this._playSfx(rig.sfxActionHeavy, 0.52, 0);
                this.actionFlashAt = this.actionElapsed;
              } else {
                this._playSfx(rig.sfxAction, 0.42, idx + 1);
              }
            }
          }
          if (this.actionElapsed >= dur) {
            this.actionElapsed = -1;
            this.actionCooldown = rig.action.interval || 10.0;
            this.onActionLabel('');
          }
        } else {
          this.actionCooldown -= dt;
          if (this.actionCooldown <= 0) {
            this.triggerSignatureAction();
          }
        }
      }

      const flash = this.playMode === 'idle' && this.actionElapsed >= 0
        ? rig.action.flashOnStrike
          ? 1 - smoothstep(0.022, 0.088, this.actionElapsed - this.actionFlashAt)
          : rig.action.fxType === 'samurai_swallow' && this.actionElapsed >= this.actionFlashAt
            ? (1 - smoothstep(0.022, 0.14, this.actionElapsed - this.actionFlashAt)) * 0.78
            : 0
        : 0;
      this._setStageFlash(flash);

      // 3. Map Character Illustration Aspect (1728:2304 = 3:4) cleanly inside the stage viewport
      const W = this.meshCanvas.width;
      const H = this.meshCanvas.height;
      const [modelWidth, modelHeight] = this.activeModel.size;
      const imgAspect = modelWidth / modelHeight;
      const viewAspect = W / (H || 1);
      // Fit height to 92% of stage in idle, allowing generous headroom & pedestal breathing room
      let drawH = 0.92;
      let drawW = drawH * (imgAspect / viewAspect);
      if (drawW > 0.92) {
        drawW = 0.92;
        drawH = drawW * (viewAspect / imgAspect);
      }

      let anchorX = 0.5;
      let anchorY = lerp(0.5, 0.52, clamp(1 - (cam.zoom - 1) * 0.6, 0, 1));

      if (scene && entranceNorm > 0.78) {
        const portrait = this.getPortraitRect();
        const stage = this.hostEl.getBoundingClientRect();
        if (portrait.width && portrait.height && stage.width && stage.height) {
          const landing = entrances.ease(0.78, 0.995, entranceNorm);
          const scale = Math.min(0.92 * portrait.width / imgAspect, 0.92 * portrait.height);
          drawW = lerp(drawW, scale * imgAspect / stage.width, landing);
          drawH = lerp(drawH, scale / stage.height, landing);
          anchorX = lerp(anchorX, (portrait.left - stage.left + portrait.width * 0.5) / stage.width, landing);
          anchorY = lerp(anchorY, (portrait.top - stage.top + portrait.height * 0.52) / stage.height, landing);
        }
      }
      const cos = Math.cos(cam.rot);
      const sin = Math.sin(cam.rot);
      const charToView = (u, v) => {
        const x = (u - cam.x) * drawW * cam.zoom;
        const y = (v - cam.y) * drawH * cam.zoom;
        return [anchorX + x * cos - y * sin / viewAspect, anchorY + x * sin * viewAspect + y * cos];
      };

      if (scene) {
        const bg = this.bgCtx;
        bg.clearRect(0, 0, W, H);
        bg.save();
        const bgFade = scene.bgFade || [0.78, 0.99];
        bg.globalAlpha = 1 - entrances.ease(bgFade[0], bgFade[1], entranceNorm);
        bg.fillStyle = '#03040a';
        bg.fillRect(0, 0, W, H);
        const halo = bg.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, H * 0.68);
        halo.addColorStop(0, rig.accentSoft);
        halo.addColorStop(1, 'transparent');
        bg.globalAlpha *= entrances.ease(0.04, 0.55, entranceNorm) * 0.38;
        bg.fillStyle = halo;
        bg.fillRect(0, 0, W, H);
        bg.restore();
        if (scene.paintBg) {
          entrances.renderBg(scene, bg, W, H, entranceNorm, charToView,
            (key) => this._getFxImage(scene.assets?.[key]), rig.accent);
        }

        const alpha = entrances.ease(...scene.reveal, entranceNorm) * (scene.portraitAlpha?.(entranceNorm) ?? 1);
        this._renderParts(W, H, rig, cam, charToView, drawW, drawH, alpha, actionAmp, actionU,
          scene.armLift?.(entranceNorm) ?? 0, afterimageProgress(scene.afterimage, entranceNorm),
          scene.displacement?.(entranceNorm) ?? 0);
        if (scene.silhouetteReveal && alpha > 0.001) {
          this._applySilhouetteReveal(W, H, scene.silhouetteReveal(entranceNorm));
        }
        if (scene.orbMask) {
          this._maskMageOrbs(W, H, cam, charToView, drawW, drawH, scene.orbMask(entranceNorm));
        }
        if (cam.black > 0) this._maskEntrance(W, H, cam.black, scene.mask?.(entranceNorm));
        entrances.render(scene, this.fgCtx, W, H, entranceNorm, charToView,
          (key) => this._getFxImage(scene.assets?.[key]), rig.accent);
        if (scene.renderLayers) {
          scene.renderLayers(this.bgCtx, this.fgCtx, W, H, entranceNorm, (key) => this._getFxImage(scene.assets?.[key]));
        }
      } else {
        this._renderBgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU, dt);
        const vanish = rig.action.fxType === 'assassin_slash' && this.actionElapsed >= 0
          ? smoothstep(0.08, 0.23, actionU) * (1 - smoothstep(0.64, 0.86, actionU))
          : rig.action.fxType === 'samurai_swallow' && this.actionElapsed >= 0
            ? smoothstep(0.0, 0.36, this.actionElapsed) * (1 - smoothstep(3.25, 3.85, this.actionElapsed))
            : 0;
        const groundStrike = rig.action.fxType === 'warrior_ground';
        const lift = groundStrike ? entrances.warriorLift(actionU, rig.action.soundAt) : 0;
        this._renderParts(W, H, rig, cam, charToView, drawW, drawH, 1 - vanish, groundStrike ? 0 : actionAmp,
          actionU, lift, afterimageProgress(rig.action.afterimage, actionU));
        this._renderFgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU);
      }
    }

    _applySilhouetteReveal(W, H, { sweep = 0 }) {
      if (sweep >= 1) return;
      if (!this._silhouetteCanvas) {
        this._silhouetteCanvas = document.createElement('canvas');
        this._silhouetteCtx = this._silhouetteCanvas.getContext('2d');
        this._sweepCanvas = document.createElement('canvas');
        this._sweepCtx = this._sweepCanvas.getContext('2d');
      }
      const orig = this._silhouetteCanvas;
      const origCtx = this._silhouetteCtx;
      const swp = this._sweepCanvas;
      const swpCtx = this._sweepCtx;
      if (orig.width !== W || orig.height !== H) {
        orig.width = swp.width = W;
        orig.height = swp.height = H;
      }

      // Preserve the exact rendered illustration pixels & alpha mask.
      origCtx.clearRect(0, 0, W, H);
      origCtx.drawImage(this.meshCanvas, 0, 0);

      const angle = 0.36; // diagonal brush sweep (~20.6 deg)
      const diag = Math.hypot(W, H);
      const bandWidth = diag * 0.24;
      const leadX = -diag * 0.42 + sweep * (diag * 0.92 + bandWidth);
      const tailX = leadX - bandWidth;

      // 1. Base silhouette (dark sepia-black clipped to illustration alpha).
      const ctx = this.partCtx;
      ctx.save();
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = '#0e0a07';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      if (sweep <= 0) return;

      // 2. Unified brush pass:
      //    - Ahead of leadX: dark silhouette
      //    - [tailX, leadX]: yellow / brown / white gradient + white coordinate grid
      //    - Behind tailX: real full-color illustration (本尊) emerges immediately
      swpCtx.clearRect(0, 0, W, H);

      // 2a. Real illustration behind tailX.
      swpCtx.save();
      swpCtx.translate(W * 0.5, H * 0.5);
      swpCtx.rotate(angle);
      swpCtx.beginPath();
      swpCtx.rect(-diag, -diag, diag + tailX, diag * 2);
      swpCtx.clip();
      swpCtx.rotate(-angle);
      swpCtx.translate(-W * 0.5, -H * 0.5);
      swpCtx.drawImage(orig, 0, 0);
      swpCtx.restore();

      // 2b. Unified brown -> yellow/gold -> white gradient band [tailX, leadX].
      swpCtx.save();
      swpCtx.translate(W * 0.5, H * 0.5);
      swpCtx.rotate(angle);
      swpCtx.beginPath();
      swpCtx.rect(tailX, -diag, bandWidth, diag * 2);
      swpCtx.clip();

      const grad = swpCtx.createLinearGradient(tailX, 0, leadX, 0);
      grad.addColorStop(0.0, 'rgba(92, 54, 22, 0.92)');
      grad.addColorStop(0.32, 'rgba(176, 118, 40, 0.95)');
      grad.addColorStop(0.68, 'rgba(242, 193, 90, 0.97)');
      grad.addColorStop(0.90, 'rgba(255, 248, 220, 1.0)');
      grad.addColorStop(1.0, 'rgba(255, 255, 255, 1.0)');
      swpCtx.fillStyle = grad;
      swpCtx.fillRect(tailX, -diag, bandWidth, diag * 2);

      // White coordinate grid inside the sweeping band.
      swpCtx.rotate(-angle);
      swpCtx.translate(-W * 0.5, -H * 0.5);
      const step = Math.max(14, Math.round(Math.min(W, H) / 28));
      swpCtx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      swpCtx.lineWidth = Math.max(0.9, step * 0.05);
      swpCtx.beginPath();
      for (let gx = 0; gx <= W; gx += step) {
        swpCtx.moveTo(gx, 0);
        swpCtx.lineTo(gx, H);
      }
      for (let gy = 0; gy <= H; gy += step) {
        swpCtx.moveTo(0, gy);
        swpCtx.lineTo(W, gy);
      }
      swpCtx.stroke();
      swpCtx.restore();

      // 2c. Crisp glowing white-gold edge lines on both sides of the band.
      swpCtx.save();
      swpCtx.translate(W * 0.5, H * 0.5);
      swpCtx.rotate(angle);
      const frontGlow = swpCtx.createLinearGradient(leadX - 24, 0, leadX + 8, 0);
      frontGlow.addColorStop(0, 'rgba(255, 255, 255, 0)');
      frontGlow.addColorStop(0.7, 'rgba(255, 252, 235, 0.98)');
      frontGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      swpCtx.fillStyle = frontGlow;
      swpCtx.fillRect(leadX - 24, -diag, 32, diag * 2);

      const seamGlow = swpCtx.createLinearGradient(tailX - 18, 0, tailX + 18, 0);
      seamGlow.addColorStop(0, 'rgba(242, 193, 90, 0)');
      seamGlow.addColorStop(0.5, 'rgba(255, 238, 178, 0.9)');
      seamGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      swpCtx.fillStyle = seamGlow;
      swpCtx.fillRect(tailX - 18, -diag, 36, diag * 2);
      swpCtx.restore();

      // Clip the unified sweep strictly to the character silhouette alpha.
      swpCtx.save();
      swpCtx.globalCompositeOperation = 'destination-in';
      swpCtx.drawImage(orig, 0, 0);
      swpCtx.restore();

      ctx.drawImage(swp, 0, 0);
    }

    _maskEntrance(w, h, strength, opts) {
      const ctx = this.partCtx;
      const x = w * 0.5;
      const y = h * 0.50;
      const r = Math.min(w, h);
      const inner = opts?.inner ?? 0.072;
      const outer = opts?.outer ?? 0.44;
      const mid = opts?.mid ?? 0.42;
      const midFade = opts?.midFade ?? 0.35;
      const scaleY = opts?.scaleY ?? 1;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';
      if (scaleY !== 1) {
        ctx.translate(x, y);
        ctx.scale(1, scaleY);
        ctx.translate(-x, -y);
      }
      const gradient = ctx.createRadialGradient(x, y, r * inner, x, y, r * outer);
      gradient.addColorStop(0, '#000');
      gradient.addColorStop(mid, 'rgba(0,0,0,' + (1 - strength * midFade) + ')');
      gradient.addColorStop(1, 'rgba(0,0,0,' + (1 - strength) + ')');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, y - y / scaleY, w, h / scaleY);
      ctx.restore();
    }

    _maskMageOrbs(W, H, cam, project, drawW, drawH, masks) {
      const ctx = this.partCtx;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      for (const [u, v, rx, ry, alpha] of masks) {
        if (alpha <= 0) continue;
        const [x, y] = project(u, v);
        ctx.save();
        ctx.translate(x * W, y * H);
        ctx.rotate(cam.rot);
        ctx.scale(rx * drawW * W * cam.zoom, ry * drawH * H * cam.zoom);
        const edge = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        edge.addColorStop(0, '#000');
        edge.addColorStop(0.62, '#000');
        edge.addColorStop(1, 'transparent');
        ctx.globalAlpha = alpha;
        ctx.fillStyle = edge;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      }
      ctx.restore();
    }

    _renderParts(W, H, rig, cam, charToView, drawW, drawH, alpha, amplitude, beat, rightArmLift = 0, afterimage = 0, displacement = 0) {
      const ctx = this.partCtx;
      const { size: [width, height], parts } = this.activeModel;
      const pose = rig.action.pose;
      const idle = rig.idle;
      const breathBlend = this.playMode === 'entrance' ? 0.25 : 1.0;
      const breathSpeed = idle.breathSpeed || 1.6;
      const breathAmp = (idle.breathAmp || 0.0085) * breathBlend;
      // Smooth Live2D-style ParamBreath curve [0..1] + phase-lagged secondary motion
      const breathCycle = 0.5 - 0.5 * Math.cos(this.time * breathSpeed);
      const breathSigned = Math.sin(this.time * breathSpeed);
      const breathLag = 0.5 - 0.5 * Math.cos(this.time * breathSpeed - 0.55);
      const [left, top] = charToView(0, 0);
      const strum = this.activeRoleId === 'bard' ? Math.sin(beat * 5 * Math.PI) : 1;
      const snap = this.activeRoleId === 'sage'
        ? Math.sin(clamp((beat - 0.04) / 0.44, 0, 1) * Math.PI * 2) * (1 - smoothstep(0.38, 0.56, beat))
        : 1;

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(left * W, top * H);
      ctx.rotate(cam.rot);
      ctx.scale(drawW * W * cam.zoom / width, drawH * H * cam.zoom / height);

      // Anchor feet firmly at feetY so persistent idle breathing rises/falls organically
      // from the chest & shoulders without feet sliding or floating off the pedestal.
      const [rootX, rootY] = parts[0].pivot;
      const footY = (rig.bones.feetY || 0.91) * height;
      const scaleY = 1 + breathCycle * breathAmp * 2.1;
      const scaleX = 1 - breathCycle * breathAmp * 0.45;
      ctx.translate(rootX, footY);
      ctx.scale(scaleX, scaleY);
      ctx.translate(-rootX, -footY);

      ctx.translate(rootX, rootY);
      ctx.rotate(breathSigned * 0.0045 * breathBlend + (pose.chestRot || 0) * amplitude * 0.34);
      ctx.translate(-rootX, -rootY);
      const drawPose = (opacity, shift, scaleX = 1, scaleY = 1, pivotX = rootX, pivotY = 0) => {
        if (opacity <= 0) return;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(shift + pivotX, pivotY);
        ctx.scale(scaleX, scaleY);
        ctx.translate(-pivotX, -pivotY);
        for (const { bone, pivot: [x, y], rect, offset } of parts) {
          ctx.save();
          ctx.translate(x, y);
          if (bone === 'head') {
            const headBob = -breathLag * height * breathAmp * 0.36;
            ctx.translate(0, headBob);
            ctx.rotate(Math.sin(this.time * 1.15 - 0.7) * idle.headSway * 0.32 * breathBlend +
              (pose.headRot || 0) * amplitude * 0.38);
          } else if (bone !== 'body') {
            const side = bone === 'armL' ? 1 : -1;
            const accent = bone === 'armL' ? strum * snap : 1;
            const rotation = pose[bone + 'Rot'] || side * 0.035;
            const lift = Math.max(-11, Math.min(11, (pose[bone + 'Y'] || 0) * height * 0.16));
            const armBreathLift = -breathLag * height * breathAmp * 0.45;
            const authoredLift = bone === 'armR' ? rightArmLift * height : 0;
            ctx.translate(0, armBreathLift + lift * amplitude * accent + authoredLift);
            ctx.rotate(breathSigned * side * 0.015 * breathBlend + rotation * amplitude * accent * 0.46);
          }
          ctx.translate(-x, -y);
          ctx.drawImage(this.activeImg, ...rect, ...offset, rect[2], rect[3]);
          ctx.restore();
        }
        ctx.restore();
      };

      // Draw the trail in the same coordinates as the body, so the camera also scales it.
      const lungePivotX = (rig.bones.eyes?.[0] ?? 0.53) * width;
      const lungePivotY = (rig.bones.eyes?.[1] ?? 0.118) * height;
      if (afterimage > 0 && afterimage < 1) {
        const drift = width * (0.018 + afterimage * 0.068);
        const opacity = Math.sin(afterimage * Math.PI);
        if (displacement > 0) {
          // Rapidly expanding forward-zoom afterimages simulating a lunge toward the lens.
          const rush = Math.pow(afterimage, 0.65);
          const zoom1 = 1.12 + rush * 0.55;
          const zoom2 = 1.28 + rush * 1.10;
          const zoom3 = 1.48 + rush * 1.75;
          drawPose(opacity * 0.52, 0, zoom1, zoom1, lungePivotX, lungePivotY);
          drawPose(opacity * 0.34, 0, zoom2, zoom2, lungePivotX, lungePivotY);
          drawPose(opacity * 0.18, 0, zoom3, zoom3, lungePivotX, lungePivotY);
        } else {
          drawPose(opacity * 0.22, -drift * 2);
          drawPose(opacity * 0.49, -drift);
        }
      }
      if (displacement > 0) {
        const lungeZoom = 1 + Math.pow(displacement, 0.8) * 1.05;
        drawPose(alpha, 0, lungeZoom, lungeZoom, lungePivotX, lungePivotY);
      } else {
        drawPose(alpha, 0);
      }
      ctx.restore();
    }

    // =========================================================================
    // LAYER 1: BACKGROUND FX (RUNES, AURAS, SOUL ORBS, LIGHT PILLARS, CONSTELLATIONS)
    // =========================================================================
    _renderBgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU, dt) {
      const ctx = this.bgCtx;
      ctx.clearRect(0, 0, W, H);
      const t = this.time;

      // Advance shared particle pool
      for (const p of this.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        if (p.y < -0.1) { p.y = 1.1; p.x = Math.random(); }
        if (p.y > 1.1) { p.y = -0.1; p.x = Math.random(); }
        if (p.x < -0.1) p.x = 1.1;
        if (p.x > 1.1) p.x = -0.1;
      }

      // Soft feathered radial dark spotlight backdrop during entrance (no hard rectangular box edge)
      if (cam.black > 0.01) {
        const bgGrad = ctx.createRadialGradient(
          W * 0.5, H * 0.48, Math.min(W, H) * 0.12,
          W * 0.5, H * 0.48, Math.max(W, H) * 0.56
        );
        const aCore = clamp(cam.black * 0.92, 0, 0.92);
        const aMid = clamp(cam.black * 0.62, 0, 0.62);
        bgGrad.addColorStop(0, `rgba(5, 7, 10, ${aCore.toFixed(3)})`);
        bgGrad.addColorStop(0.62, `rgba(5, 7, 10, ${aMid.toFixed(3)})`);
        bgGrad.addColorStop(1, 'rgba(5, 7, 10, 0)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);
      }

      const [cx, cy] = charToView(rig.bones.chest[0], rig.bones.chest[1]);
      const px = cx * W;
      const py = cy * H;
      const baseR = Math.min(W, H) * 0.34 * Math.min(1.6, cam.zoom);

      // Soft class-themed backlight aura behind character
      const auraGrad = ctx.createRadialGradient(px, py, baseR * 0.08, px, py, baseR * 1.15);
      auraGrad.addColorStop(0, rig.accentSoft);
      auraGrad.addColorStop(0.55, 'rgba(20, 24, 30, 0.08)');
      auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, W, H);

      const id = this.activeRoleId;
      const fxIntensity = this.playMode === 'entrance'
        ? smoothstep(0.18, 0.55, entranceNorm) * (1.0 - smoothstep(0.88, 1.0, entranceNorm) * 0.5)
        : 0.25 + actionAmp * 0.75;

      // Class-Specific Background FX
      if (id === 'samurai') {
        const baseImg = this._getFxImage(rig.fxAssets.soulBase);
        const activeImg = this._getFxImage(rig.fxAssets.soulActive);
        const masksImg = this._getFxImage(rig.fxAssets.soulMasks);
        const readyImg = this._getFxImage(rig.fxAssets.soulReadyFx);
        if (baseImg && activeImg && masksImg) {
          if (!this._samuraiSoulLayers || this._samuraiSoulLayersSrc !== activeImg) {
            // Build the 4 masked magatama layers using the exact V1 samurai-soul-hud.js alignment (zero getImageData).
            const align = [
              { dx: 135, dy: -236, angle: 132.5, scale: 0.610 },
              { dx: 275, dy: 144,  angle: 228.5, scale: 0.596 },
              { dx: -103, dy: 298, angle: 311.8, scale: 0.589 },
              { dx: -271, dy: -75, angle: 401.5, scale: 0.609 }
            ];
            const PX = 256;
            this._samuraiSoulLayers = align.map((a, i) => {
              const c = document.createElement('canvas');
              c.width = c.height = PX;
              const g = c.getContext('2d');
              g.filter = 'brightness(1.55) saturate(2.45)';
              g.drawImage(baseImg, 0, 0, PX, PX);
              g.filter = 'none';
              g.save();
              g.translate((627 + a.dx) * PX / 1254, (627 + a.dy) * PX / 1254);
              g.rotate(a.angle * Math.PI / 180);
              g.scale(a.scale, a.scale);
              g.globalAlpha = 0.99;
              g.drawImage(activeImg, -PX / 2, -PX / 2, PX, PX);
              g.restore();
              g.globalCompositeOperation = 'destination-in';
              g.drawImage(masksImg, i * 256, 0, 256, 256, 0, 0, PX, PX);
              return c;
            });
            this._samuraiSoulLayersSrc = activeImg;
          }

          // Magatamas fill 0 -> 1 -> 2 -> 3 -> 4 smoothly over the 10s idle countdown; hold full during swallow action.
          const interval = rig.action.interval || 10.0;
          const isSwallow = this.actionElapsed >= 0 && rig.action.fxType === 'samurai_swallow';
          const progress = isSwallow
            ? (this.actionElapsed < 2.95 ? 4.0 : 4.0 * (1 - smoothstep(2.95, 3.65, this.actionElapsed)))
            : clamp((interval - Math.max(0, this.actionCooldown)) / 2.0, 0, 4);

          const s = baseR * 1.28;
          ctx.save();
          ctx.translate(px, py * 0.96);
          ctx.globalAlpha = 0.86;
          ctx.drawImage(baseImg, -s / 2, -s / 2, s, s);
          for (let i = 0; i < 4; i++) {
            const slotA = clamp(progress - i, 0, 1);
            if (slotA <= 0.005) continue;
            ctx.globalAlpha = slotA * 0.96;
            ctx.drawImage(this._samuraiSoulLayers[i], -s / 2, -s / 2, s, s);
          }
          if (readyImg && progress > 3.20) {
            const bloom = 0.88 + 0.12 * Math.sin(t * 2.0);
            const fullA = smoothstep(3.20, 4.0, progress);
            ctx.globalCompositeOperation = 'screen';
            ctx.globalAlpha = clamp(fullA * 0.34 * bloom, 0, 0.45);
            ctx.drawImage(readyImg, -s * 0.52, -s * 0.52, s * 1.04, s * 1.04);
          }
          ctx.restore();
        }
      } else if (id === 'mage') {
        const core = this._getFxImage(rig.fxAssets.core);
        if (core) {
          ctx.save();
          ctx.translate(px, py * 0.96);
          ctx.rotate(t * 0.35);
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = clamp(fxIntensity * 0.75, 0.18, 0.85);
          const s = baseR * (1.45 + actionAmp * 0.25);
          ctx.drawImage(core, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
      } else if (id === 'paladin') {
        // Painterly golden cathedral halo & crest rays (zero primitive trapezoids)
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const shield = this._getFxImage(rig.fxAssets.shield);
        const crest = this._getFxImage(rig.fxAssets.crest);
        const flare = this._getFxImage(rig.fxAssets.flare);
        if (crest) {
          ctx.save();
          ctx.translate(px, py - baseR * 0.10);
          ctx.rotate(t * 0.14);
          ctx.globalAlpha = clamp(fxIntensity * 0.68, 0.22, 0.84);
          const s = baseR * (1.85 + actionAmp * 0.30);
          ctx.drawImage(crest, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        if (flare) {
          ctx.save();
          ctx.translate(px, py - baseR * 0.18);
          ctx.globalAlpha = clamp(fxIntensity * 0.42, 0.12, 0.58);
          const s = baseR * (1.5 + actionAmp * 0.35);
          ctx.drawImage(flare, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        if (shield) {
          ctx.globalAlpha = clamp(fxIntensity * 0.48, 0.12, 0.65);
          const s = baseR * (1.35 + actionAmp * 0.22);
          ctx.drawImage(shield, px - s / 2, py - s * 0.56, s, s);
        }
        ctx.restore();
      } else if (id === 'stargazer') {
        const galaxy = this._getFxImage(rig.fxAssets.galaxy);
        const constel = this._getFxImage(rig.fxAssets.constellation);
        ctx.save();
        ctx.translate(px, py * 0.9);
        ctx.globalCompositeOperation = 'screen';
        if (galaxy) {
          ctx.save();
          ctx.rotate(t * 0.15);
          ctx.globalAlpha = clamp(fxIntensity * 0.72, 0.22, 0.85);
          const s = baseR * 1.75;
          ctx.drawImage(galaxy, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        if (constel) {
          ctx.save();
          ctx.rotate(-t * 0.22);
          ctx.globalAlpha = clamp(fxIntensity * 0.62, 0.18, 0.78);
          const s = baseR * 1.55;
          ctx.drawImage(constel, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        const astrolabe = this._getFxImage(rig.fxAssets.astrolabe);
        if (astrolabe) {
          ctx.save();
          ctx.rotate(t * 0.18);
          ctx.globalAlpha = clamp(fxIntensity * 0.72, 0.24, 0.88);
          const s = baseR * 1.58;
          ctx.drawImage(astrolabe, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        ctx.restore();
      } else if (id === 'bard') {
        const ribbon = this._getFxImage(rig.fxAssets.ribbon);
        if (ribbon) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(Math.sin(t * 0.7) * 0.08);
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = clamp(fxIntensity * 0.68, 0.18, 0.82);
          const s = baseR * 1.8;
          ctx.drawImage(ribbon, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
      } else if (id === 'druid') {
        const roots = this._getFxImage(rig.fxAssets.roots);
        if (roots) {
          ctx.save();
          ctx.globalAlpha = clamp(fxIntensity * 0.45, 0.1, 0.55);
          const s = baseR * 1.55;
          ctx.drawImage(roots, px - s / 2, py + baseR * 0.05 - s * 0.4, s, s);
          ctx.restore();
        }
      } else if (id === 'alchemist') {
        const orb = this._getFxImage(rig.fxAssets.orb);
        if (orb) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(t * 0.45);
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = clamp(fxIntensity * 0.55, 0.14, 0.72);
          const s = baseR * 1.35;
          ctx.drawImage(orb, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
      } else if (id === 'sage') {
        this._fxSage(ctx, W, H, rig, charToView, actionU);
      }
    }

    // =========================================================================
    // LAYER 2: FOREGROUND FX (EYES, CUT-INS, MATH CURVES, BUTTERFLIES, NOTES, SLASHES)
    // =========================================================================
    _renderFgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU) {
      const ctx = this.fgCtx;
      ctx.clearRect(0, 0, W, H);
      const t = this.time;
      const id = this.activeRoleId;

      // Class-specific foreground effects and entrance cut-ins.
      if (id === 'samurai') {
        this._fxSamurai(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'bard') {
        this._fxBard(ctx, W, H, rig, charToView, actionU);
      } else if (id === 'dreamweaver') {
        this._fxDreamweaver(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'warrior') {
        this._fxWarrior(ctx, W, H, rig, charToView, actionU);
      } else if (id === 'assassin') {
        this._fxAssassin(ctx, W, H, rig, charToView, actionU);
      } else if (id === 'onmyoji') {
        this._fxOnmyoji(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'augur') {
        this._fxAugur(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'archer') {
        this._fxArcher(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'alchemist') {
        this._fxAlchemist(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'druid') {
        this._fxDruid(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'gladiator') {
        this._fxGladiator(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU);
      } else if (id === 'mage' || id === 'paladin' || id === 'stargazer') {
        this._fxAmbientMotes(ctx, W, H, rig.accent, 0.35 + actionAmp * 0.55);
      }

    }

    // --- SAMURAI: Idle cross-fade to exact-size sheathed pose -> samurai-skill.mp3 -> black -> samurai-eye.png -> 4-hit 密劍・燕返 -> back to unsheathed ---
    _fxSamurai(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU) {
      const t = this.time;
      if (this.actionElapsed >= 0 && rig.action.fxType === 'samurai_swallow') {
        const sec = this.actionElapsed;
        const sheathed = this._getFxImage(rig.fxAssets.sheathed);
        const sheathedA = smoothstep(0.0, 0.36, sec) * (1 - smoothstep(0.95, 1.18, sec));
        if (sheathed && sheathedA > 0.005) {
          // Use the exact same charToView projection as _renderParts so portrait size & anchor match 1:1.
          const [tlx, tly] = charToView(0, 0);
          const [brx, bry] = charToView(1, 1);
          ctx.save();
          ctx.globalAlpha = sheathedA;
          ctx.drawImage(sheathed, tlx * W, tly * H, (brx - tlx) * W, (bry - tly) * H);
          ctx.restore();
        }

        const lib = window.AbyssRosterEntrances;
        if (lib?.drawSamuraiSwallowSequence) {
          const unit = Math.min(W, H) / 720;
          ctx.save();
          ctx.translate(W / 2, H / 2);
          ctx.scale(unit, unit);
          lib.drawSamuraiSwallowSequence(ctx, sec, this._getFxImage(rig.fxAssets.eye), {
            fadeToBlackStart: 0.95,
            fadeToBlackEnd: 1.18,
            eyeIntroAt: 1.24,
            eyeOpenAt: 2.24,      // 1.00s after samurai-skill2-intro.mp3
            eyeExitEnd: 2.64,     // eye strip vanishes before swallow starts
            swallowStartAt: 2.68,
            swallowInterval: 0.075,
            swallowAngles: [-0.54, 0.57, -0.095, -0.81],
            swallowOffsetY: [-3, 4, -6, 0],
            fadeOutStart: 3.30,
            fadeOutEnd: 3.98,
          });
          ctx.restore();
        }
      }

      // Rising blue Spirit-Soul (武魂) wisps around blade using painterly spirit-mote sprite
      const mote = this._getFxImage('../assets/combat-fx/common/spirit-mote.png');
      const [kx, ky] = charToView(0.47, 0.28);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 14; i++) {
        const p = this.particles[i];
        const life = (t * 0.75 + p.phase) % 1;
        const x = kx * W + Math.sin(t * 2.3 + p.seed) * W * 0.08 * (1 + actionAmp);
        const y = ky * H + (0.24 - life) * H * 0.34;
        const sz = (14 + p.size * 18) * (1 - life * 0.5) * (1 + actionAmp * 0.6);
        const a = Math.sin(life * Math.PI) * (0.48 + actionAmp * 0.42);
        if (mote) {
          ctx.globalAlpha = a;
          ctx.drawImage(mote, x - sz / 2, y - sz / 2, sz, sz);
        }
      }
      ctx.restore();
    }

    _fxSage(ctx, W, H, rig, charToView, actionU) {
      const unit = Math.min(W, H);
      const t = this.time;
      const TAU = Math.PI * 2;
      const start = rig.action.soundAt ?? 0.30;
      const hasBurst = this.actionElapsed >= 0 && actionU >= start;
      const p = hasBurst ? clamp((actionU - start) / Math.max(0.001, 1 - start), 0, 1) : 0;
      const burstFade = hasBurst ? smoothstep(0, 0.08, p) * (1 - smoothstep(0.68, 1, p)) : 0;

      // Ambient orbiting mathematical symbol particles during idle.
      const [cx, cy] = charToView(rig.bones.chest[0], rig.bones.chest[1] + 0.04);
      const orbitCenterX = cx * W;
      const orbitCenterY = cy * H;
      const symbols = ['∑', '∫', 'π', 'φ', '∂', '∞', '√', 'θ', 'λ', 'Δ', '≈', '∇'];
      const orbitCount = symbols.length;
      const orbitBoost = 1 + burstFade * 0.45;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < orbitCount; i++) {
        const seed = i * 1.913 + 0.47;
        const speed = (i % 2 === 0 ? 1 : -0.78) * (0.22 + (i % 4) * 0.045);
        const angle = t * speed + (i / orbitCount) * TAU;
        const rx = unit * (0.22 + (i % 3) * 0.075);
        const ry = unit * (0.085 + (i % 3) * 0.032);
        const tilt = ((i % 3) - 1) * 0.28;
        const lx = Math.cos(angle) * rx;
        const ly = Math.sin(angle) * ry;
        const px = orbitCenterX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        const py = orbitCenterY + lx * Math.sin(tilt) + ly * Math.cos(tilt)
          + Math.sin(t * 0.9 + seed) * unit * 0.022 + ((i % 4) - 1.5) * unit * 0.075;
        const depth = 0.5 + 0.5 * Math.sin(angle);
        const twinkle = 0.72 + 0.28 * Math.sin(t * 2.1 + seed * 3);
        const alpha = clamp((0.18 + 0.34 * depth) * twinkle * orbitBoost, 0, 0.82);
        const size = Math.max(11, Math.round(unit * (0.022 + 0.015 * depth)));
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(t * 0.65 + seed) * 0.16);
        ctx.font = `italic ${size}px Georgia,"Times New Roman",serif`;
        ctx.fillStyle = `rgba(255, 224, 138, ${alpha})`;
        ctx.shadowColor = `rgba(234, 160, 36, ${alpha * 0.85})`;
        ctx.shadowBlur = size * 0.6;
        ctx.fillText(symbols[i], 0, 0);
        ctx.restore();
      }
      ctx.restore();

      if (!hasBurst || burstFade <= 0.002) return;
      const fade = burstFade;

      const [hx, hy] = charToView(...rig.bones.armL);
      const ox = hx * W;
      const oy = hy * H;
      const maxR = unit * 0.36;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft golden aura behind the hand as waves emerge.
      const glowR = maxR * (0.35 + 0.65 * Math.pow(p, 0.6));
      const glowAlpha = fade * (0.28 + 0.24 * Math.exp(-p * 4.5));
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, glowR);
      g.addColorStop(0, `rgba(255, 240, 175, ${glowAlpha})`);
      g.addColorStop(0.32, `rgba(255, 198, 57, ${glowAlpha * 0.55})`);
      g.addColorStop(1, 'rgba(211, 142, 24, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(ox - glowR, oy - glowR, glowR * 2, glowR * 2);

      // Several expanding golden ripples (concentric rings behind the arm).
      const rippleCount = 4;
      for (let i = 0; i < rippleCount; i++) {
        const rp = clamp((p - i * 0.09) / 0.68, 0, 1);
        if (rp <= 0 || rp >= 1) continue;
        const ease = 1 - Math.pow(1 - rp, 3);
        const rx = maxR * (0.14 + 0.92 * ease);
        const ry = rx * 0.88;
        const ra = Math.sin(rp * Math.PI) * fade * (0.72 - i * 0.09);
        if (ra <= 0.005) continue;

        ctx.beginPath();
        ctx.ellipse(ox, oy, rx, ry, -0.18 + i * 0.08, 0, TAU);
        ctx.strokeStyle = `rgba(234, 160, 36, ${ra * 0.22})`;
        ctx.lineWidth = Math.max(4, unit * 0.011 * (1 - rp * 0.45));
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 214, 96, ${ra * 0.85})`;
        ctx.lineWidth = Math.max(1.2, unit * 0.0028 * (1 - rp * 0.35));
        ctx.stroke();
      }

      // Single flowing golden sine curve expanding outward from the center behind the arm.
      const waves = [
        { angle: -0.06, span: 1.15, amp: 0.16, freq: 2.4, phase: 0.0, width: 1.65, alpha: 0.94, delay: 0.0 }
      ];
      const segments = 96;
      for (const w of waves) {
        const wp = clamp((p - w.delay) / 0.88, 0, 1);
        if (wp <= 0) continue;
        const reveal = 1 - Math.pow(1 - clamp(wp / 0.65, 0, 1), 3);
        const halfLen = maxR * w.span * reveal;
        const wa = fade * w.alpha * (1 - smoothstep(0.76, 1, wp));
        if (wa <= 0.005 || halfLen <= 1) continue;

        const c = Math.cos(w.angle);
        const s = Math.sin(w.angle);
        const startT = -reveal;
        const endT = reveal;
        const trace = (fromIdx, toIdx) => {
          ctx.beginPath();
          for (let k = fromIdx; k <= toIdx; k++) {
            const frac = k / segments;
            const u = startT + (endT - startT) * frac;
            const env = Math.pow(Math.max(0, 1 - (u / Math.max(0.001, reveal)) * (u / Math.max(0.001, reveal))), 0.65);
            const lx = (u / Math.max(0.001, reveal)) * halfLen;
            const ly = Math.sin(u * Math.PI * w.freq - p * 4.2 + w.phase) * maxR * w.amp * env;
            const px = ox + lx * c - ly * s;
            const py = oy + lx * s + ly * c;
            if (k === fromIdx) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
        };

        trace(0, segments);
        ctx.strokeStyle = `rgba(234, 160, 36, ${wa * 0.14})`;
        ctx.lineWidth = Math.max(4, unit * 0.011 * w.width);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 198, 57, ${wa * 0.28})`;
        ctx.lineWidth = Math.max(2.2, unit * 0.0052 * w.width);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 212, 92, ${wa * 0.88})`;
        ctx.lineWidth = Math.max(1.1, unit * 0.0024 * w.width);
        ctx.stroke();

        // Bright traveling glint along each sine wave.
        const glint = Math.floor(((wp * 1.1 + w.delay * 2) % 1) * (segments - 10));
        trace(glint, Math.min(segments, glint + 10));
        ctx.strokeStyle = `rgba(255, 246, 188, ${wa * 0.85})`;
        ctx.lineWidth = Math.max(1.4, unit * 0.0032 * w.width);
        ctx.stroke();
      }

      ctx.restore();
    }

    _fxBard(ctx, W, H, rig, charToView, actionU) {
      if (actionU <= rig.action.soundAt) return;
      const [x, y] = charToView(...rig.bones.armL);
      const progress = (actionU - rig.action.soundAt) / 0.84;
      window.AbyssRosterEntrances.bardRipples(ctx, x * W, y * H,
        this._getFxImage(rig.fxAssets.ripple), progress, Math.min(W, H) * 0.88);
    }

    // --- DREAMWEAVER: Swirling Iridescent Painterly Dream Butterflies ---
    _fxDreamweaver(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const t = this.time;
      const bf = this._getFxImage(rig.fxAssets.butterfly);
      if (!bf) return;
      const count = 8 + Math.round(actionAmp * 6);
      const energy = 0.5 + actionAmp * 0.45;
      const aspect = bf.naturalHeight / bf.naturalWidth;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < count; i++) {
        const p = this.particles[i % this.particles.length];
        const angle = t * (0.42 + (i % 4) * 0.1) + p.seed;
        const spread = 0.26 + actionAmp * 0.12;
        const bx = W * 0.5 + Math.cos(angle) * W * spread * (0.58 + (i % 3) * 0.22);
        const by = H * 0.46 + Math.sin(angle * 1.3 + i) * H * 0.32;
        const flap = 0.3 + 0.7 * Math.abs(Math.sin(t * (7 + (i % 4) * 1.5) + p.phase));
        const bw = Math.min(W, H) * (0.055 + p.size * 0.032);
        const bh = bw * aspect;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(Math.sin(angle) * 0.42);
        ctx.scale((i % 2 ? -1 : 1) * flap, 1);
        ctx.globalAlpha = clamp(energy * (0.45 + 0.38 * flap), 0.18, 0.9);
        ctx.drawImage(bf, -bw / 2, -bh / 2, bw, bh);
        ctx.restore();
      }
      ctx.restore();
    }

    // --- WARRIOR: Metallic Blade Glint Sweep & Iron Sparks ---
    _fxWarrior(ctx, W, H, rig, charToView, actionU) {
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.3);
      const progress = (actionU - rig.action.soundAt) / (1 - rig.action.soundAt);
      if (progress <= 0 || progress >= 1) return;

      const [x, y] = charToView(0.711, 0.928);
      window.AbyssRosterEntrances.warriorImpact(ctx, x * W, y * H, progress,
        this._getFxImage(rig.fxAssets.rock), this._getFxImage(rig.fxAssets.spark), Math.min(W, H) / 720);
    }

    _fxAssassin(ctx, W, H, rig, charToView, actionU) {
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.28);
      if (actionU <= 0 || actionU >= 1) return;

      const [x, y] = charToView(...rig.bones.chest);
      const size = Math.min(W, H);
      const slash = this._getFxImage(rig.fxAssets.slash);
      window.AbyssRosterEntrances.assassinCuts(ctx, x * W, y * H, slash,
        (actionU - rig.action.soundAt) / 0.39, size * 0.92);
    }

    // --- ONMYOJI: Orbiting Painterly Ofuda Talismans ---
    _fxOnmyoji(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const t = this.time;
      const energy = 0.48 + actionAmp * 0.5;
      const [oxN, oyN] = charToView(rig.bones.armL[0], rig.bones.armL[1]);
      const card = this._getFxImage(rig.fxAssets.card);
      if (card) {
        const aspect = card.naturalHeight / card.naturalWidth;
        ctx.save();
        for (let i = 0; i < 6; i++) {
          const a = t * 1.0 + i * (Math.PI * 2 / 6);
          const rx = Math.min(W, H) * (0.15 + actionAmp * 0.07);
          const ry = rx * 0.45;
          const x = oxN * W + Math.cos(a) * rx;
          const y = oyN * H + Math.sin(a) * ry - 18;
          const tw = Math.min(W, H) * 0.044;
          const th = tw * aspect;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.sin(a) * 0.34);
          ctx.scale(Math.cos(a) * 0.35 + 0.65, 1);
          ctx.globalAlpha = clamp(energy * (0.58 + 0.38 * Math.sin(a)), 0.25, 0.94);
          ctx.drawImage(card, -tw / 2, -th / 2, tw, th);
          ctx.restore();
        }
        ctx.restore();
      }
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.3 + actionAmp * 0.5);
    }

    // --- AUGUR: Swirling Amethyst Crystal Orb Glow & Mystical Motes ---
    _fxAugur(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const t = this.time;
      const energy = 0.45 + actionAmp * 0.5;
      const [cx, cy] = charToView(0.51, 0.335);
      const orb = this._getFxImage(rig.fxAssets.orb);
      if (orb) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.translate(cx * W, cy * H);
        ctx.rotate(t * 0.24);
        ctx.globalAlpha = clamp(energy * 0.72, 0.28, 0.85);
        const s = Math.min(W, H) * (0.21 + actionAmp * 0.05);
        ctx.drawImage(orb, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.35 + actionAmp * 0.5);
    }

    // --- ARCHER: Painterly Arcane Scope Reticle & Luminous Emerald Motes ---
    _fxArcher(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const energy = actionAmp;
      const reticle = this._getFxImage(rig.fxAssets.reticle);
      if (reticle && energy > 0.05) {
        const [bx, by] = charToView(0.72, 0.42);
        const sz = Math.min(W, H) * (0.22 + (1 - energy) * 0.08);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.translate(bx * W, by * H);
        ctx.rotate(this.time * 0.45);
        ctx.globalAlpha = energy * 0.82;
        ctx.drawImage(reticle, -sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      }
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.3 + actionAmp * 0.5);
    }

    // --- ALCHEMIST: Rising Painterly Neon-Emerald Alchemical Bubbles ---
    _fxAlchemist(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const t = this.time;
      const [fx, fy] = charToView(rig.bones.armR[0], rig.bones.armR[1]);
      const bubble = this._getFxImage(rig.fxAssets.bubble);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 12; i++) {
        const p = this.particles[i];
        const life = (t * 0.58 + p.phase) % 1;
        const x = fx * W + Math.sin(life * 5.6 + p.seed) * W * 0.045;
        const y = fy * H - life * H * 0.25;
        const sz = (14 + p.size * 22) * (0.6 + life * 0.65) * (1 + actionAmp * 0.35);
        const a = Math.sin(life * Math.PI) * (0.68 + actionAmp * 0.25);
        if (bubble) {
          ctx.globalAlpha = a;
          ctx.drawImage(bubble, x - sz / 2, y - sz / 2, sz, sz);
        }
      }
      ctx.restore();
    }

    // --- DRUID: Swirling Painterly Forest Leaves & Emerald Spirit Wisps ---
    _fxDruid(ctx, W, H, rig, charToView, entranceNorm, actionAmp) {
      const t = this.time;
      const leaf = this._getFxImage(rig.fxAssets.leaf);
      ctx.save();
      for (let i = 0; i < 12; i++) {
        const p = this.particles[i];
        const x = p.x * W;
        const y = p.y * H;
        const sz = (18 + p.size * 20) * (0.9 + actionAmp * 0.25);
        if (leaf) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(p.rot + t * 0.85);
          ctx.globalAlpha = clamp(0.42 + actionAmp * 0.45, 0.2, 0.9);
          ctx.drawImage(leaf, -sz / 2, -sz / 2, sz, sz);
          ctx.restore();
        }
      }
      ctx.restore();
      this._fxAmbientMotes(ctx, W, H, rig.accent, 0.32 + actionAmp * 0.45);
    }

    // --- GLADIATOR: Rising Blazing Arena Embers & Blood-Oath Pulse ---
    _fxGladiator(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU) {
      const oath = this._getFxImage(rig.fxAssets.oath);
      if (oath && actionAmp > 0.06) {
        const [cx, cy] = charToView(0.48, 0.38);
        const env = Math.sin(actionU * Math.PI);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = env * 0.78;
        const s = Math.min(W, H) * (0.38 + actionU * 0.18);
        ctx.drawImage(oath, cx * W - s / 2, cy * H - s / 2, s, s);
        ctx.restore();
      }
      this._fxAmbientMotes(ctx, W, H, '#ff7a45', 0.55 + actionAmp * 0.45);
    }

    _hexToRgb(color) {
      return [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16) / 255);
    }

    _fxAmbientMotes(ctx, W, H, color, strength) {
      const mote = this._getFxImage('../assets/combat-fx/common/spirit-mote.png');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 16; i++) {
        const p = this.particles[i];
        const x = p.x * W;
        const y = p.y * H;
        const sz = (10 + p.size * 14) * (0.8 + strength * 0.55);
        const a = clamp(strength * (0.28 + 0.48 * Math.abs(Math.sin(this.time * p.speed + p.phase))), 0.08, 0.85);
        if (mote) {
          ctx.globalAlpha = a;
          ctx.drawImage(mote, x - sz / 2, y - sz / 2, sz, sz);
        }
      }
      ctx.restore();
    }
  }

  window.AbyssLive2DStage = AbyssLive2DStage;
})();

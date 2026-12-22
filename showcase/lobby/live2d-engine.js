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

      // Periodic action timer
      this.actionCooldown = 3.2;
      this.actionElapsed = -1;
      this.actionSfxFired = false;
      this.actionRepeatSfxFired = false;
      this.actionFlashAt = -Infinity;
      this.stageFlash = 0;

      // Persistent FX particle pool (butterflies, embers, notes, talismans, cards, leaves)
      this.particles = [];
      this._seedParticles();

      this._boundLoop = this._loop.bind(this);
      this._resize();
      new ResizeObserver(() => this._resize()).observe(this.hostEl);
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
            '../../public/assets/characters/roster-rigs/' + roleId + '.webp?v=4',
            document.baseURI
          ).href;
          await atlas.decode();
          if (loadToken !== this.loadToken) return;
          if (this.atlases.size >= 4) this.atlases.delete(this.atlases.keys().next().value);
          this.atlases.set(roleId, atlas);
        }
        if (loadToken !== this.loadToken || !this.enabled) return;

        const entranceScene = window.AbyssRosterEntrances.scenes[roleId];
        if (playEntrance) {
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
        this._getFxImage('../../public/assets/combat-fx/common/spirit-mote.png');
        onReady();
        this._resize();
        if (playEntrance) this.playEntrance();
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
      this.actionElapsed = -1;
      this.actionCooldown = 3.2;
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
        this.actionCooldown = 3.2;
      }
    }

    triggerSignatureAction() {
      if (!this.activeRig || this.playMode === 'entrance') return;
      this.actionElapsed = 0;
      this.actionSfxFired = false;
      this.actionRepeatSfxFired = false;
      this.actionFlashAt = -Infinity;
      this.onActionLabel(this.activeRig.action.name);
    }

    _playActionStrike(rig, voice = 0) {
      if (rig.action.flashOnStrike) this.actionFlashAt = this.actionElapsed;
      this._playSfx(rig.sfxAction, 0.32, voice);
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
      this.actionCooldown = 3.2;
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
      const dt = Math.min(0.12, Math.max(0.001, (now - this.lastTs) / 1000));
      this.lastTs = now;
      this.time += dt;

      // Advance entrance or periodic signature action
      if (this.activeRig && this.activeImg) {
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
        if (scene.pose) {
          actionU = clamp((entranceNorm - scene.pose[0]) / (scene.pose[1] - scene.pose[0]), 0, 1);
          actionAmp = actionEnvelope(actionU);
        }

        if (entranceNorm >= 1) {
          this.playMode = 'idle';
          this.actionCooldown = 3.0;
          this.onEntranceChange(false);
          this._resize();
          scene = null;
        }
      } else {
        // Periodic Signature Action every ~4.6-5.4 seconds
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
          if (this.actionElapsed >= dur) {
            this.actionElapsed = -1;
            this.actionCooldown = rig.action.interval || 5.0;
            this.onActionLabel('');
          }
        } else {
          this.actionCooldown -= dt;
          if (this.actionCooldown <= 0) {
            this.triggerSignatureAction();
          }
        }
      }

      const flash = this.playMode === 'idle' && this.actionElapsed >= 0 && rig.action.flashOnStrike
        ? 1 - smoothstep(0.022, 0.088, this.actionElapsed - this.actionFlashAt)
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
        bg.globalAlpha = 1 - entrances.ease(0.78, 0.99, entranceNorm);
        bg.fillStyle = '#03040a';
        bg.fillRect(0, 0, W, H);
        const halo = bg.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, H * 0.68);
        halo.addColorStop(0, rig.accentSoft);
        halo.addColorStop(1, 'transparent');
        bg.globalAlpha *= entrances.ease(0.04, 0.55, entranceNorm) * 0.38;
        bg.fillStyle = halo;
        bg.fillRect(0, 0, W, H);
        bg.restore();

        const alpha = entrances.ease(...scene.reveal, entranceNorm) * (scene.portraitAlpha?.(entranceNorm) ?? 1);
        this._renderParts(W, H, rig, cam, charToView, drawW, drawH, alpha, actionAmp, actionU,
          scene.armLift?.(entranceNorm) ?? 0, afterimageProgress(scene.afterimage, entranceNorm),
          scene.displacement?.(entranceNorm) ?? 0);
        if (scene.orbMask) {
          this._maskMageOrbs(W, H, cam, charToView, drawW, drawH, scene.orbMask(entranceNorm));
        }
        if (cam.black > 0) this._maskEntrance(W, H, cam.black);
        entrances.render(scene, this.fgCtx, W, H, entranceNorm, charToView,
          (key) => this._getFxImage(scene.assets?.[key]), rig.accent);
      } else {
        this._renderBgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU, dt);
        const vanish = rig.action.fxType === 'assassin_slash' && this.actionElapsed >= 0
          ? smoothstep(0.08, 0.23, actionU) * (1 - smoothstep(0.64, 0.86, actionU))
          : 0;
        const groundStrike = rig.action.fxType === 'warrior_ground';
        const lift = groundStrike ? entrances.warriorLift(actionU, rig.action.soundAt) : 0;
        this._renderParts(W, H, rig, cam, charToView, drawW, drawH, 1 - vanish, groundStrike ? 0 : actionAmp,
          actionU, lift, afterimageProgress(rig.action.afterimage, actionU));
        this._renderFgFx(W, H, rig, cam, charToView, entranceNorm, actionAmp, actionU);
      }
    }

    _maskEntrance(w, h, strength) {
      const ctx = this.partCtx;
      const x = w * 0.5;
      const y = h * 0.50;
      const r = Math.min(w, h);
      const gradient = ctx.createRadialGradient(x, y, r * 0.072, x, y, r * 0.44);
      gradient.addColorStop(0, '#000');
      gradient.addColorStop(0.42, 'rgba(0,0,0,' + (1 - strength * 0.35) + ')');
      gradient.addColorStop(1, 'rgba(0,0,0,' + (1 - strength) + ')');
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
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
      const snap = this.activeRoleId === 'sage' ? smoothstep(0.23, 0.39, beat) : 1;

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
      const drawPose = (opacity, shift, horizontalStretch = 1) => {
        if (opacity <= 0) return;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(shift + rootX, 0);
        ctx.scale(horizontalStretch, 1);
        ctx.translate(-rootX, 0);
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
      if (afterimage > 0 && afterimage < 1) {
        const drift = width * (0.018 + afterimage * 0.068);
        const opacity = Math.sin(afterimage * Math.PI);
        if (displacement > 0) {
          drawPose(opacity * 0.31, drift * 0.37, 1.08);
          drawPose(opacity * 0.57, drift * 2.25, 1.17);
        } else {
          drawPose(opacity * 0.22, -drift * 2);
          drawPose(opacity * 0.49, -drift);
        }
      }
      drawPose(alpha, width * displacement * 0.22, 1 + displacement * 0.10);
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
        const soul = this._getFxImage(rig.fxAssets.soulActive);
        if (soul) {
          ctx.save();
          ctx.translate(px, py * 0.95);
          ctx.rotate(t * 0.65);
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = clamp(fxIntensity * 0.72, 0.14, 0.85);
          const s = baseR * (1.35 + actionAmp * 0.35);
          ctx.drawImage(soul, -s / 2, -s / 2, s, s);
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
      } else if (id === 'sage') {
        this._fxSage(ctx, W, H, rig, charToView, actionU);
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

    // --- SAMURAI: Painterly Blazing Blue Iai Slash + Spirit-Soul (武魂) Motes ---
    _fxSamurai(ctx, W, H, rig, charToView, entranceNorm, actionAmp, actionU) {
      const t = this.time;
      const slashProg = actionAmp > 0.05 ? actionU : 0;
      if (slashProg > 0 && slashProg < 1) {
        const env = Math.sin(slashProg * Math.PI);
        const [bx, by] = charToView(0.48, 0.34);
        const slashImg = this._getFxImage(rig.fxAssets.slash);
        const flareImg = this._getFxImage(rig.fxAssets.flare);
        ctx.save();
        ctx.translate(bx * W, by * H);
        ctx.globalCompositeOperation = 'screen';
        if (slashImg) {
          ctx.save();
          ctx.rotate(-Math.PI * 0.44 + slashProg * 0.08);
          ctx.globalAlpha = env * 0.92;
          const s = Math.min(W, H) * (0.58 + easeOutCubic(slashProg) * 0.28);
          ctx.drawImage(slashImg, -s / 2, -s / 2, s, s);
          ctx.restore();
        }
        if (flareImg) {
          ctx.globalAlpha = env * 0.78;
          const fs = Math.min(W, H) * (0.28 + env * 0.14);
          ctx.drawImage(flareImg, -fs / 2, -fs / 2, fs, fs);
        }
        ctx.restore();
      }

      // Rising blue Spirit-Soul (武魂) wisps around blade using painterly spirit-mote sprite
      const mote = this._getFxImage('../../public/assets/combat-fx/common/spirit-mote.png');
      const [kx, ky] = charToView(0.48, 0.32);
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
      const [hx, hy] = charToView(...rig.bones.armL);
      const progress = (actionU - rig.action.soundAt) / 0.75;
      window.AbyssRosterEntrances.sageMath(ctx, hx * W, hy * H, progress, Math.min(W, H) * 0.18);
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
      const mote = this._getFxImage('../../public/assets/combat-fx/common/spirit-mote.png');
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

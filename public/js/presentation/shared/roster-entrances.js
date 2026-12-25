/* Dungeon Abyss 2.0 — 15-Class Cinematic FX Roster Entrances.
   All scenes prioritize painterly transparent FX sprites (public/assets/combat-fx/)
   and cohesive camera beats over primitive vector shapes. */
(() => {
  'use strict';

  const tau = Math.PI * 2;
  const samuraiDuration = 4.82;
  const samuraiDrawBeat = 3.24 / samuraiDuration;
  const FX = '../assets/combat-fx/';
  const SFX = '../assets/sound/sfx/';
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = (a, b, t) => {
    const u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  };
  const easeOut = (a, b, t) => {
    const u = clamp((t - a) / (b - a));
    return 1 - Math.pow(1 - u, 3);
  };
  const pulse = (a, b, c, d, t) => ease(a, b, t) * (1 - ease(c, d, t));
  const seed = (n) => ((Math.sin((n + 1) * 127.1) * 43758.5453) % 1 + 1) % 1;

  function local(ctx, w, h, draw) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    const scale = Math.min(w, h) / 720;
    ctx.scale(scale, scale);
    draw(ctx);
    ctx.restore();
  }

  function glow(ctx, x, y, r, color, alpha) {
    if (alpha <= 0 || r <= 0) return;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'transparent');
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = gradient;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  function line(ctx, points, color, alpha, width = 2) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    ctx.restore();
  }

  function spriteDraw(ctx, sprite, x, y, width, alpha, rotation = 0, blend = 'source-over', scaleX = 1, scaleY = 1) {
    if (!sprite?.naturalWidth || alpha <= 0) return;
    const height = width * sprite.naturalHeight / sprite.naturalWidth;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scaleX, scaleY);
    ctx.globalCompositeOperation = blend;
    ctx.globalAlpha *= alpha;
    ctx.drawImage(sprite, -width / 2, -height / 2, width, height);
    ctx.restore();
  }

  function wash(ctx, w, h, color, alpha, blend = 'source-over') {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = blend;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function mathRing(ctx, x, y, radius, glyphs, color, alpha, twist, size = 18) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= alpha;
    ctx.font = `600 ${size}px "JetBrains Mono", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    glyphs.forEach((glyph, i) => {
      const angle = i * tau / glyphs.length + twist;
      ctx.fillText(glyph, x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
    });
    ctx.restore();
  }

  // V1 dungeon samurai blade / spark / speedline helpers (ported faithfully from samurai-animation.js)
  const samuraiRnd = (n, sd = 1) => {
    const v = Math.sin(n * 127.1 + sd * 311.7) * 43758.5453123;
    return v - Math.floor(v);
  };
  let samuraiZanCache = null;

  function getSamuraiZanSprites(img) {
    if (!img?.naturalWidth) return null;
    if (samuraiZanCache && samuraiZanCache.src === img) return samuraiZanCache;
    const hw = Math.floor(img.naturalWidth / 2);
    const h = img.naturalHeight;
    // Slice left/right halves without getImageData() so it works cleanly on file:// origins.
    const sliceHalf = (sx) => {
      const c = document.createElement('canvas');
      c.width = hw;
      c.height = h;
      const g = c.getContext('2d');
      g.drawImage(img, sx, 0, hw, h, 0, 0, hw, h);
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = '#ffffff';
      g.fillRect(0, 0, hw, h);
      g.globalCompositeOperation = 'source-over';
      return c;
    };
    samuraiZanCache = { src: img, full: sliceHalf(0), split: sliceHalf(hw) };
    return samuraiZanCache;
  }

  function samuraiBladeShape(ctx, length, width) {
    ctx.beginPath();
    ctx.moveTo(-length * 0.52, 0);
    ctx.lineTo(-length * 0.08, -width * 0.53);
    ctx.lineTo(length * 0.52, 0);
    ctx.lineTo(length * 0.08, width * 0.53);
    ctx.closePath();
  }

  function drawSamuraiBlade(ctx, x, y, angle, length, width, opacity, progress = 1, sd = 1) {
    if (opacity < 0.002 || progress <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath();
    ctx.rect(-length * 0.56, -90, length * 1.12 * progress, 180);
    ctx.clip();
    // Layered additive passes replace expensive canvas shadowBlur so 4 rapid cuts never stutter.
    ctx.globalAlpha = opacity * 0.14;
    ctx.fillStyle = '#1d7cd6';
    samuraiBladeShape(ctx, length * 1.04, width * 5.6);
    ctx.fill();
    ctx.globalAlpha = opacity * 0.24;
    ctx.fillStyle = '#258ee7';
    samuraiBladeShape(ctx, length, width * 3.4);
    ctx.fill();
    ctx.globalAlpha = opacity * 0.54;
    ctx.fillStyle = '#58caff';
    samuraiBladeShape(ctx, length, width * 1.75);
    ctx.fill();
    const core = ctx.createLinearGradient(-length / 2, 0, length / 2, 0);
    core.addColorStop(0, 'rgba(71,180,255,0)');
    core.addColorStop(0.17, '#91e4ff');
    core.addColorStop(0.40, '#f2ffff');
    core.addColorStop(0.65, '#ffffff');
    core.addColorStop(0.88, '#a9e9ff');
    core.addColorStop(1, 'rgba(72,170,255,0)');
    ctx.globalAlpha = opacity;
    ctx.fillStyle = core;
    samuraiBladeShape(ctx, length, Math.max(1.5, width * 0.62));
    ctx.fill();
    ctx.globalAlpha = opacity * 0.24;
    ctx.strokeStyle = '#7ccaff';
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 2; i++) {
      const offset = (i ? 1 : -1) * (4 + width * 0.8);
      ctx.beginPath();
      ctx.moveTo(-length * (0.42 + samuraiRnd(sd + i) * 0.05), offset);
      ctx.lineTo(length * 0.40, offset);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSamuraiSparks(ctx, x, y, ms, sd, count = 20, power = 1, angle = -0.5) {
    if (ms < 0 || ms > 340) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const life = 80 + samuraiRnd(i + 8, sd) * 180;
      if (ms > life) continue;
      const p = ms / life;
      const a = angle + (samuraiRnd(i + 3, sd) > 0.5 ? Math.PI : 0) + (samuraiRnd(i + 11, sd) - 0.5) * 1.7;
      const dist = (18 + samuraiRnd(i + 6, sd) * 130) * (1 - Math.pow(1 - p, 3)) * power;
      const l = (3 + samuraiRnd(i + 12, sd) * 20) * (1 - p) * power;
      const sx = x + Math.cos(a) * dist;
      const sy = y + Math.sin(a) * dist + p * p * 12;
      ctx.globalAlpha = Math.pow(1 - p, 1.5) * (0.42 + samuraiRnd(i + 22, sd) * 0.58);
      ctx.strokeStyle = i % 4 ? '#8adfff' : '#f0fcff';
      ctx.lineWidth = i % 3 === 0 ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - Math.cos(a) * l, sy - Math.sin(a) * l);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSamuraiSpeedLines(ctx, ms, duration, power = 1) {
    if (ms < 0 || ms > duration) return;
    const q = ms / duration;
    const alpha = Math.sin(Math.PI * q) * 0.30 * power;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#acd9f3';
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 24; i++) {
      const y = (-0.36 + samuraiRnd(i, 3) * 0.72) * 720;
      const x = ((samuraiRnd(i + 7, 5) - 0.5) * 1280 + q * 340) % 1280;
      const len = 48 + samuraiRnd(i + 8, 7) * 185;
      ctx.lineWidth = i % 4 === 0 ? 1.3 : 0.65;
      ctx.beginPath();
      ctx.moveTo(x - len, y);
      ctx.lineTo(x, y - 3);
      ctx.stroke();
    }
    ctx.restore();
  }

  // New Samurai 5-slash entrance:
  // 1) Sheathed closed-eyes portrait + samurai-skill.mp3 -> fade to black
  // 2) Pure black + centered samurai-eye.png (closed half) + samurai-skill2-intro.mp3 -> 1.0s later open eyes
  // 3) V1 密劍・燕返 4-hit slashes (angles, blades, sparks, assassin-pursuit ×3 + sword-slash-heavy)
  // 4) 0.5s delay -> samurai-skill1.png intact「斬」 -> 一刀兩斷 split「斬」+ heavy slash (NO samurai-skill.mp3)
  // 5) Transition smoothly to the new Live2D unsheathed portrait
  const SAMURAI_TIMELINE = {
    fadeToBlackStart: 0.90,
    fadeToBlackEnd: 1.12,
    eyeIntroAt: 1.18,       // samurai-skill2-intro.mp3 plays here
    eyeOpenAt: 2.18,        // exactly 1.00s after intro starts -> eyes open
    eyeExitEnd: 2.58,       // samurai-eye.png fully gone before swallow cuts start
    swallowStartAt: 2.62,   // 4 swallow cuts start AFTER eye strip vanishes
    swallowInterval: 0.075, // exact V1 swallow interval (75ms)
    swallowAngles: [-0.54, 0.57, -0.095, -0.81],
    swallowOffsetY: [-3, 4, -6, 0],
    zanAppearAt: 2.92,      // appears right as the 4th swallow slash ends (2.845s)
    cleaveAt: 3.22,         // 5th slash: 一刀兩斷 (sword-slash-heavy only, no samurai-skill.mp3)
    revealEnd: 3.40,
  };

  function drawSamuraiBeatCut(ctx, t, sheathed, eyeImg, zanImg, flareImg, soulImg, project) {
    const sec = t * samuraiDuration;
    const T = SAMURAI_TIMELINE;
    const secPulse = (a, b, c, d) => ease(a, b, sec) * (1 - ease(c, d, sec));

    // Phase 1: Closed-eyes sheathed portrait + subtle spirit aura + hilt glint
    if (sheathed?.naturalWidth && sec < T.fadeToBlackEnd + 0.04) {
      const introA = ease(0.0, 0.14, sec) * (1 - ease(T.fadeToBlackStart, T.fadeToBlackEnd, sec));
      const [tlx, tly] = project(0, 0);
      const [brx, bry] = project(1, 1);
      const w = brx - tlx;
      const h = bry - tly;
      const cx = (tlx + brx) * 0.5;
      const cy = (tly + bry) * 0.5;

      const tension = ease(0.18, 0.90, sec);
      spriteDraw(ctx, soulImg, cx, cy - h * 0.06, w * (0.58 + tension * 0.24), introA * tension * 0.42, sec * 0.9, 'screen');

      ctx.save();
      ctx.globalAlpha *= introA;
      ctx.drawImage(sheathed, tlx, tly, w, h);
      ctx.restore();

      const preGlint = secPulse(0.32, 0.62, 0.72, 0.96);
      if (preGlint > 0) {
        const [gx, gy] = project(0.48, 0.336);
        spriteDraw(ctx, flareImg, gx, gy, 150 + preGlint * 190, preGlint * 0.88, 0.12, 'screen');
      }
    }

    // Solid black stage behind eye cut-in, 4 swallow cuts, and 一刀兩斷
    const blackStage = ease(T.fadeToBlackStart, T.fadeToBlackEnd, sec) * (1 - ease(T.cleaveAt + 0.08, T.cleaveAt + 0.28, sec));
    if (blackStage > 0.002) {
      ctx.save();
      ctx.fillStyle = `rgba(0,0,0,${blackStage.toFixed(3)})`;
      ctx.fillRect(-1600, -1000, 3200, 2000);
      ctx.restore();
    }

    // Speed lines during eye open and swallow burst
    drawSamuraiSpeedLines(ctx, (sec - (T.eyeOpenAt - 0.04)) * 1000, 360, 0.72);
    drawSamuraiSpeedLines(ctx, (sec - (T.swallowStartAt - 0.02)) * 1000, 420, 0.95);

    // Phase 2: Centered samurai-eye.png cut-in (top half closed -> bottom half open at eyeOpenAt)
    if (eyeImg?.naturalWidth && sec >= T.eyeIntroAt - 0.08 && sec <= T.eyeExitEnd + 0.05) {
      const enter = easeOut(T.eyeIntroAt - 0.06, T.eyeIntroAt + 0.10, sec);
      const exit = ease(T.eyeExitEnd - 0.14, T.eyeExitEnd, sec);
      const alpha = clamp(enter * (1 - exit));
      if (alpha > 0.005) {
        const srcW = eyeImg.naturalWidth;
        const halfH = Math.floor(eyeImg.naturalHeight / 2);
        const stripW = 780;
        const stripH = stripW * (halfH / srcW);
        const isOpen = sec >= T.eyeOpenAt;
        const slideX = (-1 + enter) * 70 + exit * 55;
        const scl = 1.02 - 0.02 * enter + exit * 0.015;

        ctx.save();
        ctx.translate(slideX, 0);
        ctx.rotate(-0.035);
        ctx.scale(scl, scl);
        ctx.globalAlpha *= alpha;

        // Soft glowing blue aura behind strip
        glow(ctx, 0, 0, stripW * 0.45, isOpen ? 'rgba(62, 199, 255, 0.48)' : 'rgba(56, 132, 205, 0.22)', 1);

        // Clip cleanly so only the closed or open half renders with crisp dark framing
        ctx.drawImage(eyeImg, 0, isOpen ? halfH : 0, srcW, halfH, -stripW / 2, -stripH / 2, stripW, stripH);

        // Top & bottom subtle gold-cyan hairline borders
        ctx.strokeStyle = isOpen ? 'rgba(130, 224, 255, 0.65)' : 'rgba(220, 196, 140, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-stripW / 2, -stripH / 2);
        ctx.lineTo(stripW / 2, -stripH / 2);
        ctx.moveTo(-stripW / 2, stripH / 2);
        ctx.lineTo(stripW / 2, stripH / 2);
        ctx.stroke();

        // Eye open flare & horizontal light sweep (from V1 samurai-animation.js)
        const fMs = (sec - T.eyeOpenAt) * 1000;
        if (fMs >= 0 && fMs < 180) {
          const flash = Math.pow(1 - fMs / 180, 2);
          glow(ctx, 0, 0, stripW * 0.38, `rgba(220, 245, 255, ${(0.95 * flash).toFixed(3)})`, 0.9);
          const sweepX = (-1 + clamp(fMs / 110) * 2.0) * (stripW * 0.6);
          const sweepA = fMs <= 110 ? Math.sin(Math.PI * fMs / 110) : 0;
          if (sweepA > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const sg = ctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, 0);
            sg.addColorStop(0, 'rgba(140,225,255,0)');
            sg.addColorStop(0.5, `rgba(240,252,255,${(sweepA * 0.85).toFixed(3)})`);
            sg.addColorStop(1, 'rgba(140,225,255,0)');
            ctx.fillStyle = sg;
            ctx.fillRect(-stripW / 2, -stripH / 2, stripW, stripH);
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    // Phase 3: V1 密劍・燕返 — 4 rapid cyan-white blade cuts + sparks (starts AFTER samurai-eye.png vanishes!)
    for (let i = 0; i < 4; i++) {
      const hitSec = T.swallowStartAt + i * T.swallowInterval;
      const ms = (sec - (hitSec - 0.018)) * 1000;
      if (ms < 0 || ms > 340) continue;
      const isFinal = i === 3;
      const alpha = Math.pow(1 - clamp((ms - 42) / (isFinal ? 265 : 210)), 2);
      const width = (isFinal ? 12 : 7) * (isFinal ? 1.15 : 1);
      const angle = T.swallowAngles[i];
      const y = T.swallowOffsetY[i] * 2.2;
      drawSamuraiBlade(ctx, 0, y, angle, isFinal ? 980 : 880, width, alpha, easeOut(0, 32, ms), i + 15);
      drawSamuraiSparks(ctx, 0, y, (sec - hitSec) * 1000, i + 17, isFinal ? 30 : 20, isFinal ? 1.25 : 0.95, angle);
    }

    // Phase 4: 0.5s after 4th slash -> samurai-skill1.png intact「斬」-> 一刀兩斷 split「斬」+ 5th heavy slash!
    if (sec >= T.zanAppearAt && sec <= T.cleaveAt + 0.95) {
      const sprites = getSamuraiZanSprites(zanImg);
      // Diagonal targeting lock line before cleave
      if (sec < T.cleaveAt + 0.04) {
        const prog = easeOut(T.zanAppearAt, T.zanAppearAt + 0.12, sec);
        const gather = clamp((sec - (T.cleaveAt - 0.12)) / 0.12);
        const fade = 1 - clamp((sec - T.cleaveAt) / 0.04);
        ctx.save();
        ctx.rotate(-0.485);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#a8ddf6';
        ctx.globalAlpha = (0.28 + 0.45 * gather) * fade;
        ctx.lineWidth = 1.2;
        const len = 880;
        ctx.beginPath();
        ctx.moveTo(-len * 0.5 * prog, 0);
        ctx.lineTo(len * 0.5 * prog, 0);
        ctx.stroke();
        if (gather > 0) {
          for (let i = 0; i < 8; i++) {
            const side = i % 2 ? 1 : -1;
            const lx = side * len * (0.12 + samuraiRnd(i, 8) * 0.39) * (1 - gather);
            ctx.globalAlpha = (1 - gather) * 0.85 * fade;
            ctx.strokeStyle = '#cbefff';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(lx, 0);
            ctx.lineTo(lx - side * 18, 0);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      if (sprites) {
        const preIn = ease(T.zanAppearAt, T.zanAppearAt + 0.10, sec);
        const preOut = 1 - ease(T.cleaveAt - 0.01, T.cleaveAt + 0.015, sec);
        const pre = preIn * preOut;
        const splitQ = clamp((sec - T.cleaveAt) / 0.85);
        const splitA = sec >= T.cleaveAt ? (1 - ease(T.cleaveAt + 0.28, T.cleaveAt + 0.88, sec)) : 0;
        const baseW = 300;
        const baseH = baseW * (sprites.full.height / sprites.full.width);

        ctx.save();
        ctx.rotate(-0.227); // ~ -13deg V1 zanOverlay angle
        ctx.globalCompositeOperation = 'screen';
        if (pre > 0.005) {
          const s = 0.86 + pre * 0.14;
          ctx.save();
          ctx.globalAlpha *= pre * 0.96;
          ctx.drawImage(sprites.full, -baseW * s / 2, -baseH * s / 2, baseW * s, baseH * s);
          ctx.restore();
        }
        if (splitA > 0.005) {
          const s = 1.0 + splitQ * 0.48;
          ctx.save();
          ctx.globalAlpha *= splitA;
          ctx.drawImage(sprites.split, -baseW * s / 2, -baseH * s / 2, baseW * s, baseH * s);
          ctx.restore();
        }
        ctx.restore();
      }
    }

    // 5th slash blade & full-screen slice + sparks (一刀兩斷; no sword-glint-flare after draw)
    if (sec >= T.cleaveAt - 0.015 && sec <= T.cleaveAt + 0.45) {
      const ms = (sec - (T.cleaveAt - 0.015)) * 1000;
      const alpha = Math.pow(1 - clamp((ms - 45) / 340), 1.8);
      drawSamuraiBlade(ctx, 0, 8, -0.485, 1180, 15, alpha, easeOut(0, 32, ms), 99);
      drawSamuraiSparks(ctx, 0, 8, (sec - T.cleaveAt) * 1000, 101, 34, 1.45, -0.485);
    }
  }


  const warriorHit = 0.49;
  const mageDuration = 5.6;
  const mageSec = (s) => s / mageDuration;
  const mageBurstSec = 2.576;
  const mageBurst = mageSec(mageBurstSec);
  const mageSfxCue = mageSec(mageBurstSec - 0.5);
  const archerRelease = 0.40;
  const assassinDash = [0.295, 0.325];
  const assassinTrailEnd = 0.380;
  const assassinFirstCut = assassinTrailEnd + 0.063;
  const assassinSecondCut = assassinFirstCut + 0.035;
  const assassinCutSpan = 0.225;
  const assassinReturn = assassinFirstCut + assassinCutSpan;
  const bardStrum = 0.26;
  const sageSnap = 0.32;
  const sageEntranceDuration = 6.0;
  const sageCurvesStart = 0.65 / sageEntranceDuration; // snap at 0.65s -> curves burst from fingertip
  const mageOrbCenters = [[0.255, 0.184], [0.756, 0.221]];

  function warriorLift(t, hit) {
    return -0.023 * pulse(hit * 0.20, hit * 0.69, hit * 0.82, hit, t);
  }

  function warriorImpact(ctx, x, y, t, rock, spark, scale = 1) {
    const spread = easeOut(0, 1, t);
    const impact = pulse(0, 0.10, 0.29, 1, t);
    spriteDraw(ctx, rock, x, y - (16 + spread * 28) * scale, (142 + spread * 370) * scale,
      impact, -0.30, 'screen', 1, 0.62);
    spriteDraw(ctx, spark, x, y - 5 * scale, (102 + spread * 240) * scale, impact * 0.87, 0.10, 'screen');
  }

  function assassinCuts(ctx, x, y, slash, t, width, secondAt = 0.29) {
    const first = pulse(0, 0.12, 0.48, 0.94, t);
    const second = pulse(secondAt, secondAt + 0.13, 0.65, 1, t);
    spriteDraw(ctx, slash, x, y, width, first, 0.04, 'screen');
    spriteDraw(ctx, slash, x, y, width * 0.96, second, -0.04, 'screen', -1, 1);
  }

  function bardRipples(ctx, x, y, sprite, t, width) {
    for (let i = 0; i < 3; i++) {
      const p = (t - i * 0.17) / 0.65;
      if (p <= 0 || p >= 1) continue;
      spriteDraw(ctx, sprite, x, y, width * (0.23 + p * 0.77), Math.sin(p * Math.PI) * 0.82, 0, 'screen');
    }
  }

  function sageMath(ctx, x, y, t, maxRadius) {
    const p = clamp(t);
    const alpha = pulse(0, 0.09, 0.48, 1, p);
    if (!alpha) return;
    const size = maxRadius * (0.12 + 0.88 * easeOut(0, 0.85, p));
    const trace = 2 * Math.PI * easeOut(0, 0.72, p);
    const points = Array.from({ length: 80 }, (_, i) => {
      const v = i / 79 * trace;
      return [x + Math.sin(v * 3 + p * 1.5) * size, y + Math.sin(v * 2) * size * 0.69];
    });
    glow(ctx, x, y, size * 0.68, '#ffd877', alpha * 0.28);
    line(ctx, points, '#ffd978', alpha * 0.85, Math.max(1, maxRadius * 0.018));
    mathRing(ctx, x, y, size * 0.94, ['∑', '∫', 'π', 'φ', '√2', '∂ψ'], '#ffe7ab', alpha, p * 0.7,
      Math.max(10, maxRadius * 0.15));
  }

  // Camera keyframes: [t, srcX, srcY, zoom, rot, vignetteBlack]
  const scenes = {

    // Warrior: grip, lift, floor contact, full silhouette.
    warrior: {
      duration: 3.75, reveal: [0, 0.10], cues: [null, warriorHit], preloadSfx: true,
      assets: {
        flare: FX + 'warrior/sword-glint-flare.png',
        spark: FX + 'common/impact-spark.png',
        rock: FX + 'common/rock-impact.png'
      },
      armLift: (t) => warriorLift(t, warriorHit),
      camera: [
        [0.0, 0.798, 0.376, 3.55, 0, 0.61],
        [0.27, 0.79, 0.38, 2.65, 0, 0.40],
        [0.42, 0.75, 0.60, 1.72, 0, 0.14],
        [warriorHit, 0.69, 0.70, 1.54, 0, 0.04],
        [0.535, 0.69, 0.69, 1.45, 0.012, 0.04],
        [0.78, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        const [gx, gy] = project(0.798, 0.409 + scenes.warrior.armLift(t));
        spriteDraw(ctx, sprite('flare'), gx, gy, 88, pulse(0.14, 0.24, 0.31, 0.4, t) * 0.5, 0, 'screen');
        const [x, y] = project(0.711, 0.928);
        warriorImpact(ctx, x, y, (t - warriorHit) / 0.24, sprite('rock'), sprite('spark'));
      }
    },

    // Mage: fixed full-body ground ring -> instant teleport arrival flash -> slight zoom-in gather
    // -> colossal arcane-core eruption (audio leads by 0.5s), yanking the tiny mage toward top-right,
    // followed by a 4x slower straight-line pullback to center (~4.05s).
    mage: {
      duration: mageDuration, reveal: [mageSec(0.828), mageSec(0.897)], pose: [mageSec(1.472), mageSec(3.404)],
      cues: [null, null], preloadSfx: true,
      extraSfx: [
        [mageSec(0.328), SFX + 'mage-skill-1.mp3', 0.42],
        [mageSec(1.564), SFX + 'mage-intro-2.mp3', 0.42],
        [mageBurst, SFX + 'mage-intro-1.mp3', 0.42]
      ],
      assets: {
        ring: FX + 'mage/arcane_ring.png',
        gather: FX + 'mage/arcane-beam-burst.png',
        core: FX + 'mage/arcane-beam-burst.png'
      },
      orbMask: (t) => mageOrbCenters.map(([x, y]) => [x, y, 0.072, 0.058, pulse(mageSec(1.472), mageSec(1.932), mageSec(3.404), mageSec(4.14), t)]),
      camera(t) {
        const s = t * mageDuration;
        let zoom = 1.0;
        let ox = 0; // screen-space offset in drawW units (+right)
        let oy = 0; // screen-space offset in drawH units (-up)
        let black = 0;
        if (s < 1.426) {
          zoom = 0.86;
          oy = -0.025;
          black = lerp(0.34, 0.14, ease(0, 1.426, s));
        } else if (s < 2.507) {
          const p = ease(1.426, 2.507, s);
          zoom = lerp(0.86, 1.16, p);
          oy = lerp(-0.025, 0.07, p);
          black = lerp(0.14, 0.24, p);
        } else if (s < 2.875) {
          const p = easeOut(2.507, 2.875, s);
          zoom = lerp(1.16, 0.1, p);
          ox = lerp(0, 0.35, p);
          oy = lerp(0.07, -0.21, p);
          black = lerp(0.24, 0.06, p);
        } else if (s < 3.312) {
          zoom = 0.1;
          ox = 0.35;
          oy = -0.21;
          black = lerp(0.06, 0.03, ease(2.875, 3.312, s));
        } else if (s < 5.312) {
          const p = ease(3.312, 5.312, s);
          zoom = lerp(0.1, 1.0, p);
          ox = lerp(0.35, 0, p);
          oy = lerp(-0.21, 0, p);
          black = lerp(0.03, 0, p);
        }
        // Subtle decaying camera shake right after teleport arrival (0.828s - 1.18s)
        if (s >= 0.828 && s < 1.18) {
          const u = (s - 0.828) / (1.18 - 0.828);
          const amp = (1 - u) * (1 - u);
          ox += Math.sin(u * Math.PI * 10) * 0.016 * amp;
          oy += Math.cos(u * Math.PI * 14) * 0.010 * amp;
        }
        return {
          x: 0.5 - ox / zoom,
          y: 0.5 - oy / zoom,
          zoom,
          rot: 0,
          black
        };
      },
      paintBg({ ctx, t, project, sprite }) {
        const s = t * mageDuration;
        // 1. Tilted perspective arcane summoning ring on the floor, layered beneath the mage portrait
        const ringImg = sprite('ring');
        const ringAlpha = pulse(0.0, 0.368, 1.196, 2.024, s);
        if (ringImg?.naturalWidth && ringAlpha > 0) {
          const [fx, fy] = project(0.50, 0.925);
          const ringScale = 0.38 + 0.62 * easeOut(0.0, 0.644, s);
          const rw = 380 * ringScale;
          const rh = rw * ringImg.naturalHeight / ringImg.naturalWidth;
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(-0.04);
          ctx.scale(1, 0.30);
          ctx.rotate(s * 0.33);
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha *= ringAlpha * 0.96;
          ctx.drawImage(ringImg, -rw / 2, -rh / 2, rw, rh);
          ctx.restore();
        }
      },
      paint({ ctx, t, project, sprite }) {
        const s = t * mageDuration;
        const [fx, fy] = project(0.50, 0.925);
        // Dramatic instant teleport light pillar & glow at arrival (0.828s)
        const arrival = pulse(0.759, 0.837, 0.92, 1.564, s);
        if (arrival > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha *= arrival * 0.92;
          // Outer vivid purple light pillar
          const beamW = lerp(190, 42, easeOut(0.828, 1.564, s));
          const grad = ctx.createLinearGradient(fx - beamW, 0, fx + beamW, 0);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(0.28, 'rgba(138, 43, 226, 0.68)');
          grad.addColorStop(0.5, 'rgba(176, 82, 255, 0.96)');
          grad.addColorStop(0.72, 'rgba(138, 43, 226, 0.68)');
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.fillRect(fx - beamW, fy - 760, beamW * 2, 790);

          // Inner white-hot core layered over purple for glowing effect
          const coreW = beamW * 0.36;
          const coreGrad = ctx.createLinearGradient(fx - coreW, 0, fx + coreW, 0);
          coreGrad.addColorStop(0, 'transparent');
          coreGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
          coreGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = coreGrad;
          ctx.fillRect(fx - coreW, fy - 760, coreW * 2, 790);
          ctx.restore();

          glow(ctx, fx, fy - 180, 340, 'rgba(155, 65, 255, 0.90)', arrival * 0.85);
          glow(ctx, fx, fy - 220, 150 + easeOut(0.828, 1.472, s) * 180, 'rgba(255, 255, 255, 0.95)', arrival * 0.72);
        }

        // 2. Inward-sucking energy gather using arcane-beam-burst.png
        const [cx, cy] = project(0.50, 0.31);
        const gatherAlpha = pulse(1.564, 1.794, 2.507, 2.622, s);
        if (gatherAlpha > 0) {
          const gatherP = ease(1.564, mageBurstSec, s);
          const gatherW = lerp(640, 38, gatherP);
          spriteDraw(ctx, sprite('gather'), cx, cy, gatherW, gatherAlpha * 0.92, -s * 0.52, 'screen');
          glow(ctx, cx, cy, 40 + gatherP * 90, 'rgba(205, 165, 255, 0.85)', gatherAlpha * 0.55);
        }

        // 3. Colossal arcane-core.png eruption while the tiny mage (zoom 0.1) is yanked toward top-right
        const burstAlpha = pulse(mageBurstSec, 2.668, 3.312, 4.35, s);
        if (burstAlpha > 0) {
          const burstP = easeOut(mageBurstSec, 3.128, s);
          const coreW = lerp(110, 1180, burstP);
          const ox = lerp(0, -70, burstP);
          const oy = lerp(-18, 42, burstP);
          spriteDraw(ctx, sprite('core'), ox, oy, coreW, burstAlpha * 0.96, (s - mageBurstSec) * 0.16, 'screen');
          glow(ctx, ox, oy, 220 + burstP * 380, 'rgba(170, 110, 255, 0.55)', burstAlpha * 0.58);
        }
      },
      wash: (t) => {
        const s = t * mageDuration;
        const teleportFlash = pulse(0.8, 0.846, 0.897, 1.173, s) * 0.72;
        const burstFlash = pulse(mageBurstSec, 2.645, 2.76, 3.22, s) * 0.65;
        if (teleportFlash >= burstFlash) return ['#9b4dff', teleportFlash];
        return ['#e9dcff', burstFlash];
      }
    },

    // Archer: follow the loaded arrow from the original bow to a single ground strike.
    archer: {
      duration: 3.85, reveal: [0.01, 0.17], pose: [0.44, 0.67], cues: [archerRelease, null], preloadSfx: true,
      portraitAlpha: (t) => 1 - pulse(0.37, archerRelease, 0.53, 0.70, t),
      assets: {
        arrow: FX + 'archer/magic-arrow.png',
        impact: FX + 'common/impact-spark.png',
        flare: FX + 'warrior/sword-glint-flare.png',
        trail: FX + 'common/slash-texture.png'
      },
      camera: [
        [0, 0.50, 0.42, 3.1, 0, 0.65],
        [0.17, 0.61, 0.49, 2.72, 0, 0.47],
        [0.36, 0.77, 0.58, 2.34, 0, 0.36],
        [0.61, 0.62, 0.52, 1.37, 0, 0.14],
        [0.80, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        const impactX = 155;
        const impactY = 169;
        const [tipX, tipY] = project(0.861, 0.668);
        const gleam = pulse(0.20, 0.32, 0.37, archerRelease, t);
        glow(ctx, tipX, tipY, 76, '#72f3a6', gleam * 0.55);
        spriteDraw(ctx, sprite('flare'), tipX, tipY, 110, gleam * 0.7, 0, 'screen');

        const flight = easeOut(archerRelease, 0.535, t);
        const x = lerp(tipX - 45, impactX - 45, flight);
        const y = lerp(tipY - 70, impactY - 70, flight);
        const flightAlpha = pulse(archerRelease, 0.414, 0.508, 0.553, t);
        spriteDraw(ctx, sprite('trail'), x - 64, y - 44, 318, flightAlpha * 0.75, 1.35, 'screen');
        spriteDraw(ctx, sprite('arrow'), x, y, 105, flightAlpha, -1.09);
        const hit = easeOut(0.53, 0.71, t);
        const landing = pulse(0.53, 0.55, 0.59, 0.70, t);
        spriteDraw(ctx, sprite('arrow'), impactX - 45, impactY - 70, 105,
          ease(0.541, 0.55, t) * (1 - ease(0.61, 0.73, t)), -1.09);
        spriteDraw(ctx, sprite('impact'), impactX, impactY, 80 + 230 * hit, landing, 0, 'screen', 1, 0.60);
      }
    },

    // Assassin: silent face close-up, portrait afterimage, two cuts, return.
    assassin: {
      duration: 3.55, reveal: [0.045, 0.19], pose: [0.745, 0.915],
      cues: [assassinFirstCut, assassinSecondCut], preloadSfx: true,
      portraitAlpha: (t) => 1 - pulse(...assassinDash, assassinReturn, assassinReturn + 0.11, t),
      displacement: (t) => easeOut(...assassinDash, t) * (1 - ease(assassinReturn - 0.03, assassinReturn, t)),
      afterimage: [0.295, 0.336],
      assets: { slash: FX + 'assassin/fatal-slash.png' },
      camera: [
        [0, 0.530, 0.118, 5.10, 0, 1],
        [0.29, 0.530, 0.118, 4.75, 0, 0.97],
        [0.33, 0.530, 0.118, 5.45, 0, 0.92],
        [0.45, 0.52, 0.30, 2.25, 0, 0.65],
        [0.73, 0.50, 0.50, 1, 0, 0]
      ],
      mask: (t) => {
        const open = ease(0.29, 0.60, t);
        return {
          inner: lerp(0.028, 0.072, open),
          mid: lerp(0.30, 0.42, open),
          midFade: lerp(0.86, 0.35, open),
          outer: lerp(0.145, 0.44, open),
          scaleY: lerp(0.50, 1.0, open)
        };
      },
      paint({ ctx, t, sprite }) {
        assassinCuts(ctx, 0, -12, sprite('slash'), (t - assassinFirstCut) / assassinCutSpan, 630,
          (assassinSecondCut - assassinFirstCut) / assassinCutSpan);
      },
      wash(t) {
        const flashAt = (cut) => pulse(cut, cut + 0.003, cut + 0.012, cut + 0.025, t);
        return ['#ffffff', Math.max(flashAt(assassinFirstCut), flashAt(assassinSecondCut)), 'source-over'];
      }
    },

    // Bard: the first audible strum releases ripples directly from the strings.
    bard: {
      duration: 4, reveal: [0.02, 0.18], pose: [0.23, 0.68],
      cues: [null, bardStrum], preloadSfx: true,
      assets: { ripple: FX + 'bard/acoustic-ripple.png' },
      camera: [
        [0, 0.487, 0.372, 2.8, 0, 0.66],
        [0.38, 0.487, 0.375, 2.45, 0, 0.46],
        [0.60, 0.50, 0.37, 1.60, 0, 0.17],
        [0.80, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        const [x, y] = project(0.466, 0.379);
        bardRipples(ctx, x, y, sprite('ripple'), (t - bardStrum) / 0.47, 630);
      }
    },

    // Alchemist: close-up on the waist potions first, pan to the hand poison flask, then zoom out.
    alchemist: {
      duration: 3.6, reveal: [0.01, 0.15], cues: [0.40, 0.12],
      assets: { bubble: FX + 'alchemist/vapor-bubble.png' },
      camera: [
        [0, 0.612, 0.50, 2.85, 0, 0.68],
        [0.21, 0.612, 0.50, 2.75, 0, 0.56],
        [0.44, 0.713, 0.224, 3.05, 0, 0.34],
        [0.58, 0.706, 0.248, 2.85, 0, 0.24],
        [0.80, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        for (let i = 0; i < 8; i++) {
          const p = (t - 0.34 - i * 0.032) / 0.27;
          if (p <= 0 || p >= 1) continue;
          const [x, y] = project(0.715 + (seed(i) - 0.5) * 0.022 * p, 0.159 - p * 0.074);
          spriteDraw(ctx, sprite('bubble'), x, y, (10 + seed(i + 8) * 19) * (0.7 + p),
            Math.sin(p * Math.PI) * 0.76, p * 0.45, 'screen');
        }
      }
    },

    // 7. DRUID — Kept close to approved feel with organic roots & rising emerald spirit motes
    druid: {
      duration: 3.9, reveal: [0.19, 0.49], pose: [0.34, 0.72], cues: [0.14, 0.49],
      assets: { roots: FX + 'druid/entangling-roots.png' },
      camera: [
        [0.0, 0.23, 0.39, 2.75, -0.02, 1.0],
        [0.22, 0.32, 0.41, 2.38, -0.01, 0.78],
        [0.46, 0.70, 0.62, 1.65, 0.0, 0.33],
        [0.79, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite, project }) {
        const [x, y] = project(0.55, 0.89);
        spriteDraw(ctx, sprite('roots'), x, y, 240 + ease(0.14, 0.58, t) * 190, pulse(0.08, 0.32, 0.54, 0.80, t) * 0.62);
        for (let i = 0; i < 28; i++) {
          const p = clamp((t - 0.04 - seed(i) * 0.4) * 2.2);
          const a = Math.sin(p * Math.PI);
          const dx = (seed(i + 2) - 0.5) * (170 + 480 * p);
          glow(ctx, dx, y - 380 * p, 5 + seed(i) * 9, '#83ed67', a * 0.82);
        }
      }
    },

    // 8. PALADIN — Redesigned! Cathedral darkness -> blazing golden holy-crest-rays unfurling!
    paladin: {
      duration: 4.1, reveal: [0.22, 0.50], pose: [0.40, 0.78], cues: [0.12, 0.44],
      assets: {
        crest: FX + 'paladin/holy-crest-rays.png',
        shield: FX + 'paladin/holy-shield.png',
        flare: FX + 'warrior/sword-glint-flare.png'
      },
      camera: [
        [0.0, 0.50, 0.32, 2.55, 0.0, 1.0],
        [0.36, 0.50, 0.36, 2.08, 0.0, 0.62],
        [0.62, 0.50, 0.44, 1.38, 0.0, 0.24],
        [0.80, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite }) {
        const unfold = easeOut(0.06, 0.52, t);
        const crestA = pulse(0.04, 0.22, 0.54, 0.78, t);
        spriteDraw(ctx, sprite('crest'), 0, -25, 290 + unfold * 520, crestA * 0.96, t * 0.14, 'screen');
        spriteDraw(ctx, sprite('shield'), 0, 10, 220 + unfold * 180, pulse(0.18, 0.36, 0.56, 0.76, t) * 0.72, 0, 'screen');
        const flashA = pulse(0.32, 0.39, 0.46, 0.62, t);
        spriteDraw(ctx, sprite('flare'), 0, -25, 420 + ease(0.32, 0.56, t) * 280, flashA * 0.85, 0, 'screen');
      },
      wash: (t) => ['#ffefc4', pulse(0.34, 0.41, 0.45, 0.60, t) * 0.54]
    },

    // 9. GLADIATOR — Slowed opening swoosh & continuous parabolic spinning toss -> slam (Gladitor-intro-1.mp3)
    // -> split ground crack (back + sword + front) on pure black -> grip & slower pull (握劍.png)
    // -> fade to black (1s hold) -> 1s trembling close-up charge (蓄力.png)
    // -> eruption (爆發.png) + instant zoom-out + red flash + Death Colosseum (1s)
    // -> blackout -> blood-oath-burst.png slash (sword-slash-heavy.mp3 + Gladitor-intro-2.mp3) -> standing portrait.
    gladiator: (() => {
      const duration = 11.80;
      const S = (sec) => sec / duration;

      // Sprite geometry constants (measured & visually verified for pixel-perfect overlap on 724x2172 assets)
      const SWORD_ROT_DOWN = Math.PI;                   // new 古羅馬劍.png points UP; rotate 180° to point straight down
      const SWORD_GUARD_U = 361 / 724;                  // crossguard center X inside 古羅馬劍.png (unrotated)
      const SWORD_GUARD_V = 1604 / 2172;                // crossguard Y inside 古羅馬劍.png (unrotated)
      const SWORD_TIP_V = 36 / 2172;                    // tip Y inside 古羅馬劍.png (unrotated, top)
      const SWORD_CENTER_V = (36 + 2124) / 2 / 2172;    // visual center Y inside 古羅馬劍.png
      const GRIP_AXIS_X = 327.5 / 724;                  // exact blade centerline X inside 握劍.png (724x2172)
      const GRIP_GUARD_V = 860 / 2172;                  // exact crossguard Y inside 握劍.png
      const GRIP_WIDTH_RATIO = 1.128;                   // matches crossguard width (326/289) & hilt ratio
      const CRACK_NOTCH_V = 432 / 724;                  // V-notch bottom seam Y inside 地板裂痕-後/前.png

      // Timeline anchors (in seconds)
      const tTossStart = 0.08;      // right after swoosh.mp3
      const tSlam = 1.24;           // continuous 1.16s parabolic arc slamming into ground crack (Gladitor-intro-1.mp3)
      const tGripInStart = 2.75;    // +1.0s hold after slam (slow zoom-out) -> 握劍.png crossfades onto planted sword
      const tGripLocked = 3.08;     // hand locked onto sword hilt
      const tPullStart = 3.26;      // slower, weighty upward sword pull (fight.mp3)
      const tPullEnd = 3.82;
      const tPullFadeOutEnd = 4.12; // smooth fade to pure black after pull
      const tChargeStart = 5.12;    // after 1.00s pure black hold -> close-up 蓄力.png (1.00s, mage-intro-2.mp3)
      const tChargeEnd = 6.12;
      const tErupt = 6.12;          // 爆發.png (mage-intro-1.mp3) + rapid pullback + red flash + Death Colosseum
      const tRedFadeStart = 6.96;   // start smooth fade from eruption into crimson red screen
      const tBlackout = 7.36;       // fully red screen (0.40s smooth fade)
      const tEruptEnd = tBlackout;
      const tBurstStart = 8.72;     // +1.00s extra red screen hold -> fatal-slash.png snaps on with screen shake
      const tBurstPeak = 8.95;
      const tBurstFade = 9.56;      // slash finishes cleanly BEFORE portrait reveal starts
      const tRevealStart = 9.60;    // slow reveal into portrait AFTER slash finishes
      const tRevealEnd = 10.22;

      // Close-up sword proportions (724x2172 = 1:3 aspect)
      const curSwordW = 180;
      const curSwordH = curSwordW * (2172 / 724);       // 540px tall
      const curBladeLen = (2124 - 36) / 2172 * curSwordH;
      const curBury = curSwordH * 0.11;                 // subtle embed depth inside back/front crack slot
      const curGuardY = curBury - (SWORD_GUARD_V - SWORD_TIP_V) * curSwordH;
      const plantedCenterY = curBury - (SWORD_CENTER_V - SWORD_TIP_V) * curSwordH;
      const crackW = 360 * 1.95;
      const groundX = 0;
      const groundY = 232;

      // Helper: draw 古羅馬劍.png anchored at its visual center (for smooth spinning toss)
      const drawSwordByCenter = (ctx, img, cx, cy, width, alpha, rot) => {
        if (!img?.naturalWidth || alpha <= 0.002) return;
        const h = width * img.naturalHeight / img.naturalWidth;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.globalAlpha *= alpha;
        ctx.drawImage(img, -SWORD_GUARD_U * width, -SWORD_CENTER_V * h, width, h);
        ctx.restore();
      };

      // Helper: draw 古羅馬劍.png anchored cleanly at its crossguard (matches 握劍.png 100%)
      const drawSwordByGuard = (ctx, img, gx, gy, width, alpha, rot) => {
        if (!img?.naturalWidth || alpha <= 0.002) return;
        const h = width * img.naturalHeight / img.naturalWidth;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.globalAlpha *= alpha;
        ctx.drawImage(img, -SWORD_GUARD_U * width, -SWORD_GUARD_V * h, width, h);
        ctx.restore();
      };

      // Helper: convert transparent FX sprite to crisp black silhouette (works on file:// origins)
      const silhouetteCache = new Map();
      const getBlackSilhouette = (img) => {
        if (!img?.naturalWidth) return null;
        if (silhouetteCache.has(img)) return silhouetteCache.get(img);
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = '#050102';
        g.fillRect(0, 0, c.width, c.height);
        silhouetteCache.set(img, c);
        return c;
      };

      // Helper: draw 握劍.png anchored cleanly at its crossguard (exact overlap)
      const drawGripByGuard = (ctx, img, gx, gy, swordW, alpha, rot = 0) => {
        if (!img?.naturalWidth || alpha <= 0.002) return;
        const w = swordW * GRIP_WIDTH_RATIO;
        const h = w * img.naturalHeight / img.naturalWidth;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.globalAlpha *= alpha;
        ctx.drawImage(img, -GRIP_AXIS_X * w, -GRIP_GUARD_V * h, w, h);
        ctx.restore();
      };

      return {
        duration,
        reveal: [S(tRevealStart), S(tRevealEnd)],
        pose: [S(tRevealStart + 0.08), S(duration - 0.12)],
        bgFade: [S(9.72), 0.99],
        cues: [S(tSlam - 0.06), null], // Gladitor-intro-1.mp3 on landing (no Gladitor-back-2.mp3)
        extraSfx: [
          [S(0.02), SFX + 'swoosh.mp3', 0.45, 0],
          [S(tPullStart), SFX + 'fight.mp3', 0.44, 0],
          [S(tChargeStart), SFX + 'mage-intro-2.mp3', 0.45, 0],
          [S(tErupt), SFX + 'mage-intro-1.mp3', 0.48, 0],
          [S(tBurstStart), SFX + 'Gladitor-intro-2.mp3', 0.48, 0]
        ],
        preloadSfx: true,
        assets: {
          sword: FX + 'gladiator/古羅馬劍.png',
          crackBack: FX + 'gladiator/地板裂痕-後.png',
          crackFront: FX + 'gladiator/地板裂痕-前.png',
          arena: FX + 'gladiator/死亡角鬥場.png',
          grip: FX + 'gladiator/握劍.png',
          charge: FX + 'gladiator/蓄力.png',
          erupt: FX + 'gladiator/爆發.png',
          fatalSlash: FX + 'assassin/fatal-slash.png',
          blood: FX + 'common/blood-energy-stream.png',
          spark: FX + 'common/impact-spark.png'
        },
        camera(t) {
          const s = t * duration;
          if (s < tRevealStart) {
            return { x: 0.49, y: 0.34, zoom: 1.62, rot: 0.0, black: 0.0 };
          }
          const pull = ease(tRevealStart, duration - 0.08, s);
          return {
            x: lerp(0.49, 0.50, pull),
            y: lerp(0.34, 0.50, pull),
            zoom: lerp(1.62, 1.0, pull),
            rot: lerp(-0.02, 0.0, pull),
            black: 0.0
          };
        },
        wash(t) {
          const s = t * duration;
          // Subtle impact flash on slam
          const slamFlash = s >= tSlam && s < tSlam + 0.14
            ? Math.pow(1 - (s - tSlam) / 0.14, 2) * 0.38
            : 0;
          if (slamFlash > 0.01) return ['#ff9a76', slamFlash, 'screen'];
          // Strong red flash right as 爆發.png erupts & camera pulls back
          const eruptFlash = s >= tErupt && s < tErupt + 0.32
            ? Math.pow(1 - (s - tErupt) / 0.32, 1.8) * 0.72
            : 0;
          if (eruptFlash > 0.01) return ['#d81224', eruptFlash, 'screen'];
          // Crimson slash flash on blood-oath-burst
          const burstFlash = pulse(tBurstStart, tBurstStart + 0.09, tBurstPeak + 0.06, tBurstPeak + 0.30, s) * 0.34;
          if (burstFlash > 0.01) return ['#8e0e1e', burstFlash, 'screen'];
          return null;
        },
        paint({ ctx, t, sprite }) {
          const s = t * duration;
          const swordImg = sprite('sword');
          const crackBackImg = sprite('crackBack');
          const crackFrontImg = sprite('crackFront');
          const arenaImg = sprite('arena');
          const gripImg = sprite('grip');
          const chargeImg = sprite('charge');
          const eruptImg = sprite('erupt');
          const fatalSlashImg = sprite('fatalSlash');
          const bloodImg = sprite('blood');
          const sparkImg = sprite('spark');

          const stageFadeOut = 1 - ease(tRevealStart, tRevealEnd + 0.08, s);

          // 1. Base solid black void
          if (stageFadeOut > 0.002) {
            ctx.save();
            ctx.globalAlpha = stageFadeOut;
            ctx.fillStyle = '#040205';
            ctx.fillRect(-1600, -1000, 3200, 2000);
            ctx.restore();
          }

          // --- BEATS 1 & 2: Pure Black Continuous Toss -> Slam -> Grip -> Slower Pull -> Fade to Black (1s) ---
          if (s < tPullFadeOutEnd) {
            const pullFadeOut = 1 - ease(tPullEnd, tPullFadeOutEnd, s);
            let shakeX = 0;
            let shakeY = 0;
            if (s >= tSlam && s < tSlam + 0.30) {
              const k = Math.pow(1 - (s - tSlam) / 0.30, 2.2);
              shakeX += Math.sin(s * 95) * 16 * k;
              shakeY += Math.cos(s * 120) * 18 * k;
            }

            ctx.save();
            ctx.globalAlpha = pullFadeOut;
            const slowZoom = lerp(1.0, 0.78, ease(tSlam, tPullStart, s));
            ctx.translate(groundX + shakeX, lerp(groundY, groundY - 40, ease(tSlam, tPullStart, s)) + shakeY);
            ctx.scale(slowZoom, slowZoom);

            const crackA = ease(tSlam - 0.02, tSlam + 0.05, s);
            const crackPop = easeOut(tSlam, tSlam + 0.12, s);
            const crackScaleX = lerp(0.68, 1.0, crackPop);
            const crackScaleY = lerp(0.58, 1.0, crackPop);

            // Ground Crack BACK layer (地板裂痕-後.png)
            if (crackBackImg?.naturalWidth && crackA > 0.002) {
              const crackH = crackW * crackBackImg.naturalHeight / crackBackImg.naturalWidth;
              ctx.save();
              ctx.globalAlpha *= crackA;
              ctx.scale(crackScaleX, crackScaleY);
              ctx.drawImage(crackBackImg, -crackW / 2, -crackH * CRACK_NOTCH_V, crackW, crackH);
              ctx.restore();
            }

            // Planted / Thrown Roman Gladius (古羅馬劍.png)
            const swordHandoffA = 1 - ease(tGripInStart + 0.04, tGripLocked, s);
            if (swordImg?.naturalWidth && s < tGripLocked + 0.08 && swordHandoffA > 0.002) {
              if (s < tSlam) {
                if (s < tTossStart) {
                  // Brief anticipation right as swoosh.mp3 starts
                  drawSwordByCenter(ctx, swordImg, -120, 80, 100, ease(0.0, tTossStart, s), SWORD_ROT_DOWN - tau * 2.0);
                } else {
                  // Single continuous parabolic trajectory from launch through apex (-460) straight into ground crack
                  const u = clamp((s - tTossStart) / (tSlam - tTossStart));
                  const inv = 1 - u;
                  const tossX = lerp(-120, 0, easeOut(0, 1, u));
                  const y0 = 80;
                  const yCtrl = -860; // quadratic Bezier control point so apex hits ~ -460 smoothly
                  const y1 = plantedCenterY;
                  const tossY = inv * inv * y0 + 2 * inv * u * yCtrl + u * u * y1;
                  const tossW = lerp(100, curSwordW, Math.pow(u, 1.35));
                  const tossRot = SWORD_ROT_DOWN - Math.pow(inv, 1.25) * tau * 2.0;
                  glow(ctx, tossX, tossY, 175, 'rgba(255, 190, 140, 0.24)', ease(0, 0.2, u) * 0.6);
                  drawSwordByCenter(ctx, swordImg, tossX, tossY, tossW, 1.0, tossRot);
                }
              } else {
                const shudder = s < tSlam + 0.22
                  ? Math.sin((s - tSlam) * 75) * 0.024 * Math.pow(1 - (s - tSlam) / 0.22, 2)
                  : 0;
                drawSwordByGuard(ctx, swordImg, 0, curGuardY, curSwordW, swordHandoffA, SWORD_ROT_DOWN + shudder);
              }
            }

            // Grip & slower weighty pull (握劍.png) — crossguard locked to planted sword
            if (gripImg?.naturalWidth && s >= tGripInStart) {
              const gripIn = easeOut(tGripInStart, tGripLocked, s);
              const pullP = s >= tPullStart ? ease(tPullStart, tPullEnd, s) : 0;
              const liftY = lerp(0, -curBladeLen * 1.18, pullP);

              if (s >= tPullStart) {
                const pU = easeOut(tPullStart, tPullEnd, s);
                const pullFxA = pulse(tPullStart, tPullStart + 0.08, tPullEnd - 0.08, tPullEnd + 0.06, s);
                const bladeGlowY = curGuardY + liftY + curBladeLen * 0.28;
                // Luminous eruption glow out of the ground crack & rising along the blade
                glow(ctx, 0, -10, 220 + pU * 260, 'rgba(255, 84, 52, 0.72)', pullFxA * 0.90);
                glow(ctx, 0, -6, 110 + pU * 140, 'rgba(255, 232, 180, 0.85)', pullFxA * 0.82);
                glow(ctx, 0, bladeGlowY, 190 + pU * 150, 'rgba(255, 128, 72, 0.65)', pullFxA * 0.85);
                spriteDraw(ctx, bloodImg, 0, -24 - pU * 110, 200 + pU * 210, pullFxA * 0.78, -Math.PI / 2, 'screen');
                spriteDraw(ctx, sparkImg, 0, -8 - pU * 85, 185 + pU * 220, pullFxA * 0.92, 0, 'screen');
              }

              // Draw gripping hand/sword with additive glowing halo during pull
              if (s >= tPullStart) {
                const pullGlow = pulse(tPullStart, tPullStart + 0.08, tPullEnd - 0.08, tPullEnd + 0.06, s);
                ctx.save();
                ctx.shadowColor = 'rgba(255, 120, 68, 0.95)';
                ctx.shadowBlur = 24 + pullGlow * 28;
                drawGripByGuard(ctx, gripImg, 0, curGuardY + liftY, curSwordW, gripIn, 0);
                ctx.restore();
              } else {
                drawGripByGuard(ctx, gripImg, 0, curGuardY + liftY, curSwordW, gripIn, 0);
              }
            }

            // Ground Crack FRONT layer (地板裂痕-前.png)
            if (crackFrontImg?.naturalWidth && crackA > 0.002) {
              const crackH = crackW * crackFrontImg.naturalHeight / crackFrontImg.naturalWidth;
              ctx.save();
              ctx.globalAlpha *= crackA;
              ctx.scale(crackScaleX, crackScaleY);
              ctx.drawImage(crackFrontImg, -crackW / 2, -crackH * CRACK_NOTCH_V, crackW, crackH);
              ctx.restore();
            }

            // Impact sparks & debris at slam moment
            if (s >= tSlam - 0.01 && s < tSlam + 0.52) {
              const p = easeOut(tSlam, tSlam + 0.42, s);
              const spA = pulse(tSlam - 0.01, tSlam + 0.03, tSlam + 0.08, tSlam + 0.46, s);
              spriteDraw(ctx, sparkImg, 0, -6, 260 + p * 520, spA * 0.92, p * 0.45, 'screen');
              glow(ctx, 0, -4, 180 + p * 260, 'rgba(255, 150, 90, 0.62)', spA * 0.72);
              for (let i = 0; i < 16; i++) {
                const ang = -Math.PI + seed(i * 3) * Math.PI;
                const spd = 120 + seed(i * 5) * 340;
                const dx = Math.cos(ang) * spd * p;
                const dy = Math.sin(ang) * spd * 0.62 * p + p * p * 120;
                const sz = 2.5 + seed(i * 7) * 5.0;
                ctx.save();
                ctx.globalAlpha = (1 - p) * 0.85;
                ctx.fillStyle = i % 3 === 0 ? '#ffb578' : '#d6a07c';
                ctx.beginPath();
                ctx.arc(dx, dy, sz * (1 - p * 0.4), 0, tau);
                ctx.fill();
                ctx.restore();
              }
            }

            ctx.restore();
          }

          // --- BEAT 3: Close-up Charge (蓄力.png) with escalating trembling shake (1.00s) ---
          if (chargeImg?.naturalWidth && s >= tChargeStart && s < tChargeEnd) {
            const u = clamp((s - tChargeStart) / (tChargeEnd - tChargeStart));
            const chargeAlpha = ease(tChargeStart, tChargeStart + 0.10, s);
            const vib = 3.5 + u * 8.5;
            const shakeX = (Math.sin(s * 97) * 0.65 + Math.cos(s * 143) * 0.35) * vib;
            const shakeY = (Math.cos(s * 113) * 0.65 + Math.sin(s * 157) * 0.35) * vib * 0.85;
            const chargeScale = lerp(1.0, 1.08, ease(tChargeStart, tChargeEnd, s));
            const cw = 640 * chargeScale;
            const ch = cw * chargeImg.naturalHeight / chargeImg.naturalWidth;

            glow(ctx, 0, -20, 260 + u * 180, 'rgba(180, 20, 32, 0.55)', 0.28 + u * 0.52);
            ctx.save();
            ctx.globalAlpha = chargeAlpha;
            ctx.translate(shakeX, shakeY);
            // Frame tightly on upper body, helmet, crossed arms & gripped sword
            ctx.drawImage(chargeImg, -cw / 2, -ch * 0.30, cw, ch);
            ctx.restore();
          }

          // --- BEAT 4: Eruption (爆發.png) + Rapid 0.5s Pullback (20% height) + Red Flash + Death Colosseum (2.6x -> 1x) ---
          if (s >= tErupt && s < tEruptEnd) {
            const eU = clamp((s - tErupt) / (tEruptEnd - tErupt));
            const eruptZoomP = easeOut(tErupt, tErupt + 0.50, s);
            const expLerp = (a, b, p) => a * Math.pow(b / a, clamp(p));
            const shakeK = Math.max(0, 1 - (s - tErupt) / 0.28);
            const sx = Math.sin(s * 110) * 14 * shakeK * shakeK;
            const sy = Math.cos(s * 130) * 14 * shakeK * shakeK;

            // Background immediately becomes Death Colosseum (死亡角鬥場.png), shrinking from 2.6x -> 1.0x
            if (arenaImg?.naturalWidth) {
              const arenaScale = expLerp(2.6, 1.0, eruptZoomP);
              const arenaW = 1480 * arenaScale;
              const arenaH = arenaW * arenaImg.naturalHeight / arenaImg.naturalWidth;
              const arenaY = lerp(24, 12, eruptZoomP);
              ctx.save();
              ctx.translate(sx * 0.5, sy * 0.5);
              ctx.drawImage(arenaImg, -arenaW / 2, arenaY - arenaH / 2, arenaW, arenaH);
              const vig = ctx.createRadialGradient(0, 40, arenaW * 0.16, 0, arenaY, arenaW * 0.62);
              vig.addColorStop(0, 'rgba(0,0,0,0)');
              vig.addColorStop(1, 'rgba(6,0,2,0.62)');
              ctx.fillStyle = vig;
              ctx.fillRect(-1600, -1000, 3200, 2000);
              ctx.restore();
            }

            // Crimson eruption shock glow behind the roaring Gladiator
            glow(ctx, 0, lerp(-20, 110, eruptZoomP), expLerp(520, 220, eruptZoomP), 'rgba(235, 36, 48, 0.72)', 0.85 * (1 - eU * 0.45));
            spriteDraw(ctx, sparkImg, 0, lerp(-10, 100, eruptZoomP), 420 + eruptZoomP * 480, pulse(tErupt, tErupt + 0.03, tErupt + 0.10, tErupt + 0.36, s) * 0.92, 0.2, 'screen');

            // 爆發.png rapidly zooming out over 0.5s down to 20% of screen height (144px tall = 108px wide)
            if (eruptImg?.naturalWidth) {
              const ew = expLerp(780, 108, eruptZoomP);
              const eh = ew * eruptImg.naturalHeight / eruptImg.naturalWidth;
              const feetY = lerp(420, 182, eruptZoomP);
              ctx.save();
              ctx.translate(sx, sy);
              ctx.drawImage(eruptImg, -ew / 2, feetY - eh, ew, eh);
              ctx.restore();
            }
          }

          // --- BEAT 5: Smooth Fade from Eruption into Vivid Crimson Red Screen ---
          if (s >= tRedFadeStart && stageFadeOut > 0.002) {
            const redFadeIn = ease(tRedFadeStart, tBlackout, s);
            ctx.save();
            ctx.globalAlpha = redFadeIn * stageFadeOut;
            ctx.fillStyle = '#a80c1a';
            ctx.fillRect(-1600, -1000, 3200, 2000);
            ctx.restore();
          }

          // --- BEAT 6: Pure Black Silhouette fatal-slash.png snapped directly onto red screen with shake ---
          if (s >= tBurstStart && s < tBurstFade + 0.12) {
            const slashA = 1 - ease(tBurstPeak + 0.28, tBurstFade, s);
            const shakeK = Math.max(0, 1 - (s - tBurstStart) / 0.34);
            const sx = Math.sin(s * 135) * 22 * shakeK * shakeK;
            const sy = Math.cos(s * 155) * 18 * shakeK * shakeK;
            const drawSil = (img, x, y, w, a, rot) => {
              const sil = getBlackSilhouette(img);
              if (!sil || a <= 0.002) return;
              const h = w * sil.height / sil.width;
              ctx.save();
              ctx.translate(x, y);
              ctx.rotate(rot);
              ctx.globalAlpha *= a;
              ctx.drawImage(sil, -w / 2, -h / 2, w, h);
              ctx.restore();
            };
            drawSil(fatalSlashImg, sx, -10 + sy, 940, slashA, 0.02);
            drawSil(sparkImg, sx, -10 + sy, 360, shakeK * 0.9, 0);
          }
        }
      };
    })(),

    // 10. STARGAZER — Burst-curve interstellar zoom-out with warp streaks + fade-through-black close-ups:
    // starry sky & planet -> [burst warp] constellation (short hold) -> [burst warp] galaxy + locked viewport pullback
    // on pure black -> fade out/in hand-held telescope -> fade out/in portrait telescope close-up
    // -> fade out/in portrait head close-up -> pull back to normal size.
    stargazer: (() => {
      const duration = 8.75;
      const S = (sec) => sec / duration;
      const expLerp = (a, b, p) => a * Math.pow(b / a, clamp(p));

      // Burst-out curve (爆出曲線): rapid ramp-up acceleration -> smooth deceleration
      const warpBurst = (u) => {
        u = clamp(u);
        const s = u * u * (3 - 2 * u);
        return 1 - Math.pow(1 - s, 2.9);
      };

      // Timeline anchors (in seconds)
      const tBurstStart = 1.45;    // Longer initial hold observing the planet
      const tConstelPass = 1.88;   // Mid-way pass through Constellation (no pause)
      const tBurstEnd = 2.50;      // Planet -> Galaxy halved (1.05s total!)
      const tViewportOutStart = 3.05; // Viewport keeps shrinking continuously while fading to black
      const tViewportOutEnd = 3.65;

      const tHandInStart = 3.73;   // Hand-held telescope fade in
      const tHandInEnd = 4.15;
      const tHandOutStart = 4.65;
      const tHandOutEnd = 5.05;

      const tScopeInStart = 5.11;  // Portrait telescope close-up fade in (no FX)
      const tScopeInEnd = 5.49;
      const tScopeOutStart = 5.93;
      const tScopeOutEnd = 6.29;

      const tHeadInStart = 6.35;   // Portrait head (celestial globe) close-up fade in
      const tHeadInEnd = 6.75;
      const tPullStart = 7.21;     // Pull back to normal portrait size
      const tPullEnd = 8.60;

      // Single unified interstellar scale.
      // Planet, constellation, galaxy, AND the telescope viewport ALL multiply by this exact same worldScale(s).
      const worldScale = (s) => {
        if (s <= tBurstStart) {
          return expLerp(1.12, 0.94, s / tBurstStart);
        }
        if (s <= tBurstEnd) {
          // Fast halved continuous burst from Planet straight through Constellation to Galaxy (1.05s)
          return expLerp(0.94, 0.052, warpBurst((s - tBurstStart) / (tBurstEnd - tBurstStart)));
        }
        // Keep shrinking continuously straight through viewport appearance & fade-out (never stops!)
        return expLerp(0.052, 0.017, clamp((s - tBurstEnd) / (tViewportOutEnd - tBurstEnd)));
      };

      // Continuous warp intensity (0..1) peaking across the rapid halved planet->galaxy pullback
      const warpIntensity = (s) => {
        return pulse(tBurstStart + 0.02, tBurstStart + 0.18, tConstelPass + 0.18, tBurstEnd - 0.08, s);
      };

      // Fixed world-space proportions (strictly uniform across cosmic layers AND viewport)
      const PLANET_BASE = 560;
      const CONSTEL_BASE = 2400;
      const GALAXY_BASE = 9200;
      const VP_BASE = 21200; // At worldScale 0.032 -> vpSize 678px framing galaxySize 294px inside lens hole

      // Helper to render hyperspace radial stretch streaks + shock rings during burst-out jumps
      const drawWarpTunnel = (ctx, s, warp) => {
        if (warp <= 0.01) return;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        for (let rIdx = 0; rIdx < 2; rIdx++) {
          const ringR = (130 + rIdx * 170) * (1 + warp * 0.45);
          ctx.save();
          ctx.globalAlpha = warp * (0.26 - rIdx * 0.08);
          ctx.strokeStyle = rIdx === 0 ? '#a8ddff' : '#ffdca0';
          ctx.lineWidth = 1.6 + warp * 2.2;
          ctx.scale(1 + warp * 0.10, 1 - warp * 0.04);
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, tau);
          ctx.stroke();
          ctx.restore();
        }

        ctx.lineCap = 'round';
        const lineCount = 52;
        for (let i = 0; i < lineCount; i++) {
          const ang = (i / lineCount) * tau + seed(i * 5) * 0.14;
          const phase = ((seed(i * 7) - s * 2.6) % 1 + 1) % 1;
          const rOuter = 680 * (0.25 + phase * 0.92);
          const streakLen = (48 + seed(i * 3) * 140) * warp * (0.55 + phase * 0.85);
          const rInner = Math.max(24, rOuter - streakLen);
          const alpha = warp * Math.sin(phase * Math.PI) * (0.34 + seed(i * 11) * 0.48);
          if (alpha <= 0.01) continue;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = i % 4 === 0 ? '#ffe6b0' : (i % 2 === 0 ? '#b8e2ff' : '#7ec4ff');
          ctx.lineWidth = i % 5 === 0 ? 2.2 : 1.15;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * rInner, Math.sin(ang) * rInner * 0.78);
          ctx.lineTo(Math.cos(ang) * rOuter, Math.sin(ang) * rOuter * 0.78);
          ctx.stroke();
        }
        ctx.restore();
      };

      return {
        duration,
        reveal: [S(tScopeInStart), S(tScopeInEnd)],
        // Fade portrait out to black between telescope close-up and head close-up, then fade back in
        portraitAlpha(t) {
          const s = t * duration;
          if (s < tScopeOutStart) return 1.0;
          if (s < tScopeOutEnd) return 1 - ease(tScopeOutStart, tScopeOutEnd, s);
          if (s < tHeadInStart) return 0.0;
          if (s < tHeadInEnd) return ease(tHeadInStart, tHeadInEnd, s);
          return 1.0;
        },
        pose: [S(tHeadInStart + 0.15), S(tPullEnd - 0.15)],
        bgFade: [S(tPullStart + 0.06), 0.99],
        cues: [S(0.18), S(tHandInStart + 0.12)],
        preloadSfx: true,
        assets: {
          starfield: FX + 'stargazer/starfield-bg.png',
          planet: FX + 'stargazer/星球.png',
          constellation: FX + 'stargazer/星座.png',
          galaxy: FX + 'stargazer/星系.png',
          viewport: FX + 'stargazer/telescope-viewport.png',
          handScope: FX + 'stargazer/telescope-in-hand.png',
          flare: FX + 'warrior/sword-glint-flare.png'
        },
        camera(t) {
          const s = t * duration;
          // 1) Portrait telescope close-up
          if (s < tScopeOutEnd + 0.02) {
            const settle = ease(tScopeInStart, tScopeOutEnd, s);
            return {
              x: lerp(0.572, 0.556, settle),
              y: lerp(0.365, 0.372, settle),
              zoom: lerp(3.15, 2.95, settle),
              rot: lerp(-0.020, -0.010, settle),
              black: lerp(0.24, 0.18, settle)
            };
          }
          // 2) Portrait HEAD (celestial globe) close-up
          if (s < tPullStart) {
            const settle = ease(tHeadInStart, tPullStart, s);
            return {
              x: 0.502,
              y: lerp(0.158, 0.168, settle),
              zoom: lerp(2.96, 2.75, settle),
              rot: lerp(0.012, 0.0, settle),
              black: lerp(0.26, 0.16, settle)
            };
          }
          // 3) Smooth unhurried pull-back from head close-up to full standing portrait
          const pull = ease(tPullStart, tPullEnd, s);
          return {
            x: lerp(0.502, 0.50, pull),
            y: lerp(0.168, 0.50, pull),
            zoom: lerp(2.75, 1.0, pull),
            rot: 0.0,
            black: lerp(0.16, 0.0, ease(tPullStart, tPullEnd - 0.25, s))
          };
        },
        paintBg({ ctx, t, sprite }) {
          const s = t * duration;
          // Solid pure black canvas behind viewport, hand-held telescope, and both portrait close-up fades
          if (s < tPullStart + 0.08) {
            ctx.save();
            ctx.fillStyle = '#000000';
            ctx.fillRect(-1800, -1100, 3600, 2200);
            ctx.restore();
          }
          // Deep-space starry sky fades smoothly to pure black as viewport pulls into view
          if (s <= tViewportOutStart + 0.15) {
            const sf = sprite('starfield');
            const bgIn = ease(0.0, 0.42, s);
            const bgToBlack = 1 - ease(tBurstEnd - 0.35, tViewportOutStart, s);
            const bgA = bgIn * bgToBlack;
            if (sf?.naturalWidth && bgA > 0.005) {
              const warp = warpIntensity(s);
              const zoom = expLerp(1.24, 1.0, s / tViewportOutStart) + warp * 0.06;
              spriteDraw(ctx, sf, 0, 0, 1440 * zoom, bgA * 0.96, 0, 'source-over', 1 + warp * 0.08, 1 - warp * 0.03);
            }
          }
        },
        paint({ ctx, t, project, sprite }) {
          const s = t * duration;
          const ws = worldScale(s);
          const warp = warpIntensity(s);

          // Twinkling interstellar starfield dust moving in sync with worldScale pullback
          if (s < tViewportOutStart) {
            const dustA = ease(0.0, 0.45, s) * (1 - ease(tBurstEnd - 0.35, tViewportOutStart - 0.05, s));
            if (dustA > 0.01) {
              const drift = Math.pow(ws, 0.22);
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              for (let i = 0; i < 42; i++) {
                const ang = seed(i * 3) * tau;
                const rad = (90 + seed(i * 3 + 1) * 620) * (0.6 + drift * 0.7);
                const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(s * (1.8 + seed(i) * 2.4) + i * 1.7));
                const sx = Math.cos(ang) * rad;
                const sy = Math.sin(ang) * rad * 0.68;
                const r = 1.0 + seed(i * 3 + 2) * 2.0;
                ctx.globalAlpha = dustA * twinkle * 0.72;
                ctx.fillStyle = i % 3 === 0 ? '#ffe7b3' : '#b8dcff';
                ctx.beginPath();
                ctx.arc(sx, sy, r, 0, tau);
                ctx.fill();
              }
              ctx.restore();
            }
          }

          // Hyperspace radial warp streaks & shock rings during the continuous burst-out zoom
          if (s < tBurstEnd + 0.2) {
            drawWarpTunnel(ctx, s, warp);
          }

          const sxStretch = 1 + warp * 0.09;
          const syStretch = 1 - warp * 0.04;

          // BEATS 1–4: STRICTLY UNIFORM INTERSTELLAR ZOOM-OUT (including viewport!)
          if (s < tViewportOutEnd + 0.05) {
            const planetSize = PLANET_BASE * ws;
            const constelSize = CONSTEL_BASE * ws;
            const galaxySize = GALAXY_BASE * ws;
            const vpSize = VP_BASE * ws;

            // 1. Galaxy (outermost cosmic layer)
            if (galaxySize <= 2250) {
              const gIn = ease(1650, 1200, galaxySize);
              const gOut = 1 - ease(tViewportOutStart, tViewportOutEnd, s);
              const gA = gIn * gOut;
              if (gA > 0.005) {
                glow(ctx, 0, 0, Math.min(480, galaxySize * 0.56), 'rgba(105, 165, 255, 0.24)', gA * 0.65);
                if (warp > 0.08) {
                  spriteDraw(ctx, sprite('galaxy'), 0, 0, galaxySize * (1.09 + warp * 0.14), gA * warp * 0.28, s * 0.08, 'screen', sxStretch, syStretch);
                }
                spriteDraw(ctx, sprite('galaxy'), 0, 0, galaxySize, gA * 0.96, s * 0.08, 'screen', sxStretch, syStretch);
              }
            }

            // 2. Constellation (exact uniform proportion)
            if (constelSize <= 1850 && constelSize >= 18) {
              const cIn = ease(1800, 1020, constelSize);
              const cOut = ease(24, 95, constelSize) * (1 - ease(tViewportOutStart, tViewportOutEnd - 0.1, s));
              const cA = cIn * cOut;
              if (cA > 0.005) {
                glow(ctx, 0, 0, Math.min(360, constelSize * 0.52), 'rgba(255, 212, 130, 0.22)', cA * 0.55);
                if (warp > 0.08) {
                  spriteDraw(ctx, sprite('constellation'), 0, 0, constelSize * (1.10 + warp * 0.16), cA * warp * 0.30, 0, 'screen', sxStretch, syStretch);
                }
                spriteDraw(ctx, sprite('constellation'), 0, 0, constelSize, cA * 0.95, 0, 'screen', sxStretch, syStretch);
              }
            }

            // 3. Planet (exact uniform proportion)
            if (planetSize >= 14) {
              const pIn = ease(0.0, 0.42, s);
              const pOut = ease(18, 68, planetSize);
              const pA = pIn * pOut;
              if (pA > 0.005) {
                glow(ctx, 0, 0, Math.min(380, planetSize * 0.62), 'rgba(120, 188, 255, 0.30)', pA * 0.65);
                if (warp > 0.08) {
                  spriteDraw(ctx, sprite('planet'), 0, 0, planetSize * (1.12 + warp * 0.18), pA * warp * 0.32, s * 0.03, 'screen', sxStretch, syStretch);
                }
                spriteDraw(ctx, sprite('planet'), 0, 0, planetSize, pA * 0.98, s * 0.03, 'screen', sxStretch, syStretch);
              }
            }

            // 4. Brass telescope viewport LOCKED to the exact same worldScale(s) as the galaxy!
            if (vpSize <= 2600) {
              const vpIn = ease(2500, 1550, vpSize);
              const vpOut = 1 - ease(tViewportOutStart, tViewportOutEnd, s);
              const vpA = vpIn * vpOut;
              if (vpA > 0.005) {
                const holeR = vpSize * 0.30;
                ctx.save();
                ctx.beginPath();
                ctx.rect(-1800, -1100, 3600, 2200);
                ctx.arc(0, 0, Math.max(10, holeR), 0, tau, true);
                ctx.fillStyle = `rgba(0, 0, 0, ${vpIn.toFixed(3)})`;
                ctx.fill('evenodd');
                ctx.restore();

                spriteDraw(ctx, sprite('viewport'), 0, 0, vpSize, vpA, 0, 'source-over');
                const lensGlint = pulse(tBurstEnd + 0.10, tViewportOutStart - 0.08, tViewportOutStart + 0.08, tViewportOutEnd, s);
                if (lensGlint > 0.01) {
                  spriteDraw(ctx, sprite('flare'), -vpSize * 0.19, -vpSize * 0.19, 120 + lensGlint * 70, lensGlint * 0.48, 0.25, 'screen');
                }
              }
            }
          }

          // BEAT 5: Fade in -> hold -> fade out gloved hands holding brass telescope (telescope-in-hand.png)
          if (s >= tHandInStart - 0.05 && s < tHandOutEnd + 0.05) {
            const hIn = ease(tHandInStart, tHandInEnd, s);
            const hOut = 1 - ease(tHandOutStart, tHandOutEnd, s);
            const handA = hIn * hOut;
            if (handA > 0.005) {
              const driftP = ease(tHandInStart, tHandOutEnd, s);
              const zoomW = expLerp(950, 820, driftP);
              glow(ctx, 20, -10, 340, 'rgba(72, 138, 225, 0.24)', handA * 0.55);
              spriteDraw(ctx, sprite('handScope'), 0, 12, zoomW, handA, lerp(-0.02, 0.0, driftP), 'source-over');

              const gP = clamp((s - tHandInStart) / (tHandOutStart - tHandInStart));
              const gA = pulse(tHandInStart + 0.14, tHandInEnd + 0.06, tHandOutStart - 0.10, tHandOutStart + 0.10, s);
              if (gA > 0.01) {
                const gx = lerp(-75, 220, gP);
                const gy = lerp(24, -132, gP);
                spriteDraw(ctx, sprite('flare'), gx, gy, 105 + gA * 70, gA * 0.72, -0.45, 'screen');
              }
            }
          }

          // BEAT 6: Portrait telescope close-up — intentionally clean with no FX overlay
        }
      };
    })(),

    // 11. DREAMWEAVER — Wild butterflies with dreamwaver-dream.mp3 -> jump-scare lunge at 4.0s with dreamwaver-nage.mp3!
    dreamweaver: (() => {
      const scareSec = 4.0;
      const tailSec = 2.8;
      const duration = scareSec + tailSec;
      const scareT = scareSec / duration;
      const afterimageEnd = (scareSec + 1.13) / duration;
      const shakeDur = 1.32 / duration;
      const lungeHoldDur = 1.03 / duration;
      const dispDur = 1.37 / duration;
      const scatterDur = 0.86 / duration;

      return {
        duration,
        reveal: [scareT - 0.004, scareT + 0.006],
        pose: [scareT, Math.min(0.98, scareT + 1.47 / duration)],
        bgFade: [Math.min(0.95, scareT + 0.12), 0.99],
        cues: [0, null],
        extraSfx: [[scareT, SFX + 'dreamwaver-nage.mp3', 0.44]],
        preloadSfx: true,
        afterimage: [scareT, afterimageEnd],
        displacement(t) {
          if (t < scareT) return 0;
          const u = (t - scareT) / dispDur;
          if (u >= 1) return 0;
          return u < 0.12 ? easeOut(0, 0.12, u) : (1 - ease(0.12, 1, u));
        },
        assets: {
          butterfly: FX + 'dreamweaver/dream-butterfly.png'
        },
        camera(t) {
          if (t < scareT) {
            // Pitch-black dream void with a slow, eerie push-in camera creep while butterflies dance
            const creep = ease(0, scareT, t);
            return {
              x: 0.49,
              y: lerp(0.36, 0.28, creep),
              zoom: lerp(1.02, 1.36, creep),
              rot: Math.sin(t * 9.0) * 0.012,
              black: 0.98
            };
          }
          const after = t - scareT;
          // Damped horror screen shake right on the jump-scare beat
          const shakeEnv = after < shakeDur ? Math.pow(1 - after / shakeDur, 1.55) : 0;
          const sx = Math.sin(after * 290) * 0.026 * shakeEnv + Math.cos(after * 470) * 0.012 * shakeEnv;
          const sy = Math.cos(after * 340) * 0.022 * shakeEnv + Math.sin(after * 510) * 0.010 * shakeEnv;
          const sr = Math.sin(after * 220) * 0.045 * shakeEnv;

          if (after < lungeHoldDur) {
            // Snap close-up straight onto Dreamweaver's face with rapid rush zoom
            const lungeIn = 0.18 / duration;
            const lunge = after < lungeIn
              ? easeOut(0, lungeIn, after)
              : 1 - ease(lungeIn, lungeHoldDur, after) * 0.28;
            return {
              x: 0.49 + sx,
              y: 0.175 + sy,
              zoom: lerp(2.15, 2.85, lunge),
              rot: sr,
              black: 0.32 * (1 - ease(0, 0.59 / duration, after))
            };
          }

          // Smooth eerie pull-back to full standing portrait
          const back = ease(scareT + lungeHoldDur, 0.97, t);
          return {
            x: lerp(0.49, 0.50, back) + sx,
            y: lerp(0.175, 0.50, back) + sy,
            zoom: lerp(2.65, 1.0, back),
            rot: sr,
            black: 0
          };
        },
        wash(t) {
          if (t < scareT) return null;
          const after = t - scareT;
          const spikeDur = 0.22 / duration;
          const flickerDur = 0.78 / duration;
          // Strobe flash + creepy violet-white horror pulse on impact
          const spike = after < spikeDur ? (1 - after / spikeDur) : 0;
          const flicker = after < flickerDur
            ? Math.max(0, Math.sin(after * 310)) * (1 - after / flickerDur) * 0.42
            : 0;
          const a = Math.min(1, spike * 0.92 + flicker);
          return a > 0.01 ? ['#e8dcff', a, 'screen'] : null;
        },
        paint({ ctx, t, sprite }) {
          const bf = sprite('butterfly');
          const sec = t * duration;

          // Dreamy dark indigo-violet mist floating during the audio buildup
          const mistPre = t < scareT
            ? pulse(0.0, 0.06, scareT - 0.04, scareT + 0.01, t)
            : 0;
          if (mistPre > 0.01) {
            glow(ctx, -180 + Math.sin(sec * 0.5) * 90, -30, 380, 'rgba(62, 42, 148, 0.72)', mistPre * 0.75);
            glow(ctx, 190 + Math.cos(sec * 0.45) * 80, 60, 340, 'rgba(32, 86, 168, 0.62)', mistPre * 0.68);
            glow(ctx, Math.sin(sec * 0.6) * 110, 140, 360, 'rgba(138, 92, 210, 0.42)', mistPre * 0.58);
          }

          // Subtle eerie violet flash halo behind face at scare moment
          if (t >= scareT) {
            const haloA = 1 - ease(scareT, scareT + 1.37 / duration, t);
            glow(ctx, 0, -90, 420, 'rgba(182, 128, 255, 0.62)', haloA * 0.75);
          }

          const count = 14;
          for (let i = 0; i < count; i++) {
            const s1 = seed(i * 3 + 1);
            const s2 = seed(i * 3 + 2);
            const s3 = seed(i * 3 + 3);
            const isOrbiter = i < 7;

            // Mix: half orbit gently around an ellipse, half wander freely; smooth continuous forward drift (no wrap/teleport)
            const baseAt = (timeSec) => {
              const drift = ease(0, scareSec, timeSec);
              const depth = (0.76 + s3 * 0.28) + drift * 0.34;
              let bx, by, angle;

              if (isOrbiter) {
                const orbitR = 125 + s2 * 145;
                const orbitSpeed = (i % 2 ? 1 : -1) * (0.48 + s1 * 0.24);
                angle = i * 1.9 + timeSec * orbitSpeed;
                bx = Math.cos(angle) * orbitR * depth + Math.sin(timeSec * 0.4 + s1 * tau) * 28;
                by = Math.sin(angle) * orbitR * 0.56 * depth + Math.cos(timeSec * 0.5 + s2 * tau) * 22;
              } else {
                const fx1 = 0.42 + s1 * 0.65;
                const fy1 = 0.36 + s2 * 0.58;
                const ph1 = s1 * tau;
                const ph2 = s2 * tau;
                const ampX = (150 + s3 * 190) * depth;
                const ampY = (95 + s1 * 135) * depth;
                bx = Math.sin(timeSec * fx1 + ph1) * ampX + Math.cos(timeSec * 0.95 + ph2) * 32;
                by = Math.cos(timeSec * fy1 + ph2) * ampY + Math.sin(timeSec * 0.8 + ph1) * 26;
                angle = Math.atan2(
                  -Math.sin(timeSec * fy1 + ph2) * fy1,
                  Math.cos(timeSec * fx1 + ph1) * fx1
                );
              }
              return [bx, by, angle, depth];
            };

            let x, y, rot, alpha, sz, flapSpeed, blend = 'screen';
            const baseSize = 46 + s2 * 64;

            if (t < scareT) {
              const enterA = ease(s1 * 0.08, s1 * 0.08 + 0.10, t);
              let angle, depth;
              [x, y, angle, depth] = baseAt(sec);
              rot = isOrbiter
                ? Math.sin(angle) * 0.45 + (i % 2 ? -0.15 : 0.15)
                : Math.sin(angle) * 0.32 + Math.sin(sec * 1.6 + i) * 0.18;
              alpha = enterA * (0.72 + 0.22 * Math.sin(sec * 1.4 + i));
              sz = baseSize * depth;
              flapSpeed = (14 + (i % 5) * 3.5) * 0.8;
            } else {
              // SCARED! Explode radially away from Dreamweaver's face!
              const [ox, oy, , depth] = baseAt(scareSec);
              const scareU = clamp((t - scareT) / scatterDur);
              const dx = ox - 0;
              const dy = oy - (-105);
              const ang = Math.atan2(dy, dx) + (s3 - 0.5) * 0.4;
              const speed = 640 + s1 * 620;
              const travel = Math.pow(scareU, 0.72) * speed;
              x = ox + Math.cos(ang) * travel;
              y = oy + Math.sin(ang) * travel;
              rot = ang + Math.sin(sec * 38 + i) * 0.42;
              alpha = (1 - ease(0.42, 1.0, scareU)) * 0.96;
              sz = baseSize * depth * (1.0 + scareU * 0.45);
              flapSpeed = (52 + (i % 4) * 14) * 0.8;
            }

            if (alpha <= 0.01) continue;
            const flap = 0.24 + 0.76 * Math.abs(Math.sin(sec * flapSpeed + i * 1.3));
            spriteDraw(ctx, bf, x, y, sz, alpha, rot, blend, (i % 2 ? -1 : 1) * flap, 1);
          }
        }
      };
    })(),

    // 12. SAMURAI — Sheathed closed-eyes + samurai-skill.mp3 -> black -> samurai-eye.png closed ->
    // samurai-skill2-intro.mp3 -> +1.0s open eyes + V1 密劍・燕返 4 cuts -> +0.5s samurai-skill1.png 一刀兩斷 (5th cut, no samurai-skill.mp3) -> new portrait!
    samurai: (() => {
      const S = (sec) => sec / samuraiDuration;
      const T = SAMURAI_TIMELINE;
      return {
        duration: samuraiDuration,
        reveal: [S(T.cleaveAt + 0.02), S(T.cleaveAt + 0.08)],
        pose: [S(T.cleaveAt + 0.05), S(samuraiDuration - 0.15)],
        cues: [null, null],
        preloadSfx: true,
        extraSfx: [
          [0.0, SFX + 'samurai-skill.mp3', 0.42, 0],
          [S(T.eyeIntroAt), SFX + 'samurai-skill2-intro.mp3', 0.44, 0],
          // 密劍・燕返 4-hit SFX (after samurai-eye.png vanishes; all 4 use sword-slash-light.mp3)
          [S(T.swallowStartAt), SFX + 'sword-slash-light.mp3', 0.44, 1],
          [S(T.swallowStartAt + T.swallowInterval), SFX + 'sword-slash-light.mp3', 0.44, 2],
          [S(T.swallowStartAt + T.swallowInterval * 2), SFX + 'sword-slash-light.mp3', 0.44, 3],
          [S(T.swallowStartAt + T.swallowInterval * 3), SFX + 'sword-slash-light.mp3', 0.48, 4],
          // 5th slash 一刀兩斷 (sword-slash-heavy.mp3, NO samurai-skill.mp3)
          [S(T.cleaveAt), SFX + 'sword-slash-heavy.mp3', 0.52, 0],
        ],
        assets: {
          closed: '../assets/characters/roster-rigs/samurai-sheathed.png?v=1',
          eye: FX + 'samurai/samurai-eye.png',
          zan: FX + 'samurai/samurai-skill1.png',
          flare: FX + 'warrior/sword-glint-flare.png',
          soul: FX + 'samurai/soul/samurai_soul_active-512.webp',
        },
        camera(t) {
          const sec = t * samuraiDuration;
          if (sec < T.fadeToBlackEnd) {
            const p = ease(0, T.fadeToBlackStart, sec);
            return {
              x: 0.50,
              y: lerp(0.32, 0.24, p),
              zoom: lerp(1.55, 1.85, p),
              rot: 0,
              black: lerp(0.55, 1.0, ease(T.fadeToBlackStart, T.fadeToBlackEnd, sec))
            };
          }
          if (sec < T.cleaveAt) {
            return { x: 0.50, y: 0.28, zoom: 1.55, rot: 0, black: 1.0 };
          }
          // Brief impact shake on 5th slash (一刀兩斷), then smooth pull-back to full portrait
          const d = sec - T.cleaveAt;
          const shakeEnv = d >= 0 && d < 0.28 ? Math.exp(-d * 10) : 0;
          const sx = Math.sin(d * 85) * 0.014 * shakeEnv;
          const sy = Math.cos(d * 97) * 0.010 * shakeEnv;
          const out = ease(T.cleaveAt + 0.05, samuraiDuration - 0.18, sec);
          return {
            x: 0.50 + sx,
            y: lerp(0.34, 0.50, out) + sy,
            zoom: lerp(1.32, 1.0, out),
            rot: 0,
            black: lerp(0.70, 0.0, ease(T.cleaveAt + 0.06, samuraiDuration - 0.55, sec))
          };
        },
        paint({ ctx, t, sprite, project }) {
          drawSamuraiBeatCut(
            ctx, t,
            sprite('closed'), sprite('eye'), sprite('zan'),
            sprite('flare'), sprite('soul'),
            project
          );
        },
        wash: (t) => {
          const sec = t * samuraiDuration;
          const openFlash = pulse(T.eyeOpenAt - 0.005, T.eyeOpenAt + 0.01, T.eyeOpenAt + 0.03, T.eyeOpenAt + 0.12, sec) * 0.55;
          const swallowFinal = pulse(T.swallowStartAt + T.swallowInterval * 3, T.swallowStartAt + T.swallowInterval * 3 + 0.01, T.swallowStartAt + T.swallowInterval * 3 + 0.025, T.swallowStartAt + T.swallowInterval * 3 + 0.11, sec) * 0.72;
          const cleaveFlash = pulse(T.cleaveAt - 0.005, T.cleaveAt + 0.012, T.cleaveAt + 0.045, T.cleaveAt + 0.28, sec) * 0.96;
          return ['#ffffff', Math.max(openFlash, swallowFinal, cleaveFlash), 'source-over'];
        }
      };
    })(),


    // Sage: charge & snap hand pinned at exact curve origin -> golden equation curves burst from fingertip
    // (sage_snap + sage_func + sage_cal together) -> earlier silhouette -> sweep1 -> sweep2 (<0.1s gap).
    sage: {
      duration: sageEntranceDuration,
      reveal: [0.41, 0.46],
      pose: [0.68, 0.86],
      bgFade: [0.68, 0.88],
      cues: [sageCurvesStart, sageCurvesStart],
      extraSfx: [[sageCurvesStart, '../assets/sound/sfx/sage_snap.mp3', 0.44]],
      stopSfxOnEnd: true,
      preloadSfx: true,
      assets: {
        hand: FX + 'sage/sage-snap-1.png',
        snap: FX + 'sage/sage-snap-2.png'
      },
      camera: [
        [0, 0.50, 0.50, 1, 0, 0]
      ],
      silhouetteReveal(t) {
        return {
          sweep: ease(0.47, 0.66, t) // single unified gradient + white grid band revealing real art right behind it
        };
      },
      renderLayers(bgCtx, fgCtx, w, h, t, sprite) {
        const lib = window.AbyssSageSnapCurves;
        if (!lib) return;
        const elapsedSec = t * sageEntranceDuration;
        const dt = elapsedSec - lib.SNAP_TIME;
        if (dt >= 0) {
          lib.renderBack(bgCtx, w, h, dt);
        }
        lib.renderHand(fgCtx, w, h, elapsedSec, sprite('hand'), sprite('snap'));
        if (dt >= 0) {
          lib.renderFront(fgCtx, w, h, dt);
        }
      },
      paint() {},
      wash(t) {
        const lib = window.AbyssSageSnapCurves;
        if (!lib) return null;
        const dt = t * sageEntranceDuration - lib.SNAP_TIME;
        const a = lib.goldWashAlpha(dt);
        return a > 0.002 ? ['#f7d378', a * 0.55, 'screen'] : null;
      }
    },

    // 14. AUGUR — Cupped hands & crystal orb bloom into pure whiteout ->
    // spiral cards -> pause -> exact centered stack (no offset/tilt) -> pause ->
    // violent shake with continuous card flipping -> explosion flips out card-bad ->
    // extended pause -> augur3 hand fades in/out while stroking down (mask aligned to middle finger, no green line) ->
    // pause -> exact pixel-locked 8-pointed star cutout stays glued 1:1 to card-good while camera zooms through to portrait. (All SFX disabled.)
    augur: (() => {
      const duration = 14.65;
      const S = (sec) => sec / duration;

      // Exact timeline in seconds (normalized via S())
      const orbInEnd    = S(1.30);
      const diveStart   = S(1.30);
      const diveEnd     = S(2.65);

      const spiralStart = S(3.25); // 0.60s pause after whiteout
      const spiralEnd   = S(5.25); // 2.00s spiral entrance

      const stackStart  = S(5.90); // 0.65s pause while orbiting
      const stackEnd    = S(7.15); // 1.25s gather & stack (dead-center, no offset)

      const shakeStart  = S(7.85); // 0.70s still-stack tension pause
      const explodeAt   = S(9.10); // 1.25s violent shake + continuous flipping
      const explodeEnd  = S(9.55); // 0.45s explosion burst flips out card-bad

      const handStart   = S(11.00); // 1.45s EXTRA-LONG pause on card-bad before hand arrives & camera zooms in
      const handEnd     = S(12.65); // 1.65s smooth hand stroke with fade-in/fade-out

      const starStart   = lerp(handStart, handEnd, 0.52); // Activate 8-pointed star cutout just past halfway of hand stroke
      const starEnd     = S(14.55); // Continuous zoom finishes seamlessly back at portrait

      const cardCount = 9;
      const cardW = 228;
      const cardH = cardW * 1.5;

      // Exact 8-pointed star vertices traced directly from card-good.png (1024x1536),
      // stored relative to card center (0.5, 0.5) as fractions of (cardW, cardH).
      const cardStarCenterX = (512 / 1024) - 0.5;
      const cardStarCenterY = (718 / 1536) - 0.5;
      const cardStarPts = [
        [512, 434], [540, 663],
        [663, 581], [564, 686],
        [786, 720], [562, 748],
        [666, 862], [542, 770],
        [512, 996], [482, 769],
        [362, 862], [461, 748],
        [235, 720], [460, 687],
        [360, 581], [484, 663]
      ].map(([px, py]) => [(px / 1024) - 0.5, (py / 1536) - 0.5]);

      // Middle-finger vertical offset inside augur3.png (1654x951):
      // Visually verified at normY = 0.39 (center is 0.50 -> offset -0.11 * handDrawH).
      const handDrawW = 455;
      const handDrawH = handDrawW * (951 / 1654);
      const middleFingerLocalY = (0.39 - 0.5) * handDrawH;

      let stageCanvas = null;
      let stageCtx = null;
      let cardRevealCanvas = null;
      let cardRevealCtx = null;

      function ensureCanvas(w, h) {
        if (!stageCanvas) {
          stageCanvas = document.createElement('canvas');
          stageCtx = stageCanvas.getContext('2d');
          cardRevealCanvas = document.createElement('canvas');
          cardRevealCtx = cardRevealCanvas.getContext('2d');
        }
        if (stageCanvas.width !== w || stageCanvas.height !== h) {
          stageCanvas.width = w;
          stageCanvas.height = h;
        }
      }

      // Deterministic hand center & tilt for the top-to-bottom stroke across the card.
      function handStrokePose(u) {
        const p = ease(0, 1, u);
        const startCenterY = -cardH * 0.62 - middleFingerLocalY;
        const endCenterY = cardH * 0.62 - middleFingerLocalY;
        const y = lerp(startCenterY, endCenterY, p);
        const x = 62 + Math.sin(p * Math.PI) * -26;
        const rot = lerp(-0.08, 0.06, p) + Math.sin(p * Math.PI * 2) * 0.02;
        return { x, y, rot };
      }

      // Trace the exact 8-pointed star polygon locked 1:1 to card-good.png's printed star.
      function traceCardStar(ctx, cx, cy, scale = 1, w = cardW, h = cardH) {
        ctx.beginPath();
        for (let i = 0; i < cardStarPts.length; i++) {
          const [ux, uy] = cardStarPts[i];
          const px = cx + (ux - cardStarCenterX) * w * scale;
          const py = cy + (uy - cardStarCenterY) * h * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      }

      function drawMysticBackdrop(ctx, w, h, t) {
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
        const badBoost = pulse(shakeStart, explodeAt, explodeEnd + 0.04, handEnd, t);
        const goodBoost = ease(handStart + 0.03, handEnd, t);
        if (goodBoost > 0.01) {
          bg.addColorStop(0, `rgba(${Math.round(lerp(66, 26, goodBoost))}, ${Math.round(lerp(20, 64, goodBoost))}, ${Math.round(lerp(42, 48, goodBoost))}, 1)`);
        } else if (badBoost > 0.01) {
          bg.addColorStop(0, `rgba(${Math.round(lerp(44, 78, badBoost))}, ${Math.round(lerp(22, 16, badBoost))}, ${Math.round(lerp(72, 26, badBoost))}, 1)`);
        } else {
          bg.addColorStop(0, '#24143e');
        }
        bg.addColorStop(0.55, '#0b0818');
        bg.addColorStop(1, '#03040a');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
      }

      function drawAmbientDust(ctx, t, alpha) {
        if (alpha <= 0.01) return;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 28; i++) {
          const s1 = seed(i * 5 + 1);
          const s2 = seed(i * 5 + 2);
          const ang = s1 * tau + t * (0.45 + s2 * 0.55);
          const rad = 120 + seed(i * 5 + 3) * 420;
          const x = Math.cos(ang) * rad * 1.15;
          const y = Math.sin(ang) * rad * 0.72;
          const r = 1.6 + s2 * 2.8;
          ctx.fillStyle = i % 2 === 0
            ? `rgba(255, 224, 152, ${alpha * (0.28 + s2 * 0.45)})`
            : `rgba(196, 148, 255, ${alpha * (0.25 + s2 * 0.45)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, tau);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw card-bad -> card-good reveal masked directly to augur3.png's MIDDLE FINGER path (no green seam line).
      function drawMaskedGoodCard(ctx, cardBad, cardGood, handProgress) {
        const cw = Math.ceil(cardW * 1.45);
        const ch = Math.ceil(cardH * 1.35);
        if (cardRevealCanvas.width !== cw || cardRevealCanvas.height !== ch) {
          cardRevealCanvas.width = cw;
          cardRevealCanvas.height = ch;
        }
        const g = cardRevealCtx;
        g.clearRect(0, 0, cw, ch);

        g.save();
        g.translate(cw * 0.5, ch * 0.5);
        const aspect = cardGood.naturalHeight / cardGood.naturalWidth;
        const dh = cardW * aspect;
        g.drawImage(cardGood, -cardW * 0.5, -dh * 0.5, cardW, dh);

        g.globalCompositeOperation = 'destination-in';
        const { x: handX, y: handY, rot } = handStrokePose(handProgress);
        const fingerCenterX = handX - middleFingerLocalY * Math.sin(rot);
        const fingerCenterY = handY + middleFingerLocalY * Math.cos(rot);
        const slope = Math.tan(rot);
        const topEdge = -ch * 0.6;
        const halfW = cardW * 0.72;
        const feather = 22;
        const edgeYAt = (fx) => fingerCenterY + (fx - fingerCenterX) * slope;

        g.beginPath();
        g.moveTo(-halfW, topEdge);
        g.lineTo(halfW, topEdge);
        g.lineTo(halfW, edgeYAt(halfW) + feather * 0.5);
        g.lineTo(-halfW, edgeYAt(-halfW) + feather * 0.5);
        g.closePath();

        const nx = -Math.sin(rot);
        const ny = Math.cos(rot);
        const grad = g.createLinearGradient(
          fingerCenterX - nx * feather,
          fingerCenterY - ny * feather,
          fingerCenterX + nx * (feather * 0.45),
          fingerCenterY + ny * (feather * 0.45)
        );
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.7, 'rgba(255,255,255,0.95)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad;
        g.fill();
        g.restore();

        spriteDraw(ctx, cardBad, 0, 0, cardW, 1, 0, 'source-over');
        ctx.drawImage(cardRevealCanvas, -cw * 0.5, -ch * 0.5, cw, ch);
      }

      return {
        duration,
        reveal: [starStart - S(0.35), starStart],
        pose: [starStart, 0.97],
        bgFade: [starEnd - S(0.25), 1.0],
        cues: [null, null],
        preloadSfx: true,
        extraSfx: [
          [diveStart + S(0.28), SFX + 'stargazer-confir.mp3', 0.42],
          [spiralStart, SFX + 'augur-intro-1.mp3', 0.44],
          [shakeStart, SFX + 'Onmyoji-intro-3.mp3', 0.42],
          [explodeAt - S(0.5), SFX + 'Onmyoji-intro-1.mp3', 0.46],
          [handStart, SFX + 'healing.mp3', 0.44]
        ],
        assets: {
          hands: FX + 'augur/augur2.png',
          orb: FX + 'augur/crystal-orb-fx.png',
          cardNormal: FX + 'augur/card-normal.png',
          cardBad: FX + 'augur/card-bad.png',
          cardGood: FX + 'augur/card-good.png',
          handStroke: FX + 'augur/augur3.png',
          flare: FX + 'warrior/sword-glint-flare.png'
        },
        camera: [
          [0.0, 0.505, 0.34, 1.32, 0.0, 0.0],
          [starStart, 0.505, 0.38, 1.30, 0.0, 0.0],
          [starEnd, 0.50, 0.50, 1.0, 0.0, 0.0]
        ],
        paint() {},
        renderLayers(_bgCtx, fgCtx, w, h, t, sprite) {
          ensureCanvas(w, h);
          const ctx = stageCtx;
          ctx.clearRect(0, 0, w, h);

          const handsImg = sprite('hands');
          const orbImg = sprite('orb');
          const cardNormal = sprite('cardNormal');
          const cardBad = sprite('cardBad');
          const cardGood = sprite('cardGood');
          const handStrokeImg = sprite('handStroke');
          const flareImg = sprite('flare');

          drawMysticBackdrop(ctx, w, h, t);

          const unit = Math.min(w, h) / 720;
          ctx.save();
          ctx.translate(w * 0.5, h * 0.5);
          ctx.scale(unit, unit);

          // 1. Hands cradling crystal orb -> original glowing whiteout transition
          if (t < diveEnd + S(0.2)) {
            const openA = ease(0.0, S(0.55), t) * (1 - ease(diveEnd - S(0.45), diveEnd, t));
            if (openA > 0.005) {
              const drift = ease(0.0, diveEnd, t);
              spriteDraw(ctx, handsImg, 0, lerp(226, 188, drift), 455 + drift * 35, openA * 0.96);
              glow(ctx, 0, lerp(48, 22, drift), 240 + drift * 120, 'rgba(196, 132, 255, 0.55)', openA * 0.72);
              spriteDraw(ctx, orbImg, 0, lerp(48, 22, drift), 305 + easeOut(0.0, diveEnd, t) * 165, openA * 0.98, t * 2.2, 'screen');
            }
            const flareA = pulse(diveStart - S(0.1), diveStart + S(0.55), diveEnd - S(0.25), diveEnd + S(0.18), t);
            if (flareA > 0.005) {
              spriteDraw(ctx, flareImg, 0, 22, 280 + ease(diveStart, diveEnd, t) * 620, flareA * 0.95, 0, 'screen');
            }
          }

          // Ambient dust inside the crystal sphere
          if (t >= spiralStart - S(0.3) && t < starStart + S(0.5)) {
            drawAmbientDust(ctx, t, ease(spiralStart - S(0.3), spiralStart + S(0.35), t) * (1 - ease(starStart, starStart + S(0.5), t)));
          }

          // 2 & 3. Spiral card entrance -> hold pause -> gather cleanly to EXACT center stack (no offset/tilt)
          // During violent shake, continuously flip the cards faster and faster.
          if (t >= spiralStart && t < explodeAt) {
            const shakeU = clamp((t - shakeStart) / (explodeAt - shakeStart));
            const isShaking = t >= shakeStart;
            const secNow = t * duration;
            const shakePower = isShaking ? Math.pow(shakeU, 1.75) * 17 : 0;
            const sx = shakePower ? Math.sin(secNow * 42) * shakePower + Math.sin(secNow * 67) * shakePower * 0.45 : 0;
            const sy = shakePower ? Math.cos(secNow * 49) * shakePower * 0.85 : 0;
            const sRot = shakePower ? Math.sin(secNow * 37) * 0.08 * shakeU : 0;

            if (isShaking) {
              glow(ctx, sx, sy, 235 + shakeU * 145, 'rgba(255, 76, 98, 0.74)', shakeU * 0.74);
            }

            const normalW = cardW * 1.045;
            const orbitTime = Math.max(0, secNow - spiralStart * duration);
            for (let i = 0; i < cardCount; i++) {
              const frac = i / cardCount;
              const entryAt = spiralStart + frac * S(1.1);
              if (t < entryAt) continue;

              const spiralP = easeOut(entryAt, entryAt + S(1.35), t);
              const baseAng = frac * tau;
              const orbAng = baseAng + (1 - spiralP) * Math.PI * 2.0 + orbitTime * 0.95;
              const orbR = lerp(740, 228 + (i % 3) * 18, spiralP);
              let x = Math.cos(orbAng) * orbR * 1.18;
              let y = Math.sin(orbAng) * orbR * 0.68;
              let rot = orbAng + Math.PI * 0.5;
              let wNow = lerp(normalW * 0.52, normalW * 0.84, spiralP);
              let scaleX = 1.0;
              let faceImg = cardNormal;
              let a = ease(entryAt, entryAt + S(0.22), t);

              // Sequential gather to exact dead-center (0, 0), rotation = 0 (no offset or perspective tilt)
              const gatherDelay = i * S(0.09);
              const gStart = stackStart + gatherDelay;
              const gEnd = Math.min(stackEnd + S(0.15), gStart + S(0.55));
              if (t >= gStart) {
                const gp = ease(gStart, gEnd, t);
                x = lerp(x, sx, gp);
                y = lerp(y, sy, gp);
                rot = lerp(rot, sRot, gp);
                wNow = lerp(wNow, cardW, gp);
              }

              // Once shaking starts, only draw the top unified flipped stack so the flip reads super crisply
              if (isShaking) {
                if (i !== cardCount - 1) continue;
                // Continuous accelerating card flip (cos wave speeding up from ~1.5Hz to ~5.5Hz)
                const flipPhase = shakeU * shakeU * 14.5 + shakeU * 3.2;
                const flipCos = Math.cos(flipPhase * Math.PI);
                scaleX = Math.max(0.04, Math.abs(flipCos));
                // Flash glimpses of card-bad on alternating half-flips as the omen destabilizes
                faceImg = flipCos < 0 ? cardBad : cardNormal;
                wNow = faceImg === cardBad ? cardW : normalW;
              }

              ctx.save();
              ctx.shadowColor = isShaking ? 'rgba(255, 50, 70, 0.55)' : 'rgba(10, 6, 26, 0.65)';
              ctx.shadowBlur = 18;
              spriteDraw(ctx, faceImg, x, y, wNow, a, rot, 'source-over', scaleX, 1);
              ctx.restore();
            }
          }

          // 4. Explosion flips out card-bad.png -> hold (extended pause before hand arrives)
          if (t >= explodeAt && t < handStart) {
            const flipOut = easeOut(explodeAt, explodeAt + S(0.32), t);
            const settle = easeOut(explodeAt, explodeAt + S(0.45), t);
            const recoil = 1 + (1 - settle) * 0.14;
            const secNow = t * duration;
            const shakeDecay = (1 - ease(explodeAt, explodeAt + S(0.42), t)) * 10;
            const rx = Math.sin(secNow * 52) * shakeDecay;
            const ry = Math.cos(secNow * 46) * shakeDecay;
            // Final flip-open snap revealing card-bad cleanly from edge-on (0.06 -> 1.0)
            const revealScaleX = lerp(0.06, 1.0, flipOut);
            glow(ctx, rx, ry, 280, 'rgba(255, 52, 74, 0.52)', 0.50);
            spriteDraw(ctx, cardBad, rx, ry, cardW * recoil, 1, 0, 'source-over', revealScaleX, 1);
          }

          // Explosion flash & radial flare burst right at explodeAt
          if (t >= explodeAt - S(0.08) && t < explodeEnd + S(0.25)) {
            const ep = clamp((t - (explodeAt - S(0.08))) / (explodeEnd - explodeAt + S(0.33)));
            const burstA = Math.sin(ep * Math.PI);
            glow(ctx, 0, 0, 180 + ep * 520, 'rgba(255, 224, 186, 0.96)', burstA * 0.95);
            glow(ctx, 0, 0, 140 + ep * 380, 'rgba(255, 72, 92, 0.92)', burstA * 0.85);
            spriteDraw(ctx, flareImg, 0, 0, 320 + ep * 680, burstA * 0.96, ep * 0.5, 'screen');
          }

          // 5 & 6. Hand strokes downward with fade-in/fade-out masking card-bad -> card-good along the middle finger.
          // Once the hand passes halfway (t >= starStart), BOTH the camera zoom AND the exact 1:1 8-pointed star
          // cutout begin simultaneously, zooming straight through to the portrait.
          if (t >= handStart) {
            const zoomU = clamp((t - starStart) / (starEnd - starStart));
            const zoom = t < starStart ? 1.0 : Math.pow(1.0 + zoomU * 4.2, 2.55);
            const cardFade = 1 - ease(starEnd - S(0.45), starEnd, t);
            const starCX = cardStarCenterX * cardW;
            const starCY = cardStarCenterY * cardH;

            ctx.save();
            ctx.translate(starCX, starCY);
            ctx.scale(zoom, zoom);
            ctx.translate(-starCX, -starCY);

            // Golden rim glow drawn BEFORE destination-out so the portrait inside stays crisp
            if (t >= starStart) {
              const zu = clamp((t - starStart) / (starEnd - starStart));
              const rimA = pulse(0.0, 0.16, 0.52, 0.85, zu);
              if (rimA > 0.01) {
                glow(ctx, starCX, starCY, 185, 'rgba(255, 222, 145, 0.58)', rimA * 0.45);
              }
            }

            // Card layer: masked bad -> good during hand stroke, solid good afterward
            if (t < handEnd) {
              const hu = clamp((t - handStart) / (handEnd - handStart));
              drawMaskedGoodCard(ctx, cardBad, cardGood, hu);
            } else {
              spriteDraw(ctx, cardGood, 0, 0, cardW, cardFade, 0, 'source-over');
            }

            // Punch out exact 1:1 star cutout once hand has passed halfway
            if (t >= starStart) {
              ctx.save();
              ctx.globalCompositeOperation = 'destination-out';
              traceCardStar(ctx, starCX, starCY, 1.0, cardW, cardH);
              ctx.fillStyle = '#000000';
              ctx.fill();
              ctx.restore();
            }

            // Hand drawn ON TOP of the cutout so the hand never gets punched through while finishing its stroke
            if (t < handEnd) {
              const hu = clamp((t - handStart) / (handEnd - handStart));
              const { x: hx, y: hy, rot: hRot } = handStrokePose(hu);
              const hAlpha = ease(0, 0.22, hu) * (1 - ease(0.78, 1.0, hu));
              ctx.save();
              ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
              ctx.shadowBlur = 22;
              spriteDraw(ctx, handStrokeImg, hx, hy, handDrawW, hAlpha, hRot, 'source-over');
              ctx.restore();
            }

            ctx.restore();
          }

          ctx.restore();

          // Blit offscreen composited stage onto foreground canvas
          fgCtx.clearRect(0, 0, w, h);
          const overallFade = 1 - ease(starEnd - S(0.32), 1.0, t);
          if (overallFade > 0.002) {
            fgCtx.save();
            fgCtx.globalAlpha = overallFade;
            fgCtx.drawImage(stageCanvas, 0, 0);
            fgCtx.restore();
          }

          // Original pure whiteout wash exiting the crystal orb into the card realm
          const orbWhite = pulse(diveStart + S(0.28), diveEnd - S(0.32), diveEnd + S(0.05), spiralStart + S(0.18), t);
          if (orbWhite > 0.005) {
            wash(fgCtx, w, h, '#ffffff', orbWhite, 'source-over');
          }

          // Crisp flash frame right at explosion swap
          const expFlash = pulse(explodeAt - S(0.06), explodeAt + S(0.02), explodeAt + S(0.07), explodeAt + S(0.22), t);
          if (expFlash > 0.005) {
            wash(fgCtx, w, h, '#fff0e6', expFlash * 0.72, 'screen');
          }
        }
      };
    })(),

    // 15. ONMYOJI — White "令" -> fast hand left->bottom-right rotating +20deg + ultra-fast half-size talisman slam -> shake ->
    // 2nd hand sweeps right->left rotating +20deg->0deg scattering orbiting talismans immediately -> pause ->
    // talismans orbit back converging to one point -> top-left hand close-up -> pull back to portrait! (Silent for now)
    onmyoji: (() => {
      const pauseBoost = 0.55; // lengthen wait before 2nd hand enters while keeping SFX at original seconds
      const duration = 6.2 + pauseBoost;
      const handStart = 0.806 / duration;
      const handInEnd = 1.054 / duration;
      const stampStart = handStart;
      const stampHit = 0.98 / duration; // talisman drops even faster than the hand
      const intro1Cue = Math.max(0, (0.98 - 0.5) / duration); // 0.5s earlier
      const intro2Cue = 1.674 / duration; // keep original 1.67s timing
      const sealSize = 118; // half size
      const sealRot = -0.02;

      const sweepStart = (1.674 + pauseBoost) / duration;
      const sweepEnd = (2.418 + pauseBoost) / duration;
      const scatterStart = sweepStart; // start scattering right as hand moves left
      const scatterDur = 1.116 / duration;
      const scatterEnd = scatterStart + scatterDur;

      const convergeStart = (3.472 + pauseBoost) / duration; // longer pause before talismans orbit back
      const convergeEnd = (4.464 + pauseBoost) / duration;
      const intro3Cue = Math.max(0, convergeStart - 1.7 / duration); // 1.7s before talismans converge
      const handHoldEnd = (4.836 + pauseBoost) / duration;
      let whiteLingCanvas = null;

      function getWhiteLing(img) {
        if (!img?.naturalWidth) return null;
        if (whiteLingCanvas) return whiteLingCanvas;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, c.width, c.height);
        whiteLingCanvas = c;
        return c;
      }

      return {
        duration,
        reveal: [convergeEnd - 0.02, convergeEnd + 0.04],
        pose: [convergeEnd, 0.94],
        bgFade: [handHoldEnd + 0.06, 0.99],
        cues: [null, null],
        preloadSfx: true,
        extraSfx: [
          [intro1Cue, SFX + 'Onmyoji-intro-1.mp3', 0.44],
          [intro2Cue, SFX + 'mage-intro-2.mp3', 0.42],
          [scatterStart, SFX + 'Onmyoji-intro-2.mp3', 0.44, 0, convergeStart],
          [intro3Cue, SFX + 'Onmyoji-intro-3.mp3', 0.44]
        ],
        assets: {
          hand: FX + 'onmyoji/Onmyoji-hand.png',
          ling: FX + 'onmyoji/Onmyoji-2.png',
          paper: FX + 'onmyoji/talisman-card.png'
        },
        camera(t) {
          // Heavy impact shake right when the talisman lands at stampHit
          const stampAfter = t - stampHit;
          const shakeEnv = stampAfter >= 0 && stampAfter < 0.08
            ? Math.pow(1 - stampAfter / 0.08, 1.5)
            : 0;
          const sx = Math.sin(stampAfter * 600) * 0.026 * shakeEnv;
          const sy = Math.cos(stampAfter * 670) * 0.028 * shakeEnv;
          const sr = Math.sin(stampAfter * 450) * 0.022 * shakeEnv;

          if (t < handHoldEnd) {
            return { x: 0.295 + sx, y: 0.18 + sy, zoom: 2.85, rot: -0.022 + sr, black: t < convergeEnd ? 1.0 : lerp(1.0, 0.55, ease(convergeEnd, handHoldEnd, t)) };
          }
          const back = ease(handHoldEnd, 0.98, t);
          return {
            x: lerp(0.295, 0.50, back) + sx,
            y: lerp(0.18, 0.50, back) + sy,
            zoom: lerp(2.85, 1.0, back),
            rot: lerp(-0.022, 0.0, back) + sr,
            black: lerp(0.55, 0.0, ease(handHoldEnd, 0.92, t))
          };
        },
        wash(t) {
          if (t < stampHit) return null;
          const u = (t - stampHit) / 0.036;
          if (u >= 1) return null;
          return ['#ffdfa8', (1 - u) * 0.34, 'screen'];
        },
        paint({ ctx, t, sprite, project }) {
          const handImg = sprite('hand');
          const lingImg = sprite('ling');
          const paperImg = sprite('paper');

          // 1. White calligraphy "令" (Onmyoji-2.png) appears FIRST and lingers before hand dashes
          if (t < stampHit + 0.05) {
            const whiteLing = getWhiteLing(lingImg);
            if (whiteLing) {
              const lingA = pulse(0.0, 0.03, stampStart + 0.015, stampHit + 0.04, t);
              const lingP = easeOut(0.0, 0.05, t);
              const lingW = lerp(340, 260, lingP);
              const lingH = lingW * whiteLing.height / whiteLing.width;
              glow(ctx, 0, 0, 230, 'rgba(255, 240, 210, 0.34)', lingA * 0.72);
              ctx.save();
              ctx.globalAlpha *= lingA * 0.96;
              ctx.shadowColor = 'rgba(255, 244, 220, 0.85)';
              ctx.shadowBlur = 18;
              ctx.drawImage(whiteLing, -lingW / 2, -lingH / 2, lingW, lingH);
              ctx.restore();
            }
          }

          // 2. Center talisman slams down ULTRA-FAST to HALF size (118) — drawn UNDER the hand
          if (t >= stampStart && t < scatterStart) {
            const slamP = clamp((t - stampStart) / (stampHit - stampStart));
            const slamEase = 1 - Math.pow(1 - slamP, 4.4);
            const mainW = lerp(420, sealSize, slamEase);
            const mainAlpha = ease(stampStart, stampStart + 0.006, t);
            const mainRot = lerp(-0.18, sealRot, slamEase);
            const impactScale = t >= stampHit && t < stampHit + 0.032
              ? 1 - Math.sin(((t - stampHit) / 0.032) * Math.PI) * 0.08
              : 1;

            glow(ctx, 0, 0, 160, 'rgba(240, 112, 72, 0.38)', mainAlpha * 0.62);
            spriteDraw(ctx, paperImg, 0, 0, mainW * impactScale, mainAlpha, mainRot, 'source-over');
          }

          // 3. Right as hand starts moving left: 14 stacked identical talismans spread & ORBIT outward in the OPPOSITE direction (drawn UNDER the hand)
          if (t >= scatterStart && t < scatterEnd) {
            const u = clamp((t - scatterStart) / scatterDur);
            const count = 14;
            for (let i = 0; i < count; i++) {
              const s1 = seed(i * 3 + 1);
              const s2 = seed(i * 3 + 2);
              const s3 = seed(i * 3 + 3);
              const p = clamp((u - s1 * 0.12) / 0.88);
              const baseTheta = (i / count) * tau;
              const theta = baseTheta - Math.pow(p, 0.86) * (3.6 + s2 * 1.4); // opposite orbit direction
              const radial = Math.pow(p, 1.32) * (1080 + s3 * 280);
              const x = Math.cos(theta) * radial * 1.18;
              const y = Math.sin(theta) * radial * 0.78;
              const w = lerp(sealSize, 240 + s2 * 110, Math.pow(p, 1.3));
              const rot = sealRot - p * (Math.abs(theta) * 0.55 + (i % 2 ? 2.4 : -2.4));
              spriteDraw(ctx, paperImg, x, y, w, 1.0, rot, 'source-over', 1, 1);
            }
          }

          // 4. After longer pause: all 14 talismans ORBIT back in, converging onto the floating talisman above the raised hand ([0.295, 0.125])
          if (t >= convergeStart && t < convergeEnd + 0.03) {
            const u = clamp((t - convergeStart) / (convergeEnd - convergeStart));
            const [targetX, targetY] = project(0.295, 0.125);
            const count = 14;
            for (let i = 0; i < count; i++) {
              const s1 = seed(i * 3 + 1);
              const s2 = seed(i * 3 + 2);
              const s3 = seed(i * 3 + 3);
              const baseAng = (i / count) * tau + s1 * 0.3;
              const p = ease(0, 1, u);
              const startR = 960 + s3 * 260;
              const r = lerp(startR, 0, Math.pow(p, 0.85));
              const orbitSpin = (1 - p) * (Math.PI * 1.45 + s2 * 0.6);
              const ang = baseAng + orbitSpin;
              const x = targetX + Math.cos(ang) * r * 1.18;
              const y = targetY + Math.sin(ang) * r * 0.78;
              const w = lerp(220 + s2 * 70, 32, p);
              const alpha = t < convergeEnd ? 1.0 : (1 - ease(convergeEnd, convergeEnd + 0.03, t));
              const rot = ang * 0.75 * (1 - p);
              spriteDraw(ctx, paperImg, x, y, w, alpha, rot, 'source-over', 1, 1);
            }

            if (u > 0.72) {
              const glowA = ease(0.72, 1.0, u) * (1 - ease(convergeEnd, convergeEnd + 0.03, t));
              glow(ctx, targetX, targetY, 220, 'rgba(255, 214, 138, 0.72)', glowA * 0.85);
            }
          }

          // 5. HANDS drawn LAST so they stay ON TOP of all talismans!
          // First hand: fast dash from left to bottom-right, rotating RIGHT 90° (0 → +π/2)
          if (t >= handStart && t < 0.23) {
            const slideP = 1 - Math.pow(1 - clamp((t - handStart) / (handInEnd - handStart)), 3.6);
            const handA = ease(handStart, handStart + 0.008, t) * (1 - ease(0.185, 0.225, t));
            const hx = lerp(-580, 290, slideP);
            const hy = lerp(220, 195, slideP);
            const hRot = lerp(0.0, 50 * Math.PI / 180, slideP); // rotate right 50°
            spriteDraw(ctx, handImg, hx, hy, 420, handA, hRot, 'source-over', 1, 1);
          }

          // Second hand: sweeps from RIGHT to LEFT, rotating from +90° (+π/2) back to 0°
          if (t >= sweepStart && t < sweepEnd + 0.05) {
            const sp = easeOut(sweepStart, sweepEnd, t);
            const sweepA = ease(sweepStart, sweepStart + 0.02, t) * (1 - ease(sweepEnd - 0.01, sweepEnd + 0.04, t));
            const hx = lerp(690, -340, sp);
            const hy = lerp(175, 110, sp);
            const hRot = lerp(Math.PI / 2, 0.0, sp); // +90° → 0°
            spriteDraw(ctx, handImg, hx, hy, 430, sweepA, hRot, 'source-over', 1, 1);
          }
        }
      };
    })()
  };

  function camera(track, t) {
    if (typeof track === 'function') return track(t);
    const last = track.at(-1);
    if (t >= last[0]) return { x: last[1], y: last[2], zoom: last[3], rot: last[4], black: last[5] };
    const end = track.findIndex((frame) => frame[0] > t);
    const a = track[end - 1], b = track[end], p = ease(a[0], b[0], t);
    return {
      x: lerp(a[1], b[1], p),
      y: lerp(a[2], b[2], p),
      zoom: lerp(a[3], b[3], p),
      rot: lerp(a[4], b[4], p),
      black: lerp(a[5], b[5], p)
    };
  }

  function renderBg(scene, ctx, w, h, t, project, sprite, accent) {
    local(ctx, w, h, () => {
      ctx.globalAlpha = 1 - ease(0.79, 0.98, t);
      const unit = Math.min(w, h) / 720;
      scene.paintBg({
        ctx, t, sprite, accent,
        project: (u, v) => {
          const [x, y] = project(u, v);
          return [(x - 0.5) * w / unit, (y - 0.5) * h / unit];
        }
      });
    });
  }

  function render(scene, ctx, w, h, t, project, sprite, accent) {
    ctx.clearRect(0, 0, w, h);
    const washSpec = scene.wash ? scene.wash(t) : null;
    const isOpaqueWhiteout = washSpec && washSpec[2] === 'source-over';
    if (washSpec && !isOpaqueWhiteout) {
      wash(ctx, w, h, washSpec[0], washSpec[1], washSpec[2] || 'screen');
    }
    local(ctx, w, h, () => {
      ctx.globalAlpha = 1 - ease(0.79, 0.98, t);
      const unit = Math.min(w, h) / 720;
      scene.paint({
        ctx, t, sprite, accent,
        project: (u, v) => {
          const [x, y] = project(u, v);
          return [(x - 0.5) * w / unit, (y - 0.5) * h / unit];
        }
      });
    });
    if (isOpaqueWhiteout) {
      wash(ctx, w, h, washSpec[0], washSpec[1], 'source-over');
    }
  }

  // Reusable idle 密劍・燕返 sequence: black stage -> samurai-eye.png closed -> open (+1.0s) -> exit -> 4 swallow cuts.
  function drawSamuraiSwallowSequence(ctx, sec, eyeImg, timings) {
    const T = timings;
    // Solid black backdrop behind eye cut-in & 4 swallow cuts
    const blackStage = ease(T.fadeToBlackStart, T.fadeToBlackEnd, sec) * (1 - ease(T.fadeOutStart, T.fadeOutEnd, sec));
    if (blackStage > 0.002) {
      ctx.save();
      ctx.fillStyle = `rgba(0,0,0,${blackStage.toFixed(3)})`;
      ctx.fillRect(-1600, -1000, 3200, 2000);
      ctx.restore();
    }

    drawSamuraiSpeedLines(ctx, (sec - (T.eyeOpenAt - 0.04)) * 1000, 360, 0.72);
    drawSamuraiSpeedLines(ctx, (sec - (T.swallowStartAt - 0.02)) * 1000, 420, 0.95);

    if (eyeImg?.naturalWidth && sec >= T.eyeIntroAt - 0.08 && sec <= T.eyeExitEnd + 0.05) {
      const enter = easeOut(T.eyeIntroAt - 0.06, T.eyeIntroAt + 0.10, sec);
      const exit = ease(T.eyeExitEnd - 0.14, T.eyeExitEnd, sec);
      const alpha = clamp(enter * (1 - exit));
      if (alpha > 0.005) {
        const srcW = eyeImg.naturalWidth;
        const halfH = Math.floor(eyeImg.naturalHeight / 2);
        const stripW = 780;
        const stripH = stripW * (halfH / srcW);
        const isOpen = sec >= T.eyeOpenAt;
        const slideX = (-1 + enter) * 70 + exit * 55;
        const scl = 1.02 - 0.02 * enter + exit * 0.015;

        ctx.save();
        ctx.translate(slideX, 0);
        ctx.rotate(-0.035);
        ctx.scale(scl, scl);
        ctx.globalAlpha *= alpha;

        glow(ctx, 0, 0, stripW * 0.45, isOpen ? 'rgba(62, 199, 255, 0.48)' : 'rgba(56, 132, 205, 0.22)', 1);
        ctx.drawImage(eyeImg, 0, isOpen ? halfH : 0, srcW, halfH, -stripW / 2, -stripH / 2, stripW, stripH);

        ctx.strokeStyle = isOpen ? 'rgba(130, 224, 255, 0.65)' : 'rgba(220, 196, 140, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-stripW / 2, -stripH / 2);
        ctx.lineTo(stripW / 2, -stripH / 2);
        ctx.moveTo(-stripW / 2, stripH / 2);
        ctx.lineTo(stripW / 2, stripH / 2);
        ctx.stroke();

        const fMs = (sec - T.eyeOpenAt) * 1000;
        if (fMs >= 0 && fMs < 180) {
          const flash = Math.pow(1 - fMs / 180, 2);
          glow(ctx, 0, 0, stripW * 0.38, `rgba(220, 245, 255, ${(0.95 * flash).toFixed(3)})`, 0.9);
          const sweepX = (-1 + clamp(fMs / 110) * 2.0) * (stripW * 0.6);
          const sweepA = fMs <= 110 ? Math.sin(Math.PI * fMs / 110) : 0;
          if (sweepA > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const sg = ctx.createLinearGradient(sweepX - 80, 0, sweepX + 80, 0);
            sg.addColorStop(0, 'rgba(140,225,255,0)');
            sg.addColorStop(0.5, `rgba(240,252,255,${(sweepA * 0.85).toFixed(3)})`);
            sg.addColorStop(1, 'rgba(140,225,255,0)');
            ctx.fillStyle = sg;
            ctx.fillRect(-stripW / 2, -stripH / 2, stripW, stripH);
            ctx.restore();
          }
        }
        ctx.restore();
      }
    }

    // 4 rapid 密劍・燕返 cuts AFTER samurai-eye.png vanishes
    for (let i = 0; i < 4; i++) {
      const hitSec = T.swallowStartAt + i * T.swallowInterval;
      const ms = (sec - (hitSec - 0.018)) * 1000;
      if (ms < 0 || ms > 340) continue;
      const isFinal = i === 3;
      const alpha = Math.pow(1 - clamp((ms - 42) / (isFinal ? 265 : 210)), 2);
      const width = (isFinal ? 12 : 7) * (isFinal ? 1.15 : 1);
      const angle = T.swallowAngles[i];
      const y = T.swallowOffsetY[i] * 2.2;
      drawSamuraiBlade(ctx, 0, y, angle, isFinal ? 980 : 880, width, alpha, easeOut(0, 32, ms), i + 15);
      drawSamuraiSparks(ctx, 0, y, (sec - hitSec) * 1000, i + 17, isFinal ? 30 : 20, isFinal ? 1.25 : 0.95, angle);
    }
  }

  window.AbyssRosterEntrances = { scenes, camera, render, renderBg, ease, warriorLift, warriorImpact, assassinCuts, bardRipples, sageMath, drawSamuraiBlade, drawSamuraiSparks, drawSamuraiSwallowSequence };
})();

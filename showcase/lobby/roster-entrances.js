/* Dungeon Abyss 2.0 — 15-Class Cinematic FX Roster Entrances.
   All scenes prioritize painterly transparent FX sprites (public/assets/combat-fx/)
   and cohesive camera beats over primitive vector shapes. */
(() => {
  'use strict';

  const tau = Math.PI * 2;
  const samuraiDuration = 4.55;
  const samuraiDrawBeat = 1 / samuraiDuration;
  const FX = '../../public/assets/combat-fx/';
  const SFX = '../../public/assets/sound/sfx/';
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

  // Samurai beat-synced entrance: closed-eyes sheathed portrait -> pure white flash on audio beat -> cut to unsheathed portrait.
  function drawSamuraiBeatCut(ctx, t, sheathed, flareImg, soulImg, slashImg, project) {
    // Keep the ready pose visible until the blade reveal is hidden by whiteout.
    if (sheathed?.naturalWidth && t < samuraiDrawBeat) {
      const introA = ease(0, 0.055, t);
      const [tlx, tly] = project(0, 0);
      const [brx, bry] = project(1, 1);
      const w = brx - tlx;
      const h = bry - tly;
      const cx = (tlx + brx) * 0.5;
      const cy = (tly + bry) * 0.5;

      // Subtle gathering blue spirit tension behind the sheathed blade
      const tension = ease(0.045, 0.195, t);
      spriteDraw(ctx, soulImg, cx, cy - h * 0.08, w * (0.55 + tension * 0.25), introA * tension * 0.42, t * 1.1, 'screen');

      ctx.save();
      ctx.globalAlpha *= introA;
      ctx.drawImage(sheathed, tlx, tly, w, h);
      ctx.restore();

      // Pre-flash gleam right on the hilt/scabbard throat before the beat drops
      const preGlint = pulse(0.13, 0.18, 0.20, samuraiDrawBeat, t);
      if (preGlint > 0) {
        const [gx, gy] = project(0.47, 0.34);
        spriteDraw(ctx, flareImg, gx, gy, 180 + preGlint * 220, preGlint * 0.92, 0.15, 'screen');
      }
    }

    // The cut reveals the original drawing as the whiteout falls away.
    const slashA = pulse(samuraiDrawBeat, 0.29, 0.39, 0.61, t);
    if (slashA > 0) {
      const expand = easeOut(samuraiDrawBeat, 0.60, t);
      spriteDraw(ctx, soulImg, 0, -24, 340 + expand * 280, slashA * 0.72, t * 2.2, 'screen');
      spriteDraw(ctx, slashImg, 0, -14, 540 + expand * 340, slashA * 0.96, -Math.PI * 0.44, 'screen');
      spriteDraw(ctx, flareImg, 0, -24, 300 + expand * 220, slashA * 0.88, 0, 'screen');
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
          black = lerp(0.34, 0.14, ease(0, 1.426, s));
        } else if (s < 2.507) {
          const p = ease(1.426, 2.507, s);
          zoom = lerp(1.0, 1.16, p);
          oy = lerp(0, 0.07, p);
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
      paint({ ctx, t, project, sprite }) {
        const s = t * mageDuration;
        // 1. Tilted perspective arcane summoning ring on the floor (fixed full-body framing)
        const ringImg = sprite('ring');
        const ringAlpha = pulse(0.0, 0.368, 1.196, 2.024, s);
        if (ringImg?.naturalWidth && ringAlpha > 0) {
          const [fx, fy] = project(0.50, 0.89);
          const ringScale = 0.38 + 0.62 * easeOut(0.0, 0.644, s);
          const rw = 340 * ringScale;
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

    // 9. GLADIATOR — Redesigned! Visceral self-cut blood-oath declaration erupting into ruby embers!
    gladiator: {
      duration: 3.95, reveal: [0.08, 0.25], pose: [0.22, 0.72], cues: [0.18, 0.42],
      assets: {
        oath: FX + 'gladiator/blood-oath-burst.png',
        blood: FX + 'common/blood-energy-stream.png',
        spark: FX + 'common/impact-spark.png'
      },
      camera: [
        [0.0, 0.48, 0.36, 2.95, 0.03, 1.0],
        [0.29, 0.48, 0.33, 2.55, 0.015, 0.76],
        [0.44, 0.50, 0.40, 2.02, -0.045, 0.42],
        [0.78, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, project, sprite }) {
        const [x, y] = project(0.50, 0.34);
        const burst = easeOut(0.29, 0.56, t);
        const oathA = pulse(0.28, 0.35, 0.52, 0.72, t);
        spriteDraw(ctx, sprite('oath'), x, y, 210 + burst * 520, oathA * 0.98, -0.18 + burst * 0.12, 'screen');
        spriteDraw(ctx, sprite('blood'), x, y, 260 + burst * 380, oathA * 0.78, 0.3 + t * 0.4, 'screen');
        spriteDraw(ctx, sprite('spark'), x, y, 180 + burst * 280, pulse(0.29, 0.34, 0.42, 0.58, t) * 0.85, 0, 'screen');
      },
      wash: (t) => ['#7a0d1e', pulse(0.30, 0.36, 0.41, 0.55, t) * 0.46]
    },

    // 10. STARGAZER — Redesigned! Counter-rotating brass astrolabe & galaxy aperture reveal!
    stargazer: {
      duration: 4.25, reveal: [0.28, 0.60], pose: [0.46, 0.78], cues: [0.14, 0.46],
      assets: {
        astrolabe: FX + 'stargazer/astrolabe-ring.png',
        galaxy: FX + 'stargazer/星系.png',
        constellation: FX + 'stargazer/星座.png',
        scope: FX + 'stargazer/瞄準鏡.png'
      },
      camera: [
        [0.0, 0.50, 0.12, 3.35, 0.0, 1.0],
        [0.44, 0.50, 0.125, 2.95, 0.0, 0.62],
        [0.64, 0.51, 0.28, 1.85, 0.0, 0.20],
        [0.82, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite }) {
        const a = pulse(0.04, 0.24, 0.54, 0.78, t);
        const expand = easeOut(0.05, 0.62, t);
        spriteDraw(ctx, sprite('galaxy'), 0, -10, 340 + expand * 340, a * 0.86, t * 0.38, 'screen');
        spriteDraw(ctx, sprite('constellation'), 0, -10, 320 + expand * 280, a * 0.68, -t * 0.26, 'screen');
        spriteDraw(ctx, sprite('astrolabe'), 0, -10, 290 + expand * 360, a * 0.96, t * 0.42, 'screen');
        spriteDraw(ctx, sprite('scope'), 0, -10, 240 + expand * 220, pulse(0.18, 0.32, 0.44, 0.58, t) * 0.45, -t * 0.2, 'screen');
      }
    },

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

    // 12. SAMURAI — Closed-eyes sheathed portrait -> beat-synced blinding white flash -> cut to unsheathed blazing-blue portrait!
    samurai: {
      duration: samuraiDuration, reveal: [samuraiDrawBeat, samuraiDrawBeat + 0.008],
      pose: [0.24, 0.61], cues: [0, 0], preloadSfx: true,
      assets: {
        closed: '../../public/assets/characters/roster-rigs/samurai-sheathed.webp?v=4',
        flare: FX + 'warrior/sword-glint-flare.png',
        soul: FX + 'samurai/soul/samurai_soul_active-512.webp',
        slash: FX + 'common/frost-slash.png'
      },
      camera: [
        [0.0, 0.52, 0.34, 1.85, 0.0, 0.88],
        [0.20, 0.52, 0.31, 2.08, 0.0, 0.76],
        [0.32, 0.52, 0.36, 1.65, 0.0, 0.32],
        [0.82, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite, project }) {
        drawSamuraiBeatCut(ctx, t, sprite('closed'), sprite('flare'), sprite('soul'), sprite('slash'), project);
      },
      wash: (t) => ['#ffffff', pulse(0.18, 0.20, 0.25, 0.38, t), 'source-over']
    },


    // Sage: charge & snap hand pinned at exact curve origin -> golden equation curves burst from fingertip
    // (sage_snap + sage_func + sage_cal together) -> earlier silhouette -> sweep1 -> sweep2 (<0.1s gap).
    sage: {
      duration: sageEntranceDuration,
      reveal: [0.41, 0.46],
      pose: [0.68, 0.86],
      bgFade: [0.68, 0.88],
      cues: [sageCurvesStart, sageCurvesStart],
      extraSfx: [[sageCurvesStart, '../../public/assets/sound/sfx/sage_snap.mp3', 0.44]],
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
      const duration = 15.35;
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

      const handStart   = S(11.00); // 1.45s EXTRA-LONG pause on card-bad before hand arrives
      const handEnd     = S(12.65); // 1.65s smooth hand stroke with fade-in/fade-out

      const starStart   = S(13.45); // 0.80s pause holding blessed card-good
      const starEnd     = S(15.25); // 1.80s continuous zoom through locked 8-pointed star portal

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

          // 5. augur3.png hand strokes downward with smooth fade-in and fade-out,
          // masking card-bad -> card-good strictly along the middle finger.
          if (t >= handStart && t < handEnd) {
            const hu = clamp((t - handStart) / (handEnd - handStart));
            drawMaskedGoodCard(ctx, cardBad, cardGood, hu);

            const { x: hx, y: hy, rot: hRot } = handStrokePose(hu);
            const hAlpha = ease(0, 0.22, hu) * (1 - ease(0.78, 1.0, hu));
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
            ctx.shadowBlur = 22;
            spriteDraw(ctx, handStrokeImg, hx, hy, handDrawW, hAlpha, hRot, 'source-over');
            ctx.restore();
          }

          // 6. Pause on card-good, then zoom straight through the EXACT pixel-locked 8-pointed star cutout
          if (t >= handEnd) {
            const zu = clamp((t - starStart) / (starEnd - starStart));
            // Pure camera zoom with star mask locked 1:1 to card-good (zero drift / misalignment)
            const zoom = t < starStart ? 1.0 : Math.pow(1.0 + zu * 3.8, 2.7);
            const cardFade = 1 - ease(starEnd - S(0.45), starEnd, t);
            const starCX = cardStarCenterX * cardW;
            const starCY = cardStarCenterY * cardH;

            ctx.save();
            ctx.translate(starCX, starCY);
            ctx.scale(zoom, zoom);
            ctx.translate(-starCX, -starCY);

            if (t >= handEnd && t < starStart) {
              glow(ctx, starCX, starCY, 220, 'rgba(110, 240, 165, 0.40)', 0.5);
            }
            spriteDraw(ctx, cardGood, 0, 0, cardW, cardFade, 0, 'source-over');

            if (t >= starStart) {
              // Golden rim glow drawn BEFORE destination-out so the portrait inside stays crisp
              const rimA = pulse(0.0, 0.16, 0.52, 0.85, zu);
              if (rimA > 0.01) {
                glow(ctx, starCX, starCY, 185, 'rgba(255, 222, 145, 0.58)', rimA * 0.45);
              }
              ctx.save();
              ctx.globalCompositeOperation = 'destination-out';
              // Strictly scale = 1.0 so the cutout NEVER drifts off card-good.png's printed 8-pointed star
              traceCardStar(ctx, starCX, starCY, 1.0, cardW, cardH);
              ctx.fillStyle = '#000000';
              ctx.fill();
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
          [intro2Cue, SFX + 'Onmyoji-intro-2.mp3', 0.44],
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

  window.AbyssRosterEntrances = { scenes, camera, render, ease, warriorLift, warriorImpact, assassinCuts, bardRipples, sageMath };
})();

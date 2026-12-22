/* Dungeon Abyss 2.0 — 15-Class Cinematic FX Roster Entrances.
   All scenes prioritize painterly transparent FX sprites (public/assets/combat-fx/)
   and cohesive camera beats over primitive vector shapes. */
(() => {
  'use strict';

  const tau = Math.PI * 2;
  const samuraiDuration = 4.55;
  const samuraiDrawBeat = 1 / samuraiDuration;
  const FX = '../../public/assets/combat-fx/';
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
  const mageDuration = 4.15;
  const mageBlast = 0.8 / mageDuration;
  const archerRelease = 0.40;
  const assassinDash = [0.295, 0.325];
  const assassinTrailEnd = 0.380;
  const assassinFirstCut = assassinTrailEnd + 0.063;
  const assassinSecondCut = assassinFirstCut + 0.035;
  const assassinCutSpan = 0.225;
  const assassinReturn = assassinFirstCut + assassinCutSpan;
  const bardStrum = 0.26;
  const sageSnap = 0.32;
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

    // Mage: the score starts immediately and the centered core bursts at 0.8 s.
    mage: {
      duration: mageDuration, reveal: [0, 0.10], cues: [0, null], preloadSfx: true,
      assets: { core: FX + 'mage/arcane-core.png', burst: FX + 'mage/arcane-beam-burst.png' },
      orbMask: (t) => mageOrbCenters.map(([x, y]) => [x, y, 0.072, 0.058, 1 - ease(0.43, 0.63, t)]),
      camera: [
        [0, 0.50, 0.265, 1.93, 0, 0.72],
        [mageBlast, 0.50, 0.265, 2.19, 0, 0.48],
        [0.33, 0.50, 0.33, 1.68, 0, 0.23],
        [0.58, 0.50, 0.46, 1.13, 0, 0.08],
        [0.81, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        const [x, y] = project(0.50, 0.265);
        const charge = easeOut(0.015, mageBlast - 0.026, t);
        const collapse = ease(mageBlast - 0.026, mageBlast, t);
        const coreWidth = lerp(26 + charge * 145, 42, collapse);
        spriteDraw(ctx, sprite('core'), x, y, coreWidth,
          ease(0.012, 0.08, t) * (1 - ease(mageBlast, mageBlast + 0.01, t)), t * 3.5, 'screen');

        const blast = easeOut(mageBlast, 0.43, t);
        const blastAlpha = pulse(mageBlast, mageBlast + 0.017, 0.30, 0.53, t);
        spriteDraw(ctx, sprite('burst'), x, y, 190 + blast * 1010, blastAlpha, t * 0.55, 'screen');
      },
      wash: (t) => ['#ddc5ff', pulse(mageBlast, mageBlast + 0.016, 0.245, 0.36, t) * 0.67]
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
      afterimage: [0.295, 0.376],
      assets: { slash: FX + 'assassin/fatal-slash.png', trail: FX + 'assassin/shadow-step.png' },
      camera: [
        [0, 0.553, 0.124, 4.55, 0, 0.8],
        [0.29, 0.551, 0.122, 4.35, 0, 0.72],
        [0.45, 0.52, 0.31, 2.25, 0, 0.52],
        [0.73, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        const streak = pulse(0.295, 0.317, 0.340, assassinTrailEnd, t);
        if (streak > 0) {
          const [x, y] = project(0.55, 0.23);
          const [left] = project(0, 0);
          const [right] = project(1, 0);
          const width = right - left;
          const travel = easeOut(0.295, 0.376, t);
          spriteDraw(ctx, sprite('trail'), x + width * (0.06 + travel * 0.22), y,
            width * (0.60 + travel * 0.17), streak * 0.86, -0.07, 'screen', 1, 0.47);
        }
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

    // Alchemist: follow the hand flask down to the belt, with bubbles only.
    alchemist: {
      duration: 3.6, reveal: [0.01, 0.15], cues: [0.12, 0.49],
      assets: { bubble: FX + 'alchemist/vapor-bubble.png' },
      camera: [
        [0, 0.713, 0.224, 3.15, 0, 0.68],
        [0.21, 0.706, 0.248, 2.88, 0, 0.53],
        [0.49, 0.612, 0.50, 2.43, 0, 0.28],
        [0.78, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, project, sprite }) {
        for (let i = 0; i < 8; i++) {
          const p = (t - 0.035 - i * 0.045) / 0.27;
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

    // 11. DREAMWEAVER — Iridescent painterly butterflies parting mystical indigo-violet dream mist!
    dreamweaver: {
      duration: 4.35, reveal: [0.28, 0.66], pose: [0.46, 0.74], cues: [0.16, 0.50],
      assets: {
        butterfly: FX + 'dreamweaver/dream-butterfly.png'
      },
      camera: [
        [0.0, 0.49, 0.30, 2.25, -0.02, 0.98],
        [0.40, 0.50, 0.29, 2.38, -0.012, 0.80],
        [0.62, 0.49, 0.40, 1.60, 0.0, 0.36],
        [0.80, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite }) {
        const mistA = pulse(0.02, 0.24, 0.62, 0.88, t);
        glow(ctx, -120, 20, 390, 'rgba(62, 42, 148, 0.78)', mistA * 0.85);
        glow(ctx, 180, -70, 310, 'rgba(32, 86, 168, 0.68)', mistA * 0.75);
        glow(ctx, 0, 120, 340, 'rgba(138, 92, 210, 0.45)', mistA * 0.65);

        const bf = sprite('butterfly');
        for (let i = 0; i < 16; i++) {
          const p = clamp((t - seed(i) * 0.26) * 1.62);
          if (p <= 0 || p >= 1) continue;
          const angle = i * 2.15 + p * 4.2;
          const r = (0.28 + seed(i) * 0.95) * lerp(395, 58, p);
          const x = Math.cos(angle) * r + lerp(-75, 55, p);
          const y = Math.sin(angle) * r * 0.66 + lerp(165, -135, p);
          const flap = 0.28 + 0.72 * Math.abs(Math.sin(t * (28 + (i % 4) * 6) + i));
          const sz = (52 + seed(i + 4) * 92) * (0.7 + 0.5 * (1 - p));
          spriteDraw(ctx, bf, x, y, sz, Math.sin(p * Math.PI) * 0.95,
            Math.sin(angle) * 0.55, 'screen', (i % 2 ? -1 : 1) * flap, 1);
        }
      }
    },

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


    // Sage: snap in close-up, then local equations blossom from the fingertips.
    sage: {
      duration: 4.45, reveal: [0.57, 0.77], pose: [0.59, 0.82],
      cues: [sageSnap, 0.53], preloadSfx: true,
      assets: {
        hand: FX + 'sage/sage-snap-1.png',
        snap: FX + 'sage/sage-snap-2.png',
        flare: FX + 'warrior/sword-glint-flare.png'
      },
      camera: [
        [0, 0.35, 0.28, 2.85, 0, 0.85],
        [0.54, 0.43, 0.26, 2.22, 0, 0.43],
        [0.79, 0.50, 0.50, 1, 0, 0]
      ],
      paint({ ctx, t, sprite, project }) {
        const hand = sprite(t < sageSnap ? 'hand' : 'snap');
        const width = 478 + ease(0.06, sageSnap, t) * 45;
        const y = 92 - pulse(sageSnap, 0.335, 0.35, 0.46, t) * 18;
        spriteDraw(ctx, hand, 0, y, width, pulse(0.03, 0.14, 0.49, 0.65, t));
        if (t < sageSnap || !hand?.naturalWidth) return;

        const height = width * hand.naturalHeight / hand.naturalWidth;
        const [px, py] = project(0.347, 0.157);
        const toPortrait = ease(0.52, 0.70, t);
        const x = lerp(-width * 0.13, px, toPortrait);
        const tipY = lerp(y - height * 0.24, py, toPortrait);
        spriteDraw(ctx, sprite('flare'), x, tipY, 150, pulse(sageSnap, 0.34, 0.36, 0.44, t), 0, 'screen');
        sageMath(ctx, x, tipY, (t - sageSnap) / 0.45, 121);
      }
    },

    // 14. AUGUR — Cupped hands & crystal orb bloom into FULL-SCREEN WHITEOUT; portrait enters ONLY AFTER white light completely engulfs the screen!
    augur: {
      duration: 4.45, reveal: [0.55, 0.59], pose: [0.58, 0.84], cues: [0.14, 0.50],
      assets: {
        hands: FX + 'augur/augur2.png',
        orb: FX + 'augur/crystal-orb-fx.png',
        flare: FX + 'warrior/sword-glint-flare.png'
      },
      camera: [
        [0.0, 0.507, 0.34, 2.85, 0.0, 1.0],
        [0.48, 0.507, 0.335, 2.30, 0.0, 0.65],
        [0.64, 0.507, 0.40, 1.48, 0.0, 0.22],
        [0.82, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite }) {
        const openA = pulse(0.03, 0.16, 0.48, 0.56, t);
        if (openA > 0.01) {
          // Cupped hands cradling the luminous crystal orb anchored to the bottom frame edge
          const drift = ease(0.04, 0.52, t);
          spriteDraw(ctx, sprite('hands'), 0, lerp(238, 198, drift), 455 + drift * 35, openA * 0.96);
          spriteDraw(ctx, sprite('orb'), 0, lerp(48, 22, drift), 305 + easeOut(0.08, 0.52, t) * 145, openA * 0.98, t * 0.35, 'screen');
        }
        spriteDraw(ctx, sprite('flare'), 0, 22, 280 + ease(0.38, 0.58, t) * 520, pulse(0.36, 0.48, 0.56, 0.70, t) * 0.95, 0, 'screen');
      },
      wash: (t) => ['#ffffff', pulse(0.42, 0.52, 0.58, 0.76, t), 'source-over']
    },

    // 15. ONMYOJI — Swirling painterly paper ofuda talismans peeling away across the lens!
    onmyoji: {
      duration: 4.05, reveal: [0.32, 0.64], pose: [0.42, 0.78], cues: [0.12, 0.50],
      assets: {
        paper: FX + 'onmyoji/Onmyoji-1.png',
        card: FX + 'onmyoji/talisman-card.png',
        flare: FX + 'warrior/sword-glint-flare.png'
      },
      camera: [
        [0.0, 0.30, 0.24, 2.75, 0.015, 1.0],
        [0.40, 0.34, 0.25, 2.15, 0.01, 0.64],
        [0.78, 0.50, 0.50, 1.0, 0.0, 0.0]
      ],
      paint({ ctx, t, sprite }) {
        const a = pulse(0.03, 0.16, 0.54, 0.74, t);
        spriteDraw(ctx, sprite('paper'), 0, 0, 290, a * 0.88, t * 0.25 - 0.08);

        const cardImg = sprite('card');
        const p = easeOut(0.18, 0.72, t);
        for (let i = 0; i < 10; i++) {
          const theta = i * tau / 10 + p * 3.4;
          const x = Math.cos(theta) * (76 + p * 390);
          const y = Math.sin(theta) * (120 + p * 105);
          const cardA = pulse(0.05 + seed(i) * 0.06, 0.18, 0.52, 0.72, t);
          const w = 58 + (i % 3) * 18 + (1 - p) * 24;
          spriteDraw(ctx, cardImg, x, y, w, cardA * 0.96, theta + p * 0.9, 'source-over', Math.sin(t * 2.4 + i) * 0.25 + 0.78, 1);
        }
        spriteDraw(ctx, sprite('flare'), 0, 0, 240 + p * 220, pulse(0.28, 0.36, 0.44, 0.58, t) * 0.62, 0, 'screen');
      }
    }
  };

  function camera(track, t) {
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

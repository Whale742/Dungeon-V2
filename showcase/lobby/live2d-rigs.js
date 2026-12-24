/* Dungeon Abyss 2.0 — 15-Class Roster Poses, Periodic Actions & Media
   All bone coordinates [0..1, 0..1] are calibrated directly from the 1728x2304 RGBA illustrations. */
(() => {
  'use strict';

  const FX = '../../public/assets/combat-fx/';
  const SFX = '../../public/assets/sound/sfx/';

  const LIVE2D_RIGS = {
    warrior: {
      accent: '#d8a45a',
      accentSoft: 'rgba(216, 164, 90, 0.36)',
      sfxIntro: `${SFX}sword-slash-heavy.mp3`,
      sfxAction: `${SFX}parry.mp3`,
      fxAssets: {
        rock: `${FX}common/rock-impact.png`,
        spark: `${FX}common/impact-spark.png`
      },
      bones: {
        head: [0.50, 0.11],
        eyes: [0.50, 0.115],
        chest: [0.49, 0.30],
        pelvis: [0.49, 0.49],
        armL: [0.31, 0.43],
        armR: [0.78, 0.52],
        cape: [0.24, 0.68],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.0085,
        breathSpeed: 1.55,
        headSway: 0.022,
        capeSway: 0.022,
        armLAmp: 0.016,
        armRAmp: 0.014,
        blink: true,
        eyeGlow: '#f2b857'
      },
      action: {
        id: 'sword_ground_strike',
        name: '震地重擊',
        interval: 10.0,
        duration: 1.38,
        soundAt: 0.59,
        pose: {},
        fxType: 'warrior_ground'
      }
    },

    mage: {
      accent: '#a96cff',
      accentSoft: 'rgba(169, 108, 255, 0.42)',
      sfxIntro: `${SFX}mage-skill-1.mp3`,
      sfxAction: `${SFX}mage-basic.mp3`,
      fxAssets: {
        core: `${FX}mage/arcane_ring.png`,
        burst: `${FX}mage/arcane-beam-burst.png`
      },
      bones: {
        head: [0.49, 0.15],
        eyes: [0.49, 0.16],
        chest: [0.49, 0.32],
        pelvis: [0.49, 0.50],
        armL: [0.24, 0.31],
        armR: [0.75, 0.31],
        cape: [0.49, 0.78],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.009,
        breathSpeed: 1.7,
        headSway: 0.024,
        capeSway: 0.026,
        armLAmp: 0.028,
        armRAmp: 0.028,
        blink: true,
        eyeGlow: '#c07bff'
      },
      action: {
        id: 'arcane_cast',
        name: '奧術聚能',
        interval: 10.0,
        duration: 1.75,
        pose: { chestY: -0.015, headRot: -0.03, armLRot: 0.11, armLY: -0.035, armRRot: -0.11, armRY: -0.035 },
        fxType: 'mage_cast'
      }
    },

    archer: {
      accent: '#7cd88c',
      accentSoft: 'rgba(124, 216, 140, 0.38)',
      sfxIntro: `${SFX}archer-skill2.mp3`,
      sfxAction: `${SFX}swoosh.mp3`,
      fxAssets: {
        arrow: `${FX}archer/magic-arrow.png`,
        reticle: `${FX}stargazer/瞄準鏡.png`
      },
      bones: {
        head: [0.52, 0.15],
        eyes: [0.54, 0.145],
        chest: [0.48, 0.33],
        pelvis: [0.48, 0.51],
        armL: [0.56, 0.43],
        armR: [0.76, 0.46],
        cape: [0.27, 0.66],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.008,
        breathSpeed: 1.65,
        headSway: 0.02,
        capeSway: 0.026,
        armLAmp: 0.018,
        armRAmp: 0.018,
        blink: true,
        eyeGlow: '#95f2a2'
      },
      action: {
        id: 'bow_draw',
        name: '拉弓鎖定',
        interval: 10.0,
        duration: 1.6,
        pose: { chestRot: -0.032, headRot: 0.02, armLRot: 0.08, armLX: -0.028, armRRot: -0.09, armRY: -0.028 },
        fxType: 'archer_aim'
      }
    },

    assassin: {
      accent: '#d94862',
      accentSoft: 'rgba(217, 72, 98, 0.42)',
      sfxIntro: `${SFX}sword-slash-heavy.mp3`,
      sfxAction: `${SFX}sword-slash-heavy.mp3`,
      fxAssets: {
        slash: `${FX}assassin/fatal-slash.png`
      },
      bones: {
        head: [0.54, 0.14],
        eyes: [0.530, 0.118],
        chest: [0.49, 0.32],
        pelvis: [0.49, 0.52],
        armL: [0.27, 0.47],
        armR: [0.65, 0.36],
        cape: [0.24, 0.36],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.009,
        breathSpeed: 2.0,
        headSway: 0.022,
        capeSway: 0.032,
        armLAmp: 0.024,
        armRAmp: 0.02,
        blink: true,
        eyeGlow: '#ff5272'
      },
      action: {
        id: 'dagger_flash',
        name: '雙匕瞬閃',
        interval: 10.0,
        duration: 1.3,
        soundAt: 0.25,
        repeatSoundAt: 0.25 + 0.39 * 0.29, // Second crossing slash.
        flashOnStrike: true,
        afterimage: [0.08, 0.23],
        pose: { chestY: 0.02, chestRot: 0.045, headRot: -0.03, armLRot: -0.14, armLX: 0.03, armRRot: 0.12 },
        fxType: 'assassin_slash'
      }
    },

    bard: {
      accent: '#f0c568',
      accentSoft: 'rgba(240, 197, 104, 0.42)',
      sfxAction: `${SFX}bard-skill2.mp3`,
      fxAssets: {
        ripple: `${FX}bard/acoustic-ripple.png`
      },
      bones: {
        head: [0.51, 0.17],
        eyes: [0.50, 0.17],
        chest: [0.49, 0.35],
        pelvis: [0.49, 0.53],
        armL: [0.466, 0.379],
        armR: [0.67, 0.33],
        cape: [0.48, 0.72],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.0085,
        breathSpeed: 1.85,
        headSway: 0.034,
        capeSway: 0.026,
        armLAmp: 0.026,
        armRAmp: 0.018,
        blink: true,
        eyeGlow: '#ffd87a'
      },
      action: {
        id: 'lute_strum',
        name: '撥弦詠唱',
        interval: 10.0,
        duration: 1.85,
        soundAt: 0.16,
        pose: { chestRot: 0.025, headRot: 0.055, armLRot: 0.12, armLY: -0.02, armRRot: -0.05 },
        fxType: 'bard_strum'
      }
    },

    alchemist: {
      accent: '#5ce082',
      accentSoft: 'rgba(92, 224, 130, 0.40)',
      sfxIntro: `${SFX}alchemy-skill1.mp3`,
      sfxAction: `${SFX}glass.mp3`,
      fxAssets: {
        orb: `${FX}alchemist/transmutation-orb.png`,
        bubble: `${FX}alchemist/vapor-bubble.png`,
        acid: `${FX}common/acid-orb.png`
      },
      bones: {
        head: [0.50, 0.14],
        eyes: [0.51, 0.135],
        chest: [0.49, 0.33],
        pelvis: [0.49, 0.51],
        armL: [0.38, 0.43],
        armR: [0.70, 0.28],
        cape: [0.36, 0.70],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.0085,
        breathSpeed: 1.75,
        headSway: 0.026,
        capeSway: 0.022,
        armLAmp: 0.015,
        armRAmp: 0.028,
        blink: false,
        eyeGlow: '#6eff96'
      },
      action: {
        id: 'flask_swirl',
        name: '搖晃試劑',
        interval: 10.0,
        duration: 1.7,
        pose: { chestRot: -0.024, headRot: 0.04, armRRot: -0.14, armRY: -0.032, armRX: 0.015 },
        fxType: 'alchemist_brew'
      }
    },

    druid: {
      accent: '#78d474',
      accentSoft: 'rgba(120, 212, 116, 0.38)',
      sfxIntro: `${SFX}druid-transform-wolf.mp3`,
      sfxAction: `${SFX}healing.mp3`,
      fxAssets: {
        roots: `${FX}druid/entangling-roots.png`,
        leaf: `${FX}druid/forest-leaf.png`
      },
      bones: {
        head: [0.44, 0.18],
        eyes: [0.44, 0.18],
        chest: [0.44, 0.36],
        pelvis: [0.44, 0.54],
        armL: [0.21, 0.36],
        armR: [0.74, 0.64], // Companion wolf breathes independently!
        cape: [0.44, 0.76],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.009,
        breathSpeed: 1.5,
        headSway: 0.024,
        capeSway: 0.026,
        armLAmp: 0.02,
        armRAmp: 0.024,
        blink: true,
        eyeGlow: '#9ef58e'
      },
      action: {
        id: 'nature_channel',
        name: '自然喚靈',
        interval: 10.0,
        duration: 1.8,
        pose: { chestY: -0.012, headRot: -0.03, armLRot: 0.10, armLY: -0.032, armRY: -0.02 },
        fxType: 'druid_leaves'
      }
    },

    paladin: {
      accent: '#f5d27a',
      accentSoft: 'rgba(245, 210, 122, 0.42)',
      sfxIntro: `${SFX}healing.mp3`,
      sfxAction: `${SFX}parry.mp3`,
      fxAssets: {
        shield: `${FX}paladin/holy-shield.png`,
        crest: `${FX}paladin/holy-crest-rays.png`,
        flare: `${FX}warrior/sword-glint-flare.png`
      },
      bones: {
        head: [0.49, 0.13],
        eyes: [0.50, 0.13],
        chest: [0.49, 0.31],
        pelvis: [0.49, 0.50],
        armL: [0.39, 0.45],
        armR: [0.69, 0.35],
        cape: [0.50, 0.72],
        feetY: 0.989
      },
      idle: {
        breathAmp: 0.008,
        breathSpeed: 1.48,
        headSway: 0.018,
        capeSway: 0.02,
        armLAmp: 0.014,
        armRAmp: 0.018,
        blink: true,
        eyeGlow: '#ffe599'
      },
      action: {
        id: 'holy_oath',
        name: '聖光誓言',
        interval: 10.0,
        duration: 1.75,
        pose: { chestY: -0.014, headRot: -0.035, armRRot: -0.14, armRY: -0.04, armLRot: 0.06 },
        fxType: 'paladin_radiance'
      }
    },

    gladiator: {
      accent: '#e86842',
      accentSoft: 'rgba(232, 104, 66, 0.42)',
      sfxIntro: `${SFX}Gladitor-back-2.mp3`,
      sfxAction: `${SFX}fight.mp3`,
      fxAssets: {
        blood: `${FX}common/blood-energy-stream.png`,
        oath: `${FX}gladiator/blood-oath-burst.png`,
        spark: `${FX}common/impact-spark.png`
      },
      bones: {
        head: [0.48, 0.14],
        eyes: [0.48, 0.14],
        chest: [0.48, 0.31],
        pelvis: [0.48, 0.50],
        armL: [0.35, 0.37],
        armR: [0.62, 0.33],
        cape: [0.48, 0.61],
        feetY: 0.985
      },
      idle: {
        breathAmp: 0.010,
        breathSpeed: 1.8,
        headSway: 0.02,
        capeSway: 0.016,
        armLAmp: 0.02,
        armRAmp: 0.022,
        blink: false,
        eyeGlow: '#ff7847'
      },
      action: {
        id: 'arena_roar',
        name: '浴血戰吼',
        interval: 10.0,
        duration: 1.5,
        pose: { chestY: -0.016, chestRot: -0.03, headRot: -0.05, armRRot: -0.14, armRY: -0.04, armLRot: 0.10 },
        fxType: 'gladiator_embers'
      }
    },

    stargazer: {
      accent: '#78c4f5',
      accentSoft: 'rgba(120, 196, 245, 0.42)',
      sfxIntro: `${SFX}stargazer-obv.mp3`,
      sfxAction: `${SFX}stargazer-confir.mp3`,
      fxAssets: {
        constellation: `${FX}stargazer/星座.png`,
        galaxy: `${FX}stargazer/星系.png`,
        astrolabe: `${FX}stargazer/astrolabe-ring.png`
      },
      bones: {
        head: [0.51, 0.18],
        eyes: [0.51, 0.18],
        chest: [0.50, 0.36],
        pelvis: [0.49, 0.53],
        armL: [0.38, 0.46],
        armR: [0.63, 0.41],
        cape: [0.48, 0.74],
        feetY: 0.988
      },
      idle: {
        breathAmp: 0.008,
        breathSpeed: 1.45,
        headSway: 0.028,
        capeSway: 0.024,
        armLAmp: 0.016,
        armRAmp: 0.024,
        blink: false,
        eyeGlow: '#8ad8ff'
      },
      action: {
        id: 'star_observe',
        name: '觀測星軌',
        interval: 10.0,
        duration: 1.85,
        pose: { chestRot: -0.025, headRot: -0.055, armRRot: -0.14, armRY: -0.036 },
        fxType: 'stargazer_rings'
      }
    },

    dreamweaver: {
      accent: '#c4a2ff',
      accentSoft: 'rgba(196, 162, 255, 0.44)',
      sfxIntro: `${SFX}dreamwaver-dream.mp3`,
      sfxAction: `${SFX}dreamwaver-posi.mp3`,
      fxAssets: {
        butterfly: `${FX}dreamweaver/dream-butterfly.png`
      },
      bones: {
        head: [0.49, 0.16],
        eyes: [0.49, 0.16],
        chest: [0.49, 0.35],
        pelvis: [0.49, 0.54],
        armL: [0.36, 0.37],
        armR: [0.61, 0.37],
        cape: [0.49, 0.78],
        feetY: 0.92
      },
      idle: {
        breathAmp: 0.010,
        breathSpeed: 1.35,
        headSway: 0.026,
        capeSway: 0.038,
        armLAmp: 0.026,
        armRAmp: 0.026,
        blink: false,
        eyeGlow: '#dfc4ff'
      },
      action: {
        id: 'butterfly_weave',
        name: '蝶夢翩飛',
        interval: 10.0,
        duration: 1.9,
        pose: { chestY: -0.018, headRot: 0.04, armLRot: 0.11, armLY: -0.03, armRRot: -0.11, armRY: -0.03 },
        fxType: 'dream_butterflies',
        silent: true
      }
    },

    samurai: {
      accent: '#38b6ff',
      accentSoft: 'rgba(56, 182, 255, 0.48)',
      sfxIntro: `${SFX}samurai-skill2-intro.mp3`,
      sfxAction: `${SFX}sword-slash-light.mp3`,
      sfxActionHeavy: `${SFX}sword-slash-heavy.mp3`,
      sfxSheathe: `${SFX}samurai-skill.mp3`,
      fxAssets: {
        sheathed: '../../public/assets/characters/roster-rigs/samurai-sheathed.png?v=1',
        eye: `${FX}samurai/samurai-eye.png`,
        soulBase: `${FX}samurai/soul/samurai_soul_base-256.webp`,
        soulActive: `${FX}samurai/soul/samurai_soul_active-256.webp`,
        soulMasks: `${FX}samurai/soul/samurai_soul_masks-256.webp`,
        soulReadyFx: `${FX}samurai/soul/samurai_soul_ready_fx-256.webp`
      },
      bones: {
        head: [0.525, 0.165],
        eyes: [0.525, 0.172],
        chest: [0.50, 0.31],
        pelvis: [0.50, 0.48],
        armL: [0.44, 0.08], // Upper katana draw grip
        armR: [0.50, 0.38], // Lower hilt & blazing blue blade
        cape: [0.35, 0.56],
        feetY: 0.985
      },
      idle: {
        breathAmp: 0.0085,
        breathSpeed: 1.5,
        headSway: 0.018,
        capeSway: 0.02,
        armLAmp: 0.018,
        armRAmp: 0.016,
        blink: true,
        eyeGlow: '#3ec7ff'
      },
      action: {
        id: 'swallow_idle',
        name: '秘劍・燕返',
        interval: 10.0,
        duration: 4.10,
        silent: true,
        pose: {},
        fxType: 'samurai_swallow'
      }
    },

    sage: {
      accent: '#f2c15a',
      accentSoft: 'rgba(242, 193, 90, 0.44)',
      sfxIntro: `${SFX}sage_func.mp3`,
      sfxAction: `${SFX}sage_cal.mp3`,
      bones: {
        head: [0.52, 0.125],
        eyes: [0.52, 0.122],
        chest: [0.515, 0.28],
        pelvis: [0.50, 0.45],
        armL: [0.368, 0.148], // Fingertip snap
        armR: [0.71, 0.47],
        cape: [0.47, 0.72],
        feetY: 0.996
      },
      idle: {
        breathAmp: 0.008,
        breathSpeed: 1.55,
        headSway: 0.022,
        capeSway: 0.022,
        armLAmp: 0.024,
        armRAmp: 0.014,
        blink: true,
        eyeGlow: '#ffd26b'
      },
      action: {
        id: 'finger_snap',
        name: '弦波演算',
        interval: 10.0,
        duration: 2.65,
        soundAt: 0.30,
        silent: true,
        pose: { chestRot: 0.024, headRot: -0.025, armLRot: -0.14, armLY: -0.018 },
        fxType: 'sage_curves'
      }
    },

    augur: {
      accent: '#b478ff',
      accentSoft: 'rgba(180, 120, 255, 0.42)',
      sfxIntro: null,
      sfxAction: null,
      fxAssets: {
        omen: `${FX}augur/augur1.png`,
        hands: `${FX}augur/augur2.png`,
        orb: `${FX}augur/crystal-orb-fx.png`
      },
      bones: {
        head: [0.51, 0.13],
        eyes: [0.51, 0.14],
        chest: [0.51, 0.31],
        pelvis: [0.51, 0.50],
        armL: [0.38, 0.36],
        armR: [0.63, 0.36],
        cape: [0.50, 0.76],
        feetY: 0.90
      },
      idle: {
        breathAmp: 0.0085,
        breathSpeed: 1.45,
        headSway: 0.024,
        capeSway: 0.030,
        armLAmp: 0.024,
        armRAmp: 0.024,
        blink: true,
        eyeGlow: '#d29cff'
      },
      action: {
        id: 'fate_cards',
        name: '翻轉命牌',
        interval: 10.0,
        duration: 1.8,
        silent: true,
        pose: { chestY: -0.012, headRot: 0.03, armLRot: 0.10, armLY: -0.028, armRRot: -0.10, armRY: -0.028 },
        fxType: 'augur_cards'
      }
    },

    onmyoji: {
      accent: '#f06448',
      accentSoft: 'rgba(240, 100, 72, 0.44)',
      sfxIntro: `${SFX}swoosh.mp3`,
      sfxAction: `${SFX}Onmyoji-intro-1.mp3`,
      fxAssets: {
        talisman: `${FX}onmyoji/Onmyoji-1.png`,
        card: `${FX}onmyoji/talisman-card.png`
      },
      bones: {
        head: [0.49, 0.15],
        eyes: [0.48, 0.155],
        chest: [0.51, 0.33],
        pelvis: [0.50, 0.52],
        armL: [0.30, 0.24], // Raised talisman hand
        armR: [0.54, 0.42], // Folding fan hand
        cape: [0.50, 0.72],
        feetY: 0.989
      },
      idle: {
        breathAmp: 0.008,
        breathSpeed: 1.6,
        headSway: 0.024,
        capeSway: 0.028,
        armLAmp: 0.026,
        armRAmp: 0.018,
        blink: true,
        eyeGlow: '#ff7b5c'
      },
      action: {
        id: 'talisman_seal',
        name: '靈符結印',
        interval: 10.0,
        duration: 1.75,
        pose: { chestRot: 0.025, headRot: -0.025, armLRot: -0.14, armLY: -0.036, armRRot: 0.07 },
        fxType: 'onmyoji_talismans'
      }
    }
  };

  window.DUNGEON_LIVE2D_RIGS = LIVE2D_RIGS;
})();

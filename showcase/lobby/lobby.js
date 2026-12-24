/* Dungeon Abyss 2.0 — Standalone Lobby Showcase Controller
   Supports: Parchment Stamp -> Upward Camera Pan -> Cutout Silhouette Lobby -> Rightward Camera Pan to Hall of Heroes */
(() => {
  const viewportStage = document.getElementById('viewportStage');
  const touchInput = window.matchMedia('(any-pointer: coarse)');
  'use strict';

  // Authoritative 15-class data sourced from docs/ROLE_MANIFEST.json (Phase 0.5)
  const COMING_SOON_ILLUST = '../../public/assets/characters/illustration/coming%20soon.png';

  const ROLES = [
    {
      id: 'warrior', zhName: '戰士', enName: 'Warrior', damageType: 'phys',
      hp: 120, atk: 8, def: 12,
      portrait: '../../public/assets/characters/portraits/Warrior.webp',
      illustration: '../../public/assets/characters/illustration/warrior.webp',
      lore: '以重甲與堅毅站穩最前線的鐵壁前衛，能以壁壘護盾守護團隊，或持雙手巨劍化作狂怒劈斬者。',
      skills: [
        { name: '基本斬擊', cd: 0 },
        { name: '堅定斬擊', cd: 0 },
        { name: '堅定反擊（反應）', cd: 0 },
        { name: '壁壘守護', cd: 2 },
        { name: '狂怒重劈（雙手劍變體）', cd: 2 }
      ],
      equips: [
        { name: '鋼鐵聖劍', icon: '../../public/assets/equipment/exclusive/鋼鐵聖劍.webp' },
        { name: '荊棘重盾', icon: '../../public/assets/equipment/exclusive/荊棘重盾.webp' },
        { name: '荊棘重鎧', icon: null },
        { name: '雙手劍', icon: '../../public/assets/equipment/exclusive/雙手劍.webp' }
      ]
    },
    {
      id: 'mage', zhName: '法師', enName: 'Mage', damageType: 'mag',
      hp: 80, atk: 15, def: 0,
      portrait: '../../public/assets/characters/portraits/Mage.webp',
      illustration: '../../public/assets/characters/illustration/Mage.png',
      lore: '駕馭深淵奧術的高爆發施法者，以奧術爆破撕裂敵陣，並藉生命汲取維持續戰力。',
      skills: [
        { name: '微光魔力', cd: 0 },
        { name: '奧術爆破', cd: 2 },
        { name: '生命汲取', cd: 2 }
      ],
      equips: [
        { name: '虛空魔杖', icon: '../../public/assets/equipment/exclusive/虛空魔杖.webp' },
        { name: '大魔導護符', icon: '../../public/assets/equipment/exclusive/大魔導護符.webp' },
        { name: '嗜血法袍', icon: '../../public/assets/equipment/exclusive/嗜血法袍.webp' }
      ]
    },
    {
      id: 'archer', zhName: '弓箭手', enName: 'Archer', damageType: 'phys',
      hp: 80, atk: 14, def: 2,
      portrait: '../../public/assets/characters/portraits/Archer.webp',
      illustration: '../../public/assets/characters/illustration/Acher.png',
      lore: '精準標記敵人弱點並以箭雨壓制戰場的獵手，換裝改良型重弩後可切換為裝填齊射型態。',
      skills: [
        { name: '基本箭矢', cd: 0 },
        { name: '封鎖箭雨', cd: 1 },
        { name: '標記射擊', cd: 2 },
        { name: '弩箭齊射（重弩變體）', cd: 0 }
      ],
      equips: [
        { name: '破甲獵弓', icon: '../../public/assets/equipment/exclusive/破甲獵弓.webp' },
        { name: '靈巧披風', icon: '../../public/assets/equipment/exclusive/靈巧披風.webp' },
        { name: '大天使重弓', icon: null },
        { name: '改良型重弩', icon: '../../public/assets/equipment/exclusive/改良型重弩.webp' }
      ]
    },
    {
      id: 'assassin', zhName: '刺客', enName: 'Assassin', damageType: 'phys',
      hp: 50, atk: 16, def: 0,
      portrait: '../../public/assets/characters/portraits/Assassin.webp',
      illustration: '../../public/assets/characters/illustration/Assassin.png',
      lore: '隱沒於幽暗中的高暴擊斬首者，暗影刺殺暴擊即可刷新冷卻，並隨隊友攻勢連環暗影追擊。',
      skills: [
        { name: '雙匕切削', cd: 0 },
        { name: '暗影刺殺', cd: 1 },
        { name: '暗影爆襲', cd: 2 },
        { name: '暗影追擊（被動）', cd: 0 }
      ],
      equips: [
        { name: '染毒刺刃', icon: '../../public/assets/equipment/exclusive/染毒刺刃.webp' },
        { name: '暗影皮甲', icon: '../../public/assets/equipment/exclusive/暗影皮甲.webp' },
        { name: '赫米斯之靴', icon: '../../public/assets/equipment/exclusive/赫米斯之靴.webp' }
      ]
    },
    {
      id: 'bard', zhName: '吟遊詩人', enName: 'Bard', damageType: 'mag',
      hp: 70, atk: 9, def: 4,
      portrait: '../../public/assets/characters/portraits/Bard.webp',
      illustration: '../../public/assets/characters/illustration/Bard.png',
      lore: '以豎琴頌歌治癒、鼓舞並喚回倒下夥伴的旅人；若執起妖精木提琴，則奏出令人失神的夜曲。',
      skills: [
        { name: '音波震盪', cd: 0 },
        { name: '治癒頌歌', cd: 1 },
        { name: '狂熱協奏', cd: 1 },
        { name: '甦生之歌（條件）', cd: 0 }
      ],
      equips: [
        { name: '精靈木豎琴', icon: '../../public/assets/equipment/exclusive/精靈木豎琴.webp' },
        { name: '祝福絲綢袍', icon: '../../public/assets/equipment/exclusive/祝福絲綢袍.webp' },
        { name: '妖精木提琴', icon: '../../public/assets/equipment/exclusive/妖精木提琴.webp' }
      ]
    },
    {
      id: 'alchemist', zhName: '鍊金術士', enName: 'Alchemist', damageType: 'mag',
      hp: 70, atk: 10, def: 3,
      portrait: '../../public/assets/characters/portraits/Alchemist.webp',
      illustration: '../../public/assets/characters/illustration/Alchemist.png',
      lore: '操控元素試劑與持續異常狀態的狂熱學者，以不穩定燒瓶席捲全場，並能以命運試劑淨化危局。',
      skills: [
        { name: '基礎試劑投擲', cd: 0 },
        { name: '不穩定試劑瓶', cd: 0 },
        { name: '命運煉成試劑', cd: 2 }
      ],
      equips: [
        { name: '賢者燒瓶', icon: '../../public/assets/equipment/exclusive/賢者燒瓶.webp' },
        { name: '防護生化袍', icon: '../../public/assets/equipment/exclusive/防護生化袍.webp' },
        { name: '精密滴管', icon: '../../public/assets/equipment/exclusive/精密滴管.webp' }
      ]
    },
    {
      id: 'druid', zhName: '德魯伊', enName: 'Druid', damageType: 'phys',
      hp: 85, atk: 10, def: 6,
      portrait: '../../public/assets/characters/portraits/Druid.webp',
      illustration: '../../public/assets/characters/illustration/Druid.png',
      lore: '兼具巨熊、狼人與古樹多形態變身的自然行者，能召喚樹精與幼狼構築獨立行動的夥伴群。',
      skills: [
        { name: '自然打擊（依形態）', cd: 0 },
        { name: '形態轉變', cd: 0 },
        { name: '召喚小樹精', cd: 0 },
        { name: '召喚幼狼', cd: 0 }
      ],
      equips: [
        { name: '荒野守護符', icon: '../../public/assets/equipment/exclusive/荒野守護符.webp' },
        { name: '自然共鳴', icon: '../../public/assets/equipment/exclusive/自然共鳴.webp' },
        { name: '野獸招喚', icon: '../../public/assets/equipment/exclusive/野獸招喚.webp' }
      ]
    },
    {
      id: 'paladin', zhName: '聖騎士', enName: 'Paladin', damageType: 'phys',
      hp: 90, atk: 8, def: 10,
      portrait: '../../public/assets/characters/portraits/Paladin.webp',
      illustration: '../../public/assets/characters/illustration/Paladin.png',
      lore: '以榮耀讚歌築起團隊聖光壁壘，並以聖光嘲諷吸引敵方怒火的誓約騎士。',
      skills: [
        { name: '神聖打擊', cd: 0 },
        { name: '榮耀讚歌', cd: 2 },
        { name: '聖光嘲諷', cd: 2 }
      ],
      equips: [
        { name: '晨曦誓約重錘', icon: '../../public/assets/equipment/exclusive/晨曦誓約重錘.webp' },
        { name: '受難代贖者聖鎧', icon: '../../public/assets/equipment/exclusive/受難代贖者聖鎧.webp' },
        { name: '庇護之光軍旗', icon: '../../public/assets/equipment/exclusive/庇護之光軍旗.webp' }
      ]
    },
    {
      id: 'gladiator', zhName: '角鬥士', enName: 'Gladiator', damageType: 'phys',
      hp: 85, atk: 12, def: 5,
      portrait: '../../public/assets/characters/portraits/Gladiator.webp',
      illustration: '../../public/assets/characters/illustration/gladiator-roster.png',
      lore: '免疫常規負面狀態的血戰狂徒，將治療與護盾轉化為鼓舞戰意，並可宣告 1v1 死鬥領域。',
      skills: [
        { name: '鬥士斬擊', cd: 0 },
        { name: '血戰邀約／血殺重擊', cd: 0 },
        { name: '死鬥宣告／浴血裁決', cd: 2 }
      ],
      equips: [
        { name: '斯巴達破陣短劍', icon: '../../public/assets/equipment/exclusive/斯巴達破陣短劍.webp' },
        { name: '染血的赤銅戰鎧', icon: '../../public/assets/equipment/exclusive/染血的赤銅戰鎧.webp' },
        { name: '血砂角鬥士束帶', icon: '../../public/assets/equipment/exclusive/血砂角鬥士束帶.webp' }
      ]
    },
    {
      id: 'stargazer', zhName: '觀星者', enName: 'Stargazer', damageType: 'mag',
      hp: 70, atk: 11, def: 2,
      portrait: '../../public/assets/characters/portraits/Stargazer.webp',
      illustration: '../../public/assets/characters/illustration/Stargazer.png',
      lore: '俯瞰星軌運行的深空觀測者，能延後結算關鍵瞬間、重塑冷卻時計並為隊友指引星象。',
      skills: [
        { name: '星光引導', cd: 0 },
        { name: '天體觀測・深空探索', cd: 1 },
        { name: '星軌干涉・時計重塑', cd: 2 }
      ],
      equips: [
        { name: '流浪占星師的斗篷', icon: '../../public/assets/equipment/exclusive/流浪占星師的斗篷.webp' },
        { name: '赫密斯的星盤懷錶', icon: '../../public/assets/equipment/exclusive/赫密斯的星盤懷錶.webp' },
        { name: '克卜勒的深空天眼', icon: '../../public/assets/equipment/exclusive/克卜勒的深空天眼.webp' }
      ]
    },
    {
      id: 'dreamweaver', zhName: '織夢術士', enName: 'Dreamweaver', damageType: 'mag',
      hp: 75, atk: 10, def: 3,
      portrait: '../../public/assets/characters/portraits/Dreamweaver.webp',
      illustration: '../../public/assets/characters/illustration/Dreamweaver.png',
      lore: '遊走於清醒夢與虛構史頁之間的編織者，透過薛丁格之蝶與偽造殘夢翻轉戰局真偽。',
      skills: [
        { name: '恍惚編織', cd: 0 },
        { name: '清醒夢・薛丁格之蝶', cd: 2 },
        { name: '偽造殘夢', cd: 3 }
      ],
      equips: [
        { name: '命運的紡錘', icon: '../../public/assets/equipment/exclusive/命運的紡錘.webp' },
        { name: '莫比烏斯的織機', icon: '../../public/assets/equipment/exclusive/莫比烏斯的織機.webp' },
        { name: '偽史古卷', icon: '../../public/assets/equipment/exclusive/偽史古卷.webp' }
      ]
    },
    {
      id: 'samurai', zhName: '武士', enName: 'Samurai', damageType: 'phys',
      hp: 80, atk: 13, def: 6,
      portrait: '../../public/assets/characters/portraits/Samurai.png',
      illustration: '../../public/assets/characters/illustration/Samurai.png',
      lore: '凝聚殘心刀勢的孤高劍客，以一刀兩斷與秘劍燕返斬破敵鋒，並能於受擊間架刀反擊。',
      skills: [
        { name: '普通攻擊', cd: 0 },
        { name: '一刀兩斷', cd: 1 },
        { name: '秘劍・燕返', cd: 0 },
        { name: '狂刀反擊（被動）', cd: 0 }
      ],
      equips: [
        { name: '名刀・朧月', icon: '../../public/assets/equipment/exclusive/名刀・朧月.webp' },
        { name: '殘心羽織', icon: '../../public/assets/equipment/exclusive/殘心羽織.webp' },
        { name: '妖刀・村雨', icon: '../../public/assets/equipment/exclusive/妖刀・村雨.webp' }
      ]
    },
    {
      id: 'sage', zhName: '智者', enName: 'Sage', damageType: 'phys',
      hp: 70, atk: 14, def: 0,
      portrait: '../../public/assets/characters/portraits/Sgae.webp',
      illustration: '../../public/assets/characters/illustration/Sage.png',
      lore: '以數理方程拆解戰場的異端學者，於假設與取樣間構建算式，在求解階段引發自動方程結算。',
      skills: [
        { name: '基礎演算', cd: 0 },
        { name: '原子坍縮', cd: 1 },
        { name: '慣性取樣', cd: 1 },
        { name: '方程結算（自動）', cd: 0 }
      ],
      equips: [
        { name: '演算透鏡', icon: '../../public/assets/equipment/exclusive/演算透鏡.webp' },
        { name: '慣性計算尺', icon: '../../public/assets/equipment/exclusive/慣性計算尺.webp' },
        { name: '解題範本', icon: '../../public/assets/equipment/exclusive/解題範本.webp' }
      ]
    },
    {
      id: 'augur', zhName: '卜者', enName: 'Augur', damageType: 'mag',
      hp: 70, atk: 10, def: 3,
      portrait: '../../public/assets/characters/portraits/Augur.webp',
      illustration: '../../public/assets/characters/illustration/Augur.png',
      lore: '干涉正逆位命運機率的占卜師，能與隊友繫結命債，並以凶兆逆位宣告敵人的災厄清算。',
      skills: [
        { name: '水晶折光', cd: 0 },
        { name: '命運繫結', cd: 1 },
        { name: '命運清算・凶兆逆位', cd: 2 }
      ],
      equips: [
        { name: '無瑕紫晶球', icon: '../../public/assets/equipment/exclusive/無瑕紫晶球.webp' },
        { name: '鎏金諭示牌盒', icon: '../../public/assets/equipment/exclusive/鎏金諭示牌盒.webp' },
        { name: '禁忌厄運聖契', icon: '../../public/assets/equipment/exclusive/禁忌厄運聖契.webp' }
      ]
    },
    {
      id: 'onmyoji', zhName: '陰陽師', enName: 'Onmyoji', damageType: 'mag',
      hp: 70, atk: 12, def: 0,
      portrait: '../../public/assets/characters/portraits/Onmyoji.webp',
      illustration: '../../public/assets/characters/illustration/Onmyoji.png',
      lore: '以硃砂引靈於敵身層層貼附攝魂咒符，並於先手時機高喝急急如律令引爆百符連鎖。',
      skills: [
        { name: '引符術', cd: 0 },
        { name: '五鬼攝魂符', cd: 0 },
        { name: '急急如律令・百符引爆', cd: 1 }
      ],
      equips: [
        { name: '硃砂引靈筆', icon: '../../public/assets/equipment/exclusive/硃砂引靈筆.webp' },
        { name: '退魔水引狩衣', icon: '../../public/assets/equipment/exclusive/退魔水引狩衣.webp' },
        { name: '八咫靈犀鏡', icon: '../../public/assets/equipment/exclusive/八咫靈犀鏡.webp' }
      ]
    }
  ];

  const RANDOM_ALIASES = [
    '灰燼守望者', '黑鐵行者', '霧廊旅人', '古銅鑄劍師',
    '深淵抄本者', '孤燈探勘者', '鏽甲老兵', '星塵拾遺者'
  ];

  const state = {
    phase: 'recruitment', // 'recruitment' | 'transitioning' | 'lobby' | 'roster'
    adventurerName: '',
    audioEnabled: true,
    live2dEnabled: true, // Default: Dynamic Live2D mode
    cinemaOpenedAt: 0,
    generatedRoomCode: '',
    selectedRoleIdx: null, // null = unselected initial state (uses coming soon.png)
    cameraPanVx: 0,
    cameraPanVy: 0
  };

  // Archived UI audio + WebAudio feedback
  const sfxPaperOpen = new Audio('../../public/assets/sound/ui/paper.mp3');
  const sfxPaperClose = new Audio('../../public/assets/sound/ui/paper_close.mp3');
  const sfxSwoosh = new Audio('../../public/assets/sound/sfx/swoosh.mp3');
  const sfxSwooshTransition = new Audio('../../public/assets/sound/ui/swoosh-transition.mp3');
  const sfxSwooshBack = new Audio('../../public/assets/sound/ui/swoosh-back.mp3');
  const sfxSignature = new Audio('../../public/assets/sound/ui/signature.mp3');
  const sfxStamp = new Audio('../../public/assets/sound/ui/stamp.mp3');
  sfxPaperOpen.volume = 0.55;
  sfxPaperClose.volume = 0.6;
  sfxSwoosh.volume = 0.32;
  sfxSwooshTransition.volume = 0.55;
  sfxSwooshBack.volume = 0.55;
  sfxSignature.volume = 0.65;
  sfxStamp.volume = 0.72;

  let audioCtx = null;
  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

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

  function playHoverChime() {
    if (!state.audioEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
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
    signatureStart: $('signatureStart'),
    signatureEnd: $('signatureEnd'),
    quillPenRig: $('quillPenRig'),
    waxSealRig: $('waxSealRig'),
    hudPlayerName: $('hudPlayerName'),
    lobbyHud: $('lobbyHud'),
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
  let modalReturnFocus;

  function syncScreenInput(focusTarget) {
    const lobbyActive = state.phase === 'lobby' && el.modalCreate.hidden && el.modalJoin.hidden;
    el.lobbyAspectBox.inert = !lobbyActive;
    el.lobbyHud.inert = !lobbyActive;
    el.rosterScene.inert = state.phase !== 'roster';
    el.recruitmentOverlay.inert = state.phase !== 'recruitment';
    if (!viewportStage.inert) focusTarget?.focus({ preventScroll: true });
  }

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
      const startPoint = el.signatureStart.getBoundingClientRect();
      const endPoint = el.signatureEnd.getBoundingClientRect();
      const toLogical = viewportStage.offsetHeight / viewportStage.getBoundingClientRect().height;
      const deskScale = desk.width * toLogical / 1344;
      const writingScale = Math.min(0.85, deskScale * 0.66);

      // Artwork coordinates refer to the nib at rest and the center of the bottle opening.
      const deskX = (desk.left - overlay.left) * toLogical;
      const deskY = (desk.top - overlay.top) * toLogical;
      const rest = { x: deskX + 1031 * deskScale, y: deskY + 352 * deskScale, angle: 0, scale: deskScale };
      const ink = { x: deskX + 1058 * deskScale, y: deskY + 188 * deskScale, angle: -53, scale: writingScale };
      const aboveInk = { ...ink, y: ink.y - 24 * deskScale, angle: -47 };
      const line = {
        x: (startPoint.left - overlay.left) * toLogical,
        y: (startPoint.top - overlay.top) * toLogical,
        angle: -12,
        scale: writingScale
      };
      const lineEnd = {
        ...line,
        x: (endPoint.left - overlay.left) * toLogical,
        y: (endPoint.top - overlay.top) * toLogical
      };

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
          y: line.y + (lineEnd.y - line.y) * p + motion * 3,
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
              syncScreenInput($('hotspotCreate'));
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
    syncScreenInput();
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
      syncScreenInput(el.btnBackToLobby);
      if (state.live2dEnabled && ROLES[state.selectedRoleIdx]) {
        showAnimatedRole(ROLES[state.selectedRoleIdx], false);
      }
    }, 860);
  }

  function panLeftToLobby() {
    if (state.phase !== 'roster') return;
    setEntranceLayout(false);
    if (live2dStage) live2dStage.clear();
    el.live2dStageLayer.hidden = true;
    el.detailIllustration.classList.remove('is-hidden-for-live2d');
    state.phase = 'transitioning';
    syncScreenInput();
    playArchivedAudio(sfxSwooshBack);

    document.body.classList.remove('phase-roster', 'camera-roster');
    document.body.classList.add('camera-lobby');
    state.cameraPanVx = 9.5;

    setTimeout(() => {
      state.cameraPanVx = 0;
      state.phase = 'lobby';
      document.body.classList.add('phase-lobby');
      syncScreenInput($('hotspotRoster'));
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
    syncScreenInput();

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
    triggerRecruitmentSequence(cleaned);
  });

  el.btnRandomName.addEventListener('click', () => {
    const pick = RANDOM_ALIASES[Math.floor(Math.random() * RANDOM_ALIASES.length)];
    el.nameInput.value = pick;
    el.charterError.textContent = '';
    playArchivedAudio(sfxPaperOpen);
    el.nameInput.focus();
  });

  el.btnReplayIntro.addEventListener('click', resetToRecruitmentIntro);
  el.btnBackToLobby.addEventListener('click', panLeftToLobby);

  el.btnToggleAudio.addEventListener('click', () => {
    state.audioEnabled = !state.audioEnabled;
    el.btnToggleAudio.setAttribute('aria-pressed', String(state.audioEnabled));
    el.btnToggleAudio.querySelector('span').textContent = state.audioEnabled ? '音效：開' : '音效：靜音';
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
    if (el.modalCreate.hidden && el.modalJoin.hidden) return;
    el.modalCreate.hidden = true;
    el.modalJoin.hidden = true;
    syncScreenInput(modalReturnFocus);
    modalReturnFocus = null;
  }

  function openLobbyAction(action, trigger) {
    if (action === 'roster') {
      panRightToRoster();
      return;
    }
    closeAllModals();
    modalReturnFocus = trigger;
    playArchivedAudio(sfxPaperOpen);
    if (action === 'create') {
      renderGeneratedRoomCode();
      el.createHostName.textContent = state.adventurerName || '無名旅人';
      el.modalCreate.hidden = false;
      syncScreenInput(el.modalCreate.querySelector('.modal-close'));
    } else if (action === 'join') {
      renderJoinSlots('');
      el.joinRoomMsg.textContent = '';
      el.modalJoin.hidden = false;
      syncScreenInput(touchInput.matches ? el.modalJoin.querySelector('.modal-close') : el.joinCodeInput);
    }
  }

  // Bind silhouette hit-masks to glow state + click action
  document.querySelectorAll('.scene-object-btn').forEach((btn) => {
    const mask = btn.querySelector('.object-hit-mask');
    if (mask) {
      mask.addEventListener('pointerenter', () => {
        if (state.phase !== 'lobby') return;
        btn.classList.add('is-hovered');
        playHoverChime();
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
      openLobbyAction(btn.dataset.action, btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playArchivedAudio(sfxPaperClose);
      closeAllModals();
    });
  });

  [el.modalCreate, el.modalJoin].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        playArchivedAudio(sfxPaperClose);
        closeAllModals();
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (viewportStage.inert) return;
    const modal = [el.modalCreate, el.modalJoin].find((dialog) => !dialog.hidden);
    if (modal && e.key === 'Tab') {
      const controls = modal.querySelectorAll('button:not(:disabled), input:not(:disabled)');
      const edge = e.shiftKey ? controls[0] : controls[controls.length - 1];
      if (e.target === edge || !modal.contains(e.target)) {
        e.preventDefault();
        (e.shiftKey ? controls[controls.length - 1] : controls[0]).focus();
      }
    }
    if (e.key === 'Escape') {
      if (modal) {
        closeAllModals();
      } else if (live2dStage?.playMode === 'entrance') {
        live2dStage.finishEntranceNow();
      } else if (state.phase === 'roster') {
        panLeftToLobby();
      }
    }
  });

  // Create Room actions
  el.btnRerollRoomCode.addEventListener('click', () => {
    playHoverChime();
    renderGeneratedRoomCode();
    el.createRoomMsg.textContent = '已重新鑄造一組新的六位深淵房號。';
  });

  el.btnCopyRoomCode.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.generatedRoomCode);
      el.createRoomMsg.textContent = `已複製房號「${state.generatedRoomCode}」，可立即分享給同行者。`;
    } catch {
      el.createRoomMsg.textContent = `您的房號為「${state.generatedRoomCode}」。`;
    }
  });

  el.btnConfirmCreateRoom.addEventListener('click', () => {
    playStampImpactSfx();
    el.createRoomMsg.textContent = `展示模式：已建立模擬房間「${state.generatedRoomCode}」（房主：${state.adventurerName || '無名旅人'}），待正式階段銜接選角場景。`;
  });

  // Join Room actions
  el.joinCodeInput.addEventListener('input', () => {
    renderJoinSlots(el.joinCodeInput.value);
    el.joinRoomMsg.textContent = '';
  });

  el.joinRoomForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = el.joinCodeInput.value.trim().toUpperCase();
    if (code.length < 6) {
      el.joinRoomMsg.textContent = '請完整輸入 6 位英數房號以啟動深淵秘門。';
      el.joinCodeInput.focus();
      return;
    }
    playStampImpactSfx();
    el.joinRoomMsg.textContent = `展示模式：秘門已感應房號「${code}」，準備為「${state.adventurerName || '無名旅人'}」開啟同行通道。`;
  });

  // =========================================================
  // HALL OF HEROES — 1-2-3-4-3-2-1 DIAMOND HONEYCOMB & DOSSIER
  // =========================================================
  const DIAMOND_ROW_COUNTS = [1, 2, 3, 4, 3, 2, 1]; // 16 slots = 15 roles + bottom "?" Coming Soon
  const MYSTERY_SLOT = {
    id: 'coming_soon',
    isMystery: true,
    zhName: '未知職業',
    enName: 'Coming Soon',
    damageType: 'mystery',
    lore: '深淵深處仍有尚未現身的同行者。第 16 位神祕職業正在籌備中，敬請期待後續揭曉（Coming Soon）。'
  };

  function initHoneycombRoster() {
    el.honeycombGrid.innerHTML = '';
    const entries = [...ROLES, MYSTERY_SLOT];
    let cursor = 0;

    DIAMOND_ROW_COUNTS.forEach((count) => {
      const row = document.createElement('div');
      row.className = 'hex-row';

      for (let i = 0; i < count; i++) {
        const idx = cursor++;
        const item = entries[idx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'option';
        btn.dataset.slotIdx = String(idx);
        btn.className = `hex-roster-btn${item.isMystery ? ' hex-roster-btn--mystery' : ''}${idx === state.selectedRoleIdx ? ' is-selected' : ''}`;
        btn.setAttribute('aria-selected', String(idx === state.selectedRoleIdx));

        if (item.isMystery) {
          btn.title = 'Coming Soon — 新職業敬請期待';
          btn.setAttribute('aria-label', '未知職業：Coming Soon');
          btn.innerHTML = `
            <span class="hex-portrait-clip">
              <svg class="hex-mystery-sil" viewBox="0 0 100 118" aria-hidden="true">
                <path d="M50 18 C36 18 28 32 27 46 C26 55 29 63 34 69 C19 77 10 92 6 118 L94 118 C90 92 81 77 66 69 C71 63 74 55 73 46 C72 32 64 18 50 18 Z" fill="#05070a" stroke="#967348" stroke-opacity="0.28" stroke-width="1.2" />
              </svg>
              <span class="hex-mystery-q" aria-hidden="true">?</span>
              <span class="hex-mystery-tag">Soon</span>
            </span>
            <img class="hex-frame-overlay" src="../assets/gui/hex-class-frame-pointy.png" alt="" aria-hidden="true" />
            <span class="hex-coming-tooltip" role="tooltip">Coming Soon</span>
          `;
        } else {
          btn.title = item.zhName;
          btn.setAttribute('aria-label', `${item.zhName} (${item.enName})`);
          btn.innerHTML = `
            <span class="hex-portrait-clip">
              <img src="${item.portrait}" alt="${item.zhName}" loading="lazy" />
              <span class="hex-role-caption">${item.zhName}</span>
            </span>
            <img class="hex-frame-overlay" src="../assets/gui/hex-class-frame-pointy.png" alt="" aria-hidden="true" />
          `;
        }

        const hit = btn.querySelector('.hex-portrait-clip');
        if (hit) {
          hit.addEventListener('pointerenter', () => {
            btn.classList.add('is-hovered');
            playHoverChime();
          });
          hit.addEventListener('pointerleave', () => {
            btn.classList.remove('is-hovered');
          });
        }
        btn.addEventListener('click', () => {
          state.selectedRoleIdx = idx;
          renderRosterDetail(idx, true);
        });
        row.appendChild(btn);
      }

      el.honeycombGrid.appendChild(row);
    });
  }

  el.honeycombGrid.addEventListener('keydown', (event) => {
    const button = event.target.closest('.hex-roster-btn');
    if (!button) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const neighbor = event.key === 'ArrowLeft' ? button.previousElementSibling : button.nextElementSibling;
      neighbor?.focus();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      const row = button.parentElement;
      const neighborRow = event.key === 'ArrowUp' ? row.previousElementSibling : row.nextElementSibling;
      if (!neighborRow) return;
      const center = (item) => {
        const rect = item.getBoundingClientRect();
        return rect.left + rect.width / 2;
      };
      const x = center(button);
      let distance = Infinity;
      let nearest;
      for (const neighbor of neighborRow.children) {
        const nextDistance = Math.abs(center(neighbor) - x);
        if (nextDistance < distance) {
          distance = nextDistance;
          nearest = neighbor;
        }
      }
      nearest?.focus();
    }
  });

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
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setEntranceLayout(playing) {
    const stage = el.live2dStageLayer;
    const container = playing ? el.rosterScene : el.heroIllustStage;
    if (stage.parentElement !== container) container.append(stage);
    stage.classList.toggle('is-entrance', playing);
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
    state.live2dEnabled = !state.live2dEnabled;
    el.btnToggleLive2D.setAttribute('aria-pressed', String(state.live2dEnabled));
    el.btnToggleLive2D.querySelector('span').textContent = state.live2dEnabled ? '動態立繪：開' : '靜態立繪';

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
    const role = ROLES[state.selectedRoleIdx];
    showAnimatedRole(role, true);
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
    el.detailLore.scrollTop = 0;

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
      .map((sk) => {
        const passive = sk.name.endsWith('（被動）');
        const name = passive ? sk.name.slice(0, -4) : sk.name;
        const tag = passive ? '被動' : sk.cd > 0 ? `CD ${sk.cd}` : '無冷卻';
        return `
          <li class="skill-item">
            <span>${name}</span>
            <span class="skill-cd">${tag}</span>
          </li>
        `;
      })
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
    if (!el.modalCreate.hidden || !el.modalJoin.hidden) return;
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
  initHoneycombRoster();
  renderRosterDetail(null, false);
  syncScreenInput();
  startParticles();
  if (!touchInput.matches) setTimeout(() => el.nameInput.focus(), 250);
})();

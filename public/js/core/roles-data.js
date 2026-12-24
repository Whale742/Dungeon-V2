/* Dungeon Abyss 2.0 — Shared Authoritative Role Data Module
   Single source of truth for both Hall of Heroes (職業一覽) and Oath Hall (深淵誓約之廳).
   Base stats and skills match docs/ROLE_MANIFEST.json (Phase 0.5 / 1F.2). */
(() => {
  'use strict';

  const COMING_SOON_ILLUST = '../assets/characters/illustration/coming%20soon.png';

  const ROLES = [
    {
      id: 'warrior', zhName: '戰士', enName: 'Warrior', damageType: 'phys',
      hp: 120, atk: 8, def: 12, spd: 85,
      portrait: '../assets/characters/portraits/Warrior.webp',
      illustration: '../assets/characters/illustration/warrior.webp',
      lore: '以重甲與堅毅站穩最前線的鐵壁前衛，能以壁壘護盾守護團隊，或持雙手巨劍化作狂怒劈斬者。',
      traits: ['高防禦前衛', '護盾守護', '反擊型態'],
      skills: [
        { name: '基本斬擊', kind: 'basic', cd: 0 },
        { name: '堅定斬擊', kind: 'active', cd: 0 },
        { name: '堅定反擊', kind: 'passive', cd: 0 },
        { name: '壁壘守護', kind: 'active', cd: 2 },
        { name: '狂怒重劈', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '鋼鐵聖劍', icon: '../assets/equipment/exclusive/鋼鐵聖劍.webp' },
        { name: '荊棘重盾', icon: '../assets/equipment/exclusive/荊棘重盾.webp' },
        { name: '荊棘重鎧', icon: null },
        { name: '雙手劍', icon: '../assets/equipment/exclusive/雙手劍.webp' }
      ]
    },
    {
      id: 'mage', zhName: '法師', enName: 'Mage', damageType: 'mag',
      hp: 80, atk: 15, def: 0, spd: 100,
      portrait: '../assets/characters/portraits/Mage.webp',
      illustration: '../assets/characters/illustration/Mage.png',
      lore: '駕馭深淵奧術的高爆發施法者，以奧術爆破撕裂敵陣，並藉生命汲取維持續戰力。',
      traits: ['魔法爆發', '生命汲取', '高攻脆皮'],
      skills: [
        { name: '微光魔力', kind: 'basic', cd: 0 },
        { name: '奧術爆破', kind: 'active', cd: 2 },
        { name: '生命汲取', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '虛空魔杖', icon: '../assets/equipment/exclusive/虛空魔杖.webp' },
        { name: '大魔導護符', icon: '../assets/equipment/exclusive/大魔導護符.webp' },
        { name: '嗜血法袍', icon: '../assets/equipment/exclusive/嗜血法袍.webp' }
      ]
    },
    {
      id: 'archer', zhName: '弓箭手', enName: 'Archer', damageType: 'phys',
      hp: 80, atk: 14, def: 2, spd: 108,
      portrait: '../assets/characters/portraits/Archer.webp',
      illustration: '../assets/characters/illustration/Acher.png',
      lore: '精準標記敵人弱點並以箭雨壓制戰場的獵手，換裝改良型重弩後可切換為裝填齊射型態。',
      traits: ['群體箭雨', '弱點標記', '雙武器型態'],
      skills: [
        { name: '基本箭矢', kind: 'basic', cd: 0 },
        { name: '封鎖箭雨', kind: 'active', cd: 1 },
        { name: '標記射擊', kind: 'active', cd: 2 },
        { name: '弩箭齊射', kind: 'passive', cd: 0 }
      ],
      equips: [
        { name: '破甲獵弓', icon: '../assets/equipment/exclusive/破甲獵弓.webp' },
        { name: '靈巧披風', icon: '../assets/equipment/exclusive/靈巧披風.webp' },
        { name: '大天使重弓', icon: null },
        { name: '改良型重弩', icon: '../assets/equipment/exclusive/改良型重弩.webp' }
      ]
    },
    {
      id: 'assassin', zhName: '刺客', enName: 'Assassin', damageType: 'phys',
      hp: 50, atk: 16, def: 0, spd: 120,
      portrait: '../assets/characters/portraits/Assassin.webp',
      illustration: '../assets/characters/illustration/Assassin.png',
      lore: '隱沒於幽暗中的高暴擊斬首者，暗影刺殺暴擊即可刷新冷卻，並隨隊友攻勢連環暗影追擊。',
      traits: ['高速先手', '連環追擊', '極致單體'],
      skills: [
        { name: '雙匕切削', kind: 'basic', cd: 0 },
        { name: '暗影刺殺', kind: 'active', cd: 1 },
        { name: '暗影爆襲', kind: 'active', cd: 2 },
        { name: '暗影追擊', kind: 'passive', cd: 0 }
      ],
      equips: [
        { name: '染毒刺刃', icon: '../assets/equipment/exclusive/染毒刺刃.webp' },
        { name: '暗影皮甲', icon: '../assets/equipment/exclusive/暗影皮甲.webp' },
        { name: '赫米斯之靴', icon: '../assets/equipment/exclusive/赫米斯之靴.webp' }
      ]
    },
    {
      id: 'bard', zhName: '吟遊詩人', enName: 'Bard', damageType: 'mag',
      hp: 70, atk: 9, def: 4, spd: 105,
      portrait: '../assets/characters/portraits/Bard.webp',
      illustration: '../assets/characters/illustration/Bard.png',
      lore: '以豎琴頌歌治癒、鼓舞並喚回倒下夥伴的旅人；若執起妖精木提琴，則奏出令人失神的夜曲。',
      traits: ['團隊治癒', '行動提前', '條件甦生'],
      skills: [
        { name: '音波震盪', kind: 'basic', cd: 0 },
        { name: '治癒頌歌', kind: 'active', cd: 1 },
        { name: '狂熱協奏', kind: 'active', cd: 1 },
        { name: '甦生之歌', kind: 'passive', cd: 0 }
      ],
      equips: [
        { name: '精靈木豎琴', icon: '../assets/equipment/exclusive/精靈木豎琴.webp' },
        { name: '祝福絲綢袍', icon: '../assets/equipment/exclusive/祝福絲綢袍.webp' },
        { name: '妖精木提琴', icon: '../assets/equipment/exclusive/妖精木提琴.webp' }
      ]
    },
    {
      id: 'alchemist', zhName: '鍊金術士', enName: 'Alchemist', damageType: 'mag',
      hp: 70, atk: 10, def: 3, spd: 96,
      portrait: '../assets/characters/portraits/Alchemist.webp',
      illustration: '../assets/characters/illustration/Alchemist.png',
      lore: '操控元素試劑與持續異常狀態的狂熱學者，以不穩定燒瓶席捲全場，並能以命運試劑淨化危局。',
      traits: ['多層異常', '淨化輔助', '全場波及'],
      skills: [
        { name: '基礎試劑投擲', kind: 'basic', cd: 0 },
        { name: '不穩定試劑瓶', kind: 'active', cd: 0 },
        { name: '命運煉成試劑', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '賢者燒瓶', icon: '../assets/equipment/exclusive/賢者燒瓶.webp' },
        { name: '防護生化袍', icon: '../assets/equipment/exclusive/防護生化袍.webp' },
        { name: '精密滴管', icon: '../assets/equipment/exclusive/精密滴管.webp' }
      ]
    },
    {
      id: 'druid', zhName: '德魯伊', enName: 'Druid', damageType: 'phys',
      hp: 85, atk: 10, def: 6, spd: 98,
      portrait: '../assets/characters/portraits/Druid.webp',
      illustration: '../assets/characters/illustration/Druid.png',
      lore: '兼具巨熊、狼人與古樹多形態變身的自然行者，能召喚樹精與幼狼構築獨立行動的夥伴群。',
      traits: ['多態變身', '召喚夥伴', '均衡續戰'],
      skills: [
        { name: '自然打擊', kind: 'basic', cd: 0 },
        { name: '形態轉變', kind: 'active', cd: 0 },
        { name: '召喚小樹精', kind: 'active', cd: 0 },
        { name: '召喚幼狼', kind: 'active', cd: 0 }
      ],
      equips: [
        { name: '荒野守護符', icon: '../assets/equipment/exclusive/荒野守護符.webp' },
        { name: '自然共鳴', icon: '../assets/equipment/exclusive/自然共鳴.webp' },
        { name: '野獸招喚', icon: '../assets/equipment/exclusive/野獸招喚.webp' }
      ]
    },
    {
      id: 'paladin', zhName: '聖騎士', enName: 'Paladin', damageType: 'phys',
      hp: 90, atk: 8, def: 10, spd: 88,
      portrait: '../assets/characters/portraits/Paladin.webp',
      illustration: '../assets/characters/illustration/Paladin.png',
      lore: '以榮耀讚歌築起團隊聖光壁壘，並以聖光嘲諷吸引敵方怒火的誓約騎士。',
      traits: ['聖光護盾', '嘲諷坦護', '高仇恨值'],
      skills: [
        { name: '神聖打擊', kind: 'basic', cd: 0 },
        { name: '榮耀讚歌', kind: 'active', cd: 2 },
        { name: '聖光嘲諷', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '晨曦誓約重錘', icon: '../assets/equipment/exclusive/晨曦誓約重錘.webp' },
        { name: '受難代贖者聖鎧', icon: '../assets/equipment/exclusive/受難代贖者聖鎧.webp' },
        { name: '庇護之光軍旗', icon: '../assets/equipment/exclusive/庇護之光軍旗.webp' }
      ]
    },
    {
      id: 'gladiator', zhName: '角鬥士', enName: 'Gladiator', damageType: 'phys',
      hp: 85, atk: 12, def: 5, spd: 100,
      portrait: '../assets/characters/portraits/Gladiator.webp',
      illustration: '../assets/characters/illustration/gladiator-roster.png',
      lore: '免疫常規負面狀態的血戰狂徒，將治療與護盾轉化為鼓舞戰意，並可宣告 1v1 死鬥領域。',
      traits: ['單挑領域', '異常免疫', '血戰轉化'],
      skills: [
        { name: '鬥士斬擊', kind: 'basic', cd: 0 },
        { name: '血戰邀約', kind: 'active', cd: 0 },
        { name: '死鬥宣告', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '斯巴達破陣短劍', icon: '../assets/equipment/exclusive/斯巴達破陣短劍.webp' },
        { name: '染血的赤銅戰鎧', icon: '../assets/equipment/exclusive/染血的赤銅戰鎧.webp' },
        { name: '血砂角鬥士束帶', icon: '../assets/equipment/exclusive/血砂角鬥士束帶.webp' }
      ]
    },
    {
      id: 'stargazer', zhName: '觀星者', enName: 'Stargazer', damageType: 'mag',
      hp: 70, atk: 11, def: 2, spd: 102,
      portrait: '../assets/characters/portraits/Stargazer.webp',
      illustration: '../assets/characters/illustration/Stargazer.png',
      lore: '俯瞰星軌運行的深空觀測者，能延後結算關鍵瞬間、重塑冷卻時計並為隊友指引星象。',
      traits: ['冷卻重塑', '星象輔助', '單次鎖血'],
      skills: [
        { name: '星光引導', kind: 'basic', cd: 0 },
        { name: '天體觀測', kind: 'active', cd: 1 },
        { name: '星軌干涉', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '流浪占星師的斗篷', icon: '../assets/equipment/exclusive/流浪占星師的斗篷.webp' },
        { name: '赫密斯的星盤懷錶', icon: '../assets/equipment/exclusive/赫密斯的星盤懷錶.webp' },
        { name: '克卜勒的深空天眼', icon: '../assets/equipment/exclusive/克卜勒的深空天眼.webp' }
      ]
    },
    {
      id: 'dreamweaver', zhName: '織夢術士', enName: 'Dreamweaver', damageType: 'mag',
      hp: 75, atk: 10, def: 3, spd: 99,
      portrait: '../assets/characters/portraits/Dreamweaver.webp',
      illustration: '../assets/characters/illustration/Dreamweaver.png',
      lore: '遊走於清醒夢與虛構史頁之間的編織者，透過薛丁格之蝶與偽造殘夢翻轉戰局真偽。',
      traits: ['夢境轉換', '控場干擾', '機率翻轉'],
      skills: [
        { name: '恍惚編織', kind: 'basic', cd: 0 },
        { name: '清醒夢', kind: 'active', cd: 2 },
        { name: '偽造殘夢', kind: 'active', cd: 3 }
      ],
      equips: [
        { name: '命運的紡錘', icon: '../assets/equipment/exclusive/命運的紡錘.webp' },
        { name: '莫比烏斯的織機', icon: '../assets/equipment/exclusive/莫比烏斯的織機.webp' },
        { name: '偽史古卷', icon: '../assets/equipment/exclusive/偽史古卷.webp' }
      ]
    },
    {
      id: 'samurai', zhName: '武士', enName: 'Samurai', damageType: 'phys',
      hp: 80, atk: 13, def: 6, spd: 104,
      portrait: '../assets/characters/portraits/Samurai.png',
      illustration: '../assets/characters/illustration/Samurai.png',
      lore: '凝聚殘心刀勢的孤高劍客，以一刀兩斷與秘劍燕返斬破敵鋒，並能於受擊間架刀反擊。',
      traits: ['架刀反擊', '部分破防', '殘心爆發'],
      skills: [
        { name: '普通攻擊', kind: 'basic', cd: 0 },
        { name: '一刀兩斷', kind: 'active', cd: 1 },
        { name: '秘劍・燕返', kind: 'active', cd: 0 },
        { name: '狂刀反擊', kind: 'passive', cd: 0 }
      ],
      equips: [
        { name: '名刀・朧月', icon: '../assets/equipment/exclusive/名刀・朧月.webp' },
        { name: '殘心羽織', icon: '../assets/equipment/exclusive/殘心羽織.webp' },
        { name: '妖刀・村雨', icon: '../assets/equipment/exclusive/妖刀・村雨.webp' }
      ]
    },
    {
      id: 'sage', zhName: '智者', enName: 'Sage', damageType: 'phys',
      hp: 70, atk: 14, def: 0, spd: 94,
      portrait: '../assets/characters/portraits/Sgae.webp',
      illustration: '../assets/characters/illustration/Sage.png',
      lore: '以數理方程拆解戰場的異端學者，於假設與取樣間構建算式，在求解階段引發自動方程結算。',
      traits: ['方程結算', '均分破防', '階段演算'],
      skills: [
        { name: '基礎演算', kind: 'basic', cd: 0 },
        { name: '原子坍縮', kind: 'active', cd: 1 },
        { name: '慣性取樣', kind: 'active', cd: 1 },
        { name: '方程結算', kind: 'passive', cd: 0 }
      ],
      equips: [
        { name: '演算透鏡', icon: '../assets/equipment/exclusive/演算透鏡.webp' },
        { name: '慣性計算尺', icon: '../assets/equipment/exclusive/慣性計算尺.webp' },
        { name: '解題範本', icon: '../assets/equipment/exclusive/解題範本.webp' }
      ]
    },
    {
      id: 'augur', zhName: '卜者', enName: 'Augur', damageType: 'mag',
      hp: 70, atk: 10, def: 3, spd: 97,
      portrait: '../assets/characters/portraits/Augur.webp',
      illustration: '../assets/characters/illustration/Augur.png',
      lore: '干涉正逆位命運機率的占卜師，能與隊友繫結命債，並以凶兆逆位宣告敵人的災厄清算。',
      traits: ['機率干涉', '命債繫結', '逆位清算'],
      skills: [
        { name: '水晶折光', kind: 'basic', cd: 0 },
        { name: '命運繫結', kind: 'active', cd: 1 },
        { name: '凶兆逆位', kind: 'active', cd: 2 }
      ],
      equips: [
        { name: '無瑕紫晶球', icon: '../assets/equipment/exclusive/無瑕紫晶球.webp' },
        { name: '鎏金諭示牌盒', icon: '../assets/equipment/exclusive/鎏金諭示牌盒.webp' },
        { name: '禁忌厄運聖契', icon: '../assets/equipment/exclusive/禁忌厄運聖契.webp' }
      ]
    },
    {
      id: 'onmyoji', zhName: '陰陽師', enName: 'Onmyoji', damageType: 'mag',
      hp: 70, atk: 12, def: 0, spd: 106,
      portrait: '../assets/characters/portraits/Onmyoji.webp',
      illustration: '../assets/characters/illustration/Onmyoji.png',
      lore: '以硃砂引靈於敵身層層貼附攝魂咒符，並於先手時機高喝急急如律令引爆百符連鎖。',
      traits: ['符咒引爆', '老化減益', '連鎖爆發'],
      skills: [
        { name: '引符術', kind: 'basic', cd: 0 },
        { name: '五鬼攝魂符', kind: 'active', cd: 0 },
        { name: '百符引爆', kind: 'active', cd: 1 }
      ],
      equips: [
        { name: '硃砂引靈筆', icon: '../assets/equipment/exclusive/硃砂引靈筆.webp' },
        { name: '退魔水引狩衣', icon: '../assets/equipment/exclusive/退魔水引狩衣.webp' },
        { name: '八咫靈犀鏡', icon: '../assets/equipment/exclusive/八咫靈犀鏡.webp' }
      ]
    }
  ];

  const DIAMOND_ROW_COUNTS = [1, 2, 3, 4, 3, 2, 1]; // 16 slots = 15 roles + bottom "?" Coming Soon

  const MYSTERY_SLOT = {
    id: 'coming_soon',
    isMystery: true,
    zhName: '未知職業',
    enName: 'Coming Soon',
    damageType: 'mystery',
    lore: '深淵深處仍有尚未現身的同行者。第 16 位神祕職業正在籌備中，敬請期待後續揭曉（Coming Soon）。'
  };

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

  // Visual 6-axis radar profiles normalized solely for graphic display (0..1).
  // Core 3 axes (HP/ATK/DEF) derive directly from authoritative baseStats.
  const ROLE_RADAR_PROFILES = {
    warrior:     { util: 0.55, burst: 0.45, range: 0.30 },
    mage:        { util: 0.50, burst: 0.92, range: 0.90 },
    archer:      { util: 0.62, burst: 0.72, range: 0.95 },
    assassin:    { util: 0.40, burst: 0.96, range: 0.42 },
    bard:        { util: 0.96, burst: 0.35, range: 0.80 },
    alchemist:   { util: 0.88, burst: 0.66, range: 0.78 },
    druid:       { util: 0.82, burst: 0.56, range: 0.62 },
    paladin:     { util: 0.84, burst: 0.38, range: 0.35 },
    gladiator:   { util: 0.58, burst: 0.78, range: 0.32 },
    stargazer:   { util: 0.90, burst: 0.60, range: 0.86 },
    dreamweaver: { util: 0.86, burst: 0.58, range: 0.82 },
    samurai:     { util: 0.54, burst: 0.88, range: 0.38 },
    sage:        { util: 0.74, burst: 0.86, range: 0.74 },
    augur:       { util: 0.92, burst: 0.64, range: 0.78 },
    onmyoji:     { util: 0.72, burst: 0.90, range: 0.85 }
  };

  function computeRoleRadar(role) {
    if (!role || role.isMystery) return null;
    const p = ROLE_RADAR_PROFILES[role.id] || { util: 0.5, burst: 0.5, range: 0.5 };
    return [
      { label: '生命', value: Math.max(0.12, Math.min(1, role.hp / 120)) },
      { label: '攻擊', value: Math.max(0.12, Math.min(1, role.atk / 16)) },
      { label: '防禦', value: Math.max(0.10, Math.min(1, role.def / 12)) },
      { label: '爆發', value: p.burst },
      { label: '輔助', value: p.util },
      { label: '射程', value: p.range }
    ];
  }

  /**
   * Build a crisp bronze-and-iron hexagonal radar SVG string for a role.
   * @param {object|null} role
   * @returns {string}
   */
  function buildRadarSvg(role) {
    const cx = 100;
    const cy = 94;
    const rMax = 62;
    const axes = 6;
    const angleFor = (i) => (-Math.PI / 2) + (i * Math.PI * 2) / axes;

    const pt = (i, ratio) => {
      const a = angleFor(i);
      return [cx + Math.cos(a) * rMax * ratio, cy + Math.sin(a) * rMax * ratio];
    };

    const ringPath = (ratio) =>
      Array.from({ length: axes }, (_, i) => pt(i, ratio).map((n) => n.toFixed(1)).join(',')).join(' ');

    const labels = ['生命', '攻擊', '防禦', '爆發', '輔助', '射程'];
    const data = role ? computeRoleRadar(role) : null;
    const dataPoints = data
      ? data.map((d, i) => pt(i, d.value).map((n) => n.toFixed(1)).join(',')).join(' ')
      : ringPath(0.12);

    const gridLines = [0.33, 0.66, 1]
      .map((r) => `<polygon points="${ringPath(r)}" class="radar-grid-ring" />`)
      .join('');

    const spokes = Array.from({ length: axes }, (_, i) => {
      const [x, y] = pt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="radar-spoke" />`;
    }).join('');

    const labelNodes = labels
      .map((text, i) => {
        const [x, y] = pt(i, 1.24);
        return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" class="radar-label">${text}</text>`;
      })
      .join('');

    const dots = data
      ? data
          .map((d, i) => {
            const [x, y] = pt(i, d.value);
            return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" class="radar-dot" />`;
          })
          .join('')
      : '';

    return `
      <svg class="role-radar-svg" viewBox="0 0 200 188" role="img" aria-label="${role ? role.zhName + '六維雷達圖' : '尚未選擇職業雷達圖'}">
        ${gridLines}
        ${spokes}
        <polygon points="${dataPoints}" class="radar-data-poly${data ? '' : ' is-empty'}" />
        ${dots}
        ${labelNodes}
      </svg>
    `;
  }

  /**
   * Populate a container with the reusable 1-2-3-4-3-2-1 diamond honeycomb roster.
   */
  function buildHoneycombGrid(containerEl, opts = {}) {
    const onSelect = opts.onSelect || (() => {});
    const onHover = opts.onHover || (() => {});
    const showMystery = opts.showMystery !== false;
    const selectedIdx = opts.selectedIdx ?? null;

    containerEl.innerHTML = '';
    const entries = showMystery ? [...ROLES, MYSTERY_SLOT] : [...ROLES];
    let cursor = 0;

    DIAMOND_ROW_COUNTS.forEach((count) => {
      const row = document.createElement('div');
      row.className = 'hex-row';

      for (let i = 0; i < count; i++) {
        const idx = cursor++;
        const item = entries[idx];
        if (!item) continue;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'option';
        btn.dataset.slotIdx = String(idx);
        btn.dataset.roleId = item.id;
        btn.className = `hex-roster-btn${item.isMystery ? ' hex-roster-btn--mystery' : ''}${idx === selectedIdx ? ' is-selected' : ''}`;
        btn.setAttribute('aria-selected', String(idx === selectedIdx));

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
          btn.setAttribute('aria-label', `${item.zhName} (${item.enName})`);
          btn.innerHTML = `
            <span class="hex-portrait-clip">
              <img src="${item.portrait}" alt="${item.zhName}" loading="lazy" />
            </span>
            <img class="hex-frame-overlay" src="../assets/gui/hex-class-frame-pointy.png" alt="" aria-hidden="true" />
            <span class="hex-role-caption">${item.zhName}</span>
          `;
        }

        const hit = btn.querySelector('.hex-portrait-clip');
        if (hit) {
          hit.addEventListener('pointerenter', () => {
            btn.classList.add('is-hovered');
            onHover(idx, item);
          });
          hit.addEventListener('pointerleave', () => {
            btn.classList.remove('is-hovered');
          });
        }
        btn.addEventListener('click', () => {
          onSelect(idx, item);
        });
        row.appendChild(btn);
      }

      containerEl.appendChild(row);
    });
  }

  window.DUNGEON_ROLES_DATA = {
    COMING_SOON_ILLUST,
    ROLES,
    DIAMOND_ROW_COUNTS,
    MYSTERY_SLOT,
    ROLE_FLOOR_BOTTOM,
    computeRoleRadar,
    buildRadarSvg,
    buildHoneycombGrid
  };
})();

/**
 * Dungeon Abyss 2.0 — Standalone Battle UI Design Template & Sandbox Simulation
 * Isolated prototype route (/battle-test/). Does NOT touch production engine or formal specs.
 * Combat numbers here are sandbox placeholders solely for testing UI layout, CTB AV ordering,
 * 15-role party selection, cooldown-only turn flow (no AP system), targeting, and combat FX.
 */

const STATUS_ICONS = {
  shield: { name: '護盾', src: '/assets/icons/status/%E8%AD%B7%E7%9B%BE.webp' },
  burn: { name: '燃燒', src: '/assets/icons/status/%E7%87%83%E7%87%92.webp' },
  vulnerable: { name: '易傷', src: '/assets/icons/status/%E6%98%93%E5%82%B7.webp' },
  bleed: { name: '流血', src: '/assets/icons/status/%E6%B5%81%E8%A1%80.webp' },
  frenzy: { name: '狂熱', src: '/assets/icons/status/%E7%8B%82%E7%86%B1.webp' },
  guard: { name: '減傷', src: '/assets/icons/status/%E6%B8%9B%E5%82%B7.webp' },
  mark: { name: '破綻印記', src: '/assets/icons/status/%E7%A0%B4%E7%B6%BB%E5%8D%B0%E8%A8%98.webp' },
  poison: { name: '中毒', src: '/assets/icons/status/%E4%B8%AD%E6%AF%92.webp' },
  talisman: { name: '符咒', src: '/assets/icons/status/%E7%AC%A6%E5%92%92.webp' },
};

const ROLE_CATALOG = [
  {
    key: 'warrior',
    name: '戰士',
    dmgLabel: '物理',
    hp: 120,
    atk: 14,
    def: 12,
    spd: 85,
    shield: 18,
    portrait: '/assets/characters/portraits/Warrior.webp',
    sprite: '/assets/characters/illustration/warrior.webp',
    statuses: [{ key: 'guard', stacks: 2 }],
    skills: [
      { id: 'w_basic', name: '基本斬擊', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.0, desc: '對鎖定敵人造成基礎物理斬擊。' },
      { id: 'w_strike', name: '堅定斬擊', cdMax: 2, kind: 'phys', scope: 'enemy', power: 1.85, applyStatus: 'vulnerable', desc: '強力重斬並對目標附加易傷。' },
      { id: 'w_shield', name: '壁壘守護', cdMax: 2, kind: 'defense', scope: 'allies', shieldAmount: 24, applyStatus: 'guard', desc: '為我方全體展開 24 點護盾與減傷。' },
      { id: 'w_cleave', name: '狂怒重劈', cdMax: 3, kind: 'phys', scope: 'enemies', power: 1.45, desc: '橫掃右側所有敵方單位。' },
    ],
  },
  {
    key: 'mage',
    name: '法師',
    dmgLabel: '魔法',
    hp: 80,
    atk: 18,
    def: 3,
    spd: 90,
    shield: 0,
    portrait: '/assets/characters/portraits/Mage.webp',
    sprite: '/assets/characters/illustration/Mage.png',
    statuses: [],
    skills: [
      { id: 'm_basic', name: '微光魔力', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '射出穿透物理防禦的奧術微光。' },
      { id: 'm_drain', name: '生命汲取', cdMax: 2, kind: 'mag', scope: 'enemy', power: 1.5, lifesteal: 0.5, desc: '造成魔法傷害並回復等量一半生命。' },
      { id: 'm_blast', name: '奧術爆破', cdMax: 2, kind: 'mag', scope: 'enemies', power: 1.55, applyStatus: 'burn', desc: '轟擊全體敵人並附加燃燒效果。' },
      { id: 'm_barrier', name: '秘法護幕', cdMax: 2, kind: 'defense', scope: 'self', shieldAmount: 26, desc: '為自身凝結 26 點秘法護盾。' },
    ],
  },
  {
    key: 'archer',
    name: '弓箭手',
    dmgLabel: '物理',
    hp: 80,
    atk: 17,
    def: 4,
    spd: 110,
    shield: 0,
    portrait: '/assets/characters/portraits/Archer.webp',
    sprite: '/assets/characters/illustration/Acher.png',
    statuses: [],
    skills: [
      { id: 'a_basic', name: '基本箭矢', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.0, desc: '精準射擊單一敵方目標。' },
      { id: 'a_shot', name: '標記射擊', cdMax: 2, kind: 'mag', scope: 'enemy', power: 1.65, applyStatus: 'mark', desc: '貫穿目標並留下破綻印記。' },
      { id: 'a_rain', name: '封鎖箭雨', cdMax: 2, kind: 'phys', scope: 'enemies', power: 1.35, desc: '對敵方全體降下封鎖箭雨。' },
      { id: 'a_mend', name: '戰地包紮', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 20, desc: '為全體我方回復 20 點生命。' },
    ],
  },
  {
    key: 'assassin',
    name: '刺客',
    dmgLabel: '物理',
    hp: 65,
    atk: 20,
    def: 2,
    spd: 120,
    shield: 0,
    portrait: '/assets/characters/portraits/Assassin.webp',
    sprite: '/assets/characters/illustration/Assassin.png',
    statuses: [{ key: 'frenzy', stacks: 1 }],
    skills: [
      { id: 's_basic', name: '雙匕切削', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.05, applyStatus: 'bleed', desc: '快速連斬並附加流血效果。' },
      { id: 's_stab', name: '暗影刺殺', cdMax: 2, kind: 'phys', scope: 'enemy', power: 2.1, critBonus: 0.45, desc: '高暴擊突刺重創單一敵人。' },
      { id: 's_smoke', name: '暗影爆襲', cdMax: 2, kind: 'phys', scope: 'enemies', power: 1.4, applyStatus: 'mark', desc: '對敵方全體施放煙幕爆襲並標記破綻。' },
      { id: 's_evade', name: '影步蓄勢', cdMax: 2, kind: 'defense', scope: 'self', shieldAmount: 18, applyStatus: 'frenzy', desc: '獲得護盾並疊加狂熱。' },
    ],
  },
  {
    key: 'bard',
    name: '吟遊詩人',
    dmgLabel: '魔法',
    hp: 75,
    atk: 12,
    def: 4,
    spd: 100,
    shield: 0,
    portrait: '/assets/characters/portraits/Bard.webp',
    sprite: '/assets/characters/illustration/Bard.png',
    statuses: [],
    skills: [
      { id: 'b_basic', name: '音波震盪', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '釋放穿透防禦的音波衝擊。' },
      { id: 'b_heal', name: '治癒頌歌', cdMax: 1, kind: 'heal', scope: 'allies', healAmount: 24, desc: '奏響治癒樂章，回復我方全體生命。' },
      { id: 'b_buff', name: '狂熱協奏', cdMax: 3, kind: 'defense', scope: 'allies', shieldAmount: 16, applyStatus: 'frenzy', desc: '激勵我方全體獲得狂熱與護盾。' },
      { id: 'b_frenzy', name: '狂亂殺戮曲', cdMax: 3, kind: 'mag', scope: 'enemies', power: 1.5, applyStatus: 'vulnerable', desc: '對敵方全體演奏狂亂樂曲並附加易傷。' },
    ],
  },
  {
    key: 'alchemist',
    name: '鍊金術士',
    dmgLabel: '魔法',
    hp: 75,
    atk: 14,
    def: 4,
    spd: 95,
    shield: 0,
    portrait: '/assets/characters/portraits/Alchemist.webp',
    sprite: '/assets/characters/illustration/Alchemist.png',
    statuses: [],
    skills: [
      { id: 'alc_basic', name: '試劑投擲', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '投擲鍊金試劑造成魔法傷害。' },
      { id: 'alc_flask', name: '不穩定試劑瓶', cdMax: 1, kind: 'mag', scope: 'enemies', power: 1.35, applyStatus: 'poison', desc: '對敵方全體造成傷害並附加中毒。' },
      { id: 'alc_fate', name: '命運轉化', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 20, applyStatus: 'guard', desc: '為全體我方回復生命並賦予減傷。' },
      { id: 'alc_burn', name: '煉獄燃劑', cdMax: 2, kind: 'mag', scope: 'enemy', power: 1.75, applyStatus: 'burn', desc: '對單體敵人引爆高熱燒瓶並燃燒。' },
    ],
  },
  {
    key: 'druid',
    name: '德魯伊',
    dmgLabel: '物理',
    hp: 90,
    atk: 14,
    def: 6,
    spd: 100,
    shield: 0,
    portrait: '/assets/characters/portraits/Druid.webp',
    sprite: '/assets/characters/illustration/Druid.png',
    statuses: [],
    skills: [
      { id: 'dru_basic', name: '自然打擊', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.0, desc: '引導荒野之力打擊單一敵人。' },
      { id: 'dru_transform', name: '形態轉變', cdMax: 2, kind: 'defense', scope: 'self', shieldAmount: 28, applyStatus: 'frenzy', desc: '凝聚野性護甲並獲得狂熱狀態。' },
      { id: 'dru_treant', name: '樹精庇護', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 18, applyStatus: 'guard', desc: '喚出自然庇護回復全體生命與減傷。' },
      { id: 'dru_wolf', name: '群狼撲擊', cdMax: 2, kind: 'phys', scope: 'enemies', power: 1.35, applyStatus: 'bleed', desc: '召喚群狼撲擊敵方全體並流血。' },
    ],
  },
  {
    key: 'paladin',
    name: '聖騎士',
    dmgLabel: '物理',
    hp: 105,
    atk: 13,
    def: 10,
    spd: 95,
    shield: 16,
    portrait: '/assets/characters/portraits/Paladin.webp',
    sprite: '/assets/characters/illustration/Paladin.png',
    statuses: [{ key: 'guard', stacks: 1 }],
    skills: [
      { id: 'pal_basic', name: '神聖打擊', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.0, desc: '揮舞聖錘敲擊單一敵人。' },
      { id: 'pal_glory', name: '榮耀讚歌', cdMax: 2, kind: 'phys', scope: 'enemies', power: 1.35, applyStatus: 'mark', desc: '以聖光震擊全體敵人並標記破綻。' },
      { id: 'pal_grace', name: '代受恩典', cdMax: 2, kind: 'defense', scope: 'allies', shieldAmount: 26, applyStatus: 'guard', desc: '為全體我方展開聖光護盾與減傷。' },
      { id: 'pal_heal', name: '聖光撫慰', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 22, desc: '聖光降臨，回復我方全體生命。' },
    ],
  },
  {
    key: 'gladiator',
    name: '角鬥士',
    dmgLabel: '物理',
    hp: 95,
    atk: 16,
    def: 6,
    spd: 100,
    shield: 0,
    portrait: '/assets/characters/portraits/Gladiator.webp',
    sprite: '/assets/characters/illustration/Gladiator.png',
    statuses: [{ key: 'frenzy', stacks: 1 }],
    skills: [
      { id: 'g_basic', name: '鬥士斬擊', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.05, desc: '豪邁直斬鎖定敵人。' },
      { id: 'g_sac', name: '血戰邀約', cdMax: 1, kind: 'phys', scope: 'enemy', power: 1.75, applyStatus: 'bleed', desc: '以猛烈連擊重創目標並流血。' },
      { id: 'g_arena', name: '死鬥宣告', cdMax: 3, kind: 'phys', scope: 'enemy', power: 2.2, critBonus: 0.35, desc: '對目標發動高暴擊決鬥裁決。' },
      { id: 'g_roar', name: '戰吼振奮', cdMax: 2, kind: 'defense', scope: 'self', shieldAmount: 22, applyStatus: 'frenzy', desc: '激發鬥志獲得護盾與狂熱。' },
    ],
  },
  {
    key: 'stargazer',
    name: '觀星者',
    dmgLabel: '魔法',
    hp: 75,
    atk: 15,
    def: 3,
    spd: 92,
    shield: 0,
    portrait: '/assets/characters/portraits/Stargazer.webp',
    sprite: '/assets/characters/illustration/Stargazer.png',
    statuses: [],
    skills: [
      { id: 'sg_basic', name: '星光引導', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '召喚星芒貫穿目標防禦。' },
      { id: 'sg_obs', name: '天體觀測', cdMax: 1, kind: 'mag', scope: 'enemy', power: 1.65, applyStatus: 'mark', desc: '鎖定星軌弱點並附加破綻印記。' },
      { id: 'sg_clock', name: '星軌干涉', cdMax: 2, kind: 'defense', scope: 'allies', shieldAmount: 20, applyStatus: 'frenzy', desc: '干預時序，為我方展開護盾並振奮。' },
      { id: 'sg_fall', name: '星隕共鳴', cdMax: 3, kind: 'mag', scope: 'enemies', power: 1.6, desc: '引動星隕轟擊全體敵方單位。' },
    ],
  },
  {
    key: 'dreamweaver',
    name: '織夢術士',
    dmgLabel: '魔法',
    hp: 80,
    atk: 14,
    def: 4,
    spd: 88,
    shield: 0,
    portrait: '/assets/characters/portraits/Dreamweaver.webp',
    sprite: '/assets/characters/illustration/Dreamweaver.png',
    statuses: [],
    skills: [
      { id: 'dw_basic', name: '恍惚編織', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '以夢絲侵蝕單一敵方意識。' },
      { id: 'dw_fly', name: '薛丁格之蝶', cdMax: 2, kind: 'defense', scope: 'allies', shieldAmount: 22, desc: '編織幻夢屏障保護全體我方。' },
      { id: 'dw_false', name: '虛構歷史', cdMax: 3, kind: 'mag', scope: 'enemies', power: 1.45, applyStatus: 'vulnerable', desc: '改寫戰場記憶，對全體敵人附加易傷。' },
      { id: 'dw_mend', name: '清醒夢境', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 20, desc: '於夢境中緩緩修復隊友傷勢。' },
    ],
  },
  {
    key: 'samurai',
    name: '武士',
    dmgLabel: '物理',
    hp: 85,
    atk: 17,
    def: 6,
    spd: 102,
    shield: 0,
    portrait: '/assets/characters/portraits/Samurai.png',
    sprite: '/assets/characters/illustration/Samurai.png',
    statuses: [],
    skills: [
      { id: 'sa_basic', name: '居合斬', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.05, desc: '俐落拔刀斬擊單一敵人。' },
      { id: 'sa_cut', name: '一刀兩斷', cdMax: 1, kind: 'phys', scope: 'enemy', power: 1.8, critBonus: 0.3, desc: '凝氣一閃，對敵人造成高額斬擊。' },
      { id: 'sa_tsubame', name: '秘劍・燕返', cdMax: 2, kind: 'phys', scope: 'enemies', power: 1.5, applyStatus: 'bleed', desc: '疾風連斬全體敵方並留下刀傷。' },
      { id: 'sa_stance', name: '殘心架勢', cdMax: 2, kind: 'defense', scope: 'self', shieldAmount: 20, applyStatus: 'guard', desc: '收刀蓄勢，獲得護盾與減傷。' },
    ],
  },
  {
    key: 'sage',
    name: '智者',
    dmgLabel: '物理',
    hp: 75,
    atk: 17,
    def: 3,
    spd: 94,
    shield: 0,
    portrait: '/assets/characters/portraits/Sgae.webp',
    sprite: '/assets/characters/illustration/Sage.png',
    statuses: [],
    skills: [
      { id: 'sge_basic', name: '基礎演算', cdMax: 0, kind: 'phys', scope: 'enemy', power: 1.0, desc: '精準推演彈道打擊單一敵人。' },
      { id: 'sge_deduce', name: '原子坍縮', cdMax: 1, kind: 'phys', scope: 'enemy', power: 1.85, applyStatus: 'vulnerable', desc: '收束力場重創目標並附加易傷。' },
      { id: 'sge_induce', name: '慣性取樣', cdMax: 1, kind: 'phys', scope: 'enemies', power: 1.3, applyStatus: 'mark', desc: '對敵方全體取樣並留下破綻印記。' },
      { id: 'sge_eq', name: '方程結算', cdMax: 3, kind: 'mag', scope: 'enemies', power: 1.65, desc: '結算全場變量，造成全體高額傷害。' },
    ],
  },
  {
    key: 'augur',
    name: '卜者',
    dmgLabel: '魔法',
    hp: 75,
    atk: 15,
    def: 4,
    spd: 100,
    shield: 0,
    portrait: '/assets/characters/portraits/Augur.webp',
    sprite: '/assets/characters/illustration/Augur.png',
    statuses: [],
    skills: [
      { id: 'aug_basic', name: '水晶折光', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, desc: '以水晶折射星光打擊單體。' },
      { id: 'aug_bind', name: '命運繫結', cdMax: 1, kind: 'defense', scope: 'allies', shieldAmount: 20, applyStatus: 'guard', desc: '以命運絲線連結隊友，賦予護盾與減傷。' },
      { id: 'aug_reckon', name: '凶兆逆位', cdMax: 2, kind: 'mag', scope: 'enemies', power: 1.5, applyStatus: 'vulnerable', desc: '翻轉厄運牌面，對全體敵人施加易傷。' },
      { id: 'aug_bless', name: '吉兆祝禱', cdMax: 2, kind: 'heal', scope: 'allies', healAmount: 22, desc: '降下吉兆祝福，回復全體我方生命。' },
    ],
  },
  {
    key: 'onmyoji',
    name: '陰陽師',
    dmgLabel: '魔法',
    hp: 75,
    atk: 16,
    def: 3,
    spd: 110,
    shield: 0,
    portrait: '/assets/characters/portraits/Onmyoji.webp',
    sprite: '/assets/characters/illustration/Onmyoji.png',
    statuses: [],
    skills: [
      { id: 'onm_basic', name: '引符術', cdMax: 0, kind: 'mag', scope: 'enemy', power: 1.0, applyStatus: 'talisman', desc: '飛符擊中敵人並貼附符咒。' },
      { id: 'onm_tal', name: '五鬼攝魂符', cdMax: 1, kind: 'mag', scope: 'enemy', power: 1.6, applyStatus: 'talisman', desc: '以攝魂靈符重創單體並疊加符咒。' },
      { id: 'onm_det', name: '百符引爆', cdMax: 2, kind: 'mag', scope: 'enemies', power: 1.6, applyStatus: 'burn', desc: '引爆場上靈符，對全體敵人造成燃燒爆發。' },
      { id: 'onm_ward', name: '結界張開', cdMax: 2, kind: 'defense', scope: 'allies', shieldAmount: 22, desc: '展開陰陽結界保護全體隊友。' },
    ],
  },
];

const ENEMY_TEMPLATES = [
  {
    id: 'enemy_wolf',
    name: '深淵裂牙魔狼',
    side: 'enemy',
    hp: 95,
    maxHp: 95,
    shield: 0,
    atk: 15,
    def: 4,
    spd: 108,
    portrait: '/assets/characters/forms/druid/%E7%8B%BC%E4%BA%BA.webp',
    sprite: '/assets/characters/forms/druid/%E7%8B%BC%E4%BA%BA.webp',
    statuses: [],
    intent: { label: '撕咬 16', dmg: 16, kind: 'phys', scope: 'ally' },
  },
  {
    id: 'enemy_treant',
    name: '腐化遠古樹魔',
    side: 'enemy',
    hp: 135,
    maxHp: 135,
    shield: 20,
    atk: 13,
    def: 9,
    spd: 78,
    portrait: '/assets/characters/forms/druid/%E9%81%A0%E5%8F%A4%E6%A8%B9%E7%B2%BE.webp',
    sprite: '/assets/characters/forms/druid/%E9%81%A0%E5%8F%A4%E6%A8%B9%E7%B2%BE.webp',
    statuses: [{ key: 'guard', stacks: 1 }],
    intent: { label: '纏繞掃擊 12', dmg: 12, kind: 'mag', scope: 'allies' },
  },
  {
    id: 'enemy_bear',
    name: '黑鐵巨熊守衛',
    side: 'enemy',
    hp: 115,
    maxHp: 115,
    shield: 12,
    atk: 17,
    def: 7,
    spd: 92,
    portrait: '/assets/characters/forms/druid/%E5%B7%A8%E7%86%8A.webp',
    sprite: '/assets/characters/forms/druid/%E5%B7%A8%E7%86%8A.webp',
    statuses: [],
    intent: { label: '重掌拍擊 19', dmg: 19, kind: 'phys', scope: 'ally' },
  },
];

const state = {
  selectedRoleKeys: ['warrior', 'mage', 'assassin'],
  draftRoleKeys: ['warrior', 'mage', 'assassin'],
  virtualTime: 0,
  units: [],
  activeUnitId: null,
  selectedTargetId: null,
  highlightedUnitId: null,
  isBusy: false,
  battleOver: false,
  logs: [],
  tooltipTimer: null,
};

const els = {
  backdropImg: document.getElementById('backdropImg'),
  roundBadge: document.getElementById('roundBadge'),
  timeBadge: document.getElementById('timeBadge'),
  turnBanner: document.getElementById('turnBanner'),
  btnOpenRoster: document.getElementById('btnOpenRoster'),
  backdropSelect: document.getElementById('backdropSelect'),
  btnDemoFx: document.getElementById('btnDemoFx'),
  btnResetBattle: document.getElementById('btnResetBattle'),
  speedList: document.getElementById('speedList'),
  battleStage: document.getElementById('battleStage'),
  sideAllies: document.getElementById('sideAllies'),
  sideEnemies: document.getElementById('sideEnemies'),
  floatingLayer: document.getElementById('floatingLayer'),
  activePortrait: document.getElementById('activePortrait'),
  activeName: document.getElementById('activeName'),
  activeStats: document.getElementById('activeStats'),
  activeTurnNote: document.getElementById('activeTurnNote'),
  skillBar: document.getElementById('skillBar'),
  btnToggleLog: document.getElementById('btnToggleLog'),
  btnCloseLog: document.getElementById('btnCloseLog'),
  logDrawer: document.getElementById('logDrawer'),
  logList: document.getElementById('logList'),
  btnEndTurn: document.getElementById('btnEndTurn'),
  skillTooltip: document.getElementById('skillTooltip'),
  tooltipTitle: document.getElementById('tooltipTitle'),
  tooltipDesc: document.getElementById('tooltipDesc'),
  rosterModal: document.getElementById('rosterModal'),
  rosterGrid: document.getElementById('rosterGrid'),
  rosterCount: document.getElementById('rosterCount'),
  btnRandomRoles: document.getElementById('btnRandomRoles'),
  btnCancelRoster: document.getElementById('btnCancelRoster'),
  btnApplyRoster: document.getElementById('btnApplyRoster'),
  resultBanner: document.getElementById('resultBanner'),
  resultTitle: document.getElementById('resultTitle'),
  resultSub: document.getElementById('resultSub'),
  btnPlayAgain: document.getElementById('btnPlayAgain'),
};

function createAllyFromRole(role) {
  return {
    id: `ally_${role.key}`,
    name: role.name,
    side: 'ally',
    hp: role.hp,
    maxHp: role.hp,
    shield: role.shield || 0,
    atk: role.atk,
    def: role.def,
    spd: role.spd,
    portrait: role.portrait,
    sprite: role.sprite,
    statuses: role.statuses.map((s) => ({ ...s })),
    skills: role.skills.map((sk) => ({ ...sk, cd: 0 })),
    intent: null,
    av: Math.round(10000 / role.spd),
  };
}

function cloneEnemy(template) {
  return {
    ...template,
    statuses: template.statuses.map((s) => ({ ...s })),
    skills: [],
    intent: template.intent ? { ...template.intent } : null,
    av: Math.round(10000 / template.spd),
  };
}

function getLivingUnits(side = null) {
  return state.units.filter((u) => u.hp > 0 && (!side || u.side === side));
}

function getUnit(id) {
  return state.units.find((u) => u.id === id) || null;
}

function sortByActionValue(units) {
  return [...units].sort((a, b) => {
    if (a.av !== b.av) return a.av - b.av;
    if (a.spd !== b.spd) return b.spd - a.spd;
    return a.side === 'ally' ? -1 : 1;
  });
}

function addLog(text) {
  const round = Math.floor(state.virtualTime / 100) + 1;
  state.logs.unshift(`[R${round} T${state.virtualTime}] ${text}`);
  if (state.logs.length > 40) state.logs.pop();
  renderLog();
}

function initBattle(roleKeys = state.selectedRoleKeys) {
  state.selectedRoleKeys = [...roleKeys];
  state.virtualTime = 0;
  state.isBusy = false;
  state.battleOver = false;
  state.logs = [];
  els.resultBanner.hidden = true;
  els.btnOpenRoster.textContent = `選擇職業 (${state.selectedRoleKeys.length}/4)`;

  const allies = state.selectedRoleKeys
    .map((key) => ROLE_CATALOG.find((r) => r.key === key))
    .filter(Boolean)
    .map(createAllyFromRole);

  const enemies = ENEMY_TEMPLATES.map(cloneEnemy);
  state.units = [...allies, ...enemies];
  state.selectedTargetId = enemies[0] ? enemies[0].id : null;

  const squadNames = allies.map((a) => a.name).join('、');
  addLog(`沙盒開局：我方隊伍【${squadNames}】出戰。`);
  advanceToNextActor(false);
}

function advanceToNextActor(resetPrevious = true) {
  if (checkBattleEnd()) return;

  if (resetPrevious && state.activeUnitId) {
    const prev = getUnit(state.activeUnitId);
    if (prev && prev.hp > 0) {
      prev.av = Math.round(10000 / prev.spd);
    }
  }

  const living = sortByActionValue(getLivingUnits());
  if (!living.length) return;

  const minAv = living[0].av;
  if (minAv > 0) {
    state.virtualTime += minAv;
    for (const unit of living) {
      unit.av = Math.max(0, unit.av - minAv);
    }
  }

  const next = sortByActionValue(getLivingUnits())[0];
  state.activeUnitId = next.id;

  if (next.side === 'ally') {
    for (const sk of next.skills) {
      if (sk.cd > 0) sk.cd -= 1;
    }
    ensureValidTarget();
    addLog(`${next.name} 進入行動回合。`);
    renderAll();
  } else {
    renderAll();
    runEnemyTurn(next);
  }
}

function ensureValidTarget() {
  const livingEnemies = getLivingUnits('enemy');
  if (!livingEnemies.length) {
    state.selectedTargetId = null;
    return;
  }
  const current = getUnit(state.selectedTargetId);
  if (!current || current.hp <= 0 || current.side !== 'enemy') {
    state.selectedTargetId = livingEnemies[0].id;
  }
}

function applyStatus(unit, statusKey, stacks = 1) {
  if (!statusKey || !STATUS_ICONS[statusKey]) return;
  const existing = unit.statuses.find((s) => s.key === statusKey);
  if (existing) {
    existing.stacks = Math.min(9, existing.stacks + stacks);
  } else {
    unit.statuses.push({ key: statusKey, stacks });
  }
}

function dealDamage(attacker, target, rawDamage, kind = 'phys', critChance = 0.2) {
  const isCrit = Math.random() < critChance;
  const defMitigation = kind === 'mag' ? 0 : Math.floor(target.def * 0.35);
  const vulnMult = target.statuses.some((s) => s.key === 'vulnerable') ? 1.25 : 1;
  const guardMult = target.statuses.some((s) => s.key === 'guard') ? 0.85 : 1;

  let dmg = Math.max(2, Math.round((rawDamage - defMitigation) * vulnMult * guardMult));
  if (isCrit) dmg = Math.round(dmg * 1.5);

  let remaining = dmg;
  if (target.shield > 0) {
    const absorbed = Math.min(target.shield, remaining);
    target.shield -= absorbed;
    remaining -= absorbed;
  }
  target.hp = Math.max(0, target.hp - remaining);

  spawnFloatingNumber(target.id, `-${dmg}`, isCrit ? 'crit' : kind);
  triggerUnitClass(target.id, 'is-hit', 300);

  return { dmg, isCrit };
}

function applyHeal(target, amount) {
  const healed = Math.min(target.maxHp - target.hp, amount);
  target.hp += healed;
  spawnFloatingNumber(target.id, `+${amount}`, 'heal');
  return healed;
}

function applyShield(target, amount) {
  target.shield = Math.min(target.maxHp, target.shield + amount);
  spawnFloatingNumber(target.id, `+${amount}`, 'shield');
}

function executeAllySkill(skillId, explicitTargetId = null) {
  if (state.isBusy || state.battleOver) return;
  const actor = getUnit(state.activeUnitId);
  if (!actor || actor.side !== 'ally') return;

  const skill = actor.skills.find((s) => s.id === skillId);
  if (!skill || skill.cd > 0) return;

  if (explicitTargetId) {
    state.selectedTargetId = explicitTargetId;
  }
  ensureValidTarget();

  state.isBusy = true;
  if (skill.cdMax > 0) skill.cd = skill.cdMax + 1;

  triggerUnitClass(actor.id, 'is-lunge-right', 260);

  if (skill.scope === 'enemy') {
    const target = getUnit(state.selectedTargetId);
    if (target && target.hp > 0) {
      const { dmg, isCrit } = dealDamage(actor, target, actor.atk * skill.power, skill.kind, 0.2 + (skill.critBonus || 0));
      if (skill.applyStatus) applyStatus(target, skill.applyStatus, 1);
      if (skill.lifesteal) applyHeal(actor, Math.max(4, Math.round(dmg * skill.lifesteal)));
      addLog(`${actor.name} 使用「${skill.name}」命中 ${target.name}，造成 ${dmg}${isCrit ? '（暴擊）' : ''} 傷害。`);
    }
  } else if (skill.scope === 'enemies') {
    const enemies = getLivingUnits('enemy');
    let total = 0;
    for (const enemy of enemies) {
      const { dmg } = dealDamage(actor, enemy, actor.atk * skill.power, skill.kind, 0.15);
      if (skill.applyStatus) applyStatus(enemy, skill.applyStatus, 1);
      total += dmg;
    }
    addLog(`${actor.name} 施放全體技能「${skill.name}」，合計造成 ${total} 傷害。`);
  } else if (skill.scope === 'allies') {
    const allies = getLivingUnits('ally');
    for (const ally of allies) {
      if (skill.shieldAmount) applyShield(ally, skill.shieldAmount);
      if (skill.healAmount) applyHeal(ally, skill.healAmount);
      if (skill.applyStatus) applyStatus(ally, skill.applyStatus, 1);
    }
    addLog(`${actor.name} 施放「${skill.name}」，支援全體我方。`);
  } else if (skill.scope === 'self') {
    if (skill.shieldAmount) applyShield(actor, skill.shieldAmount);
    if (skill.applyStatus) applyStatus(actor, skill.applyStatus, 1);
    addLog(`${actor.name} 施放「${skill.name}」，強化自身狀態。`);
  }

  ensureValidTarget();
  renderAll();

  setTimeout(() => {
    state.isBusy = false;
    if (checkBattleEnd()) return;
    advanceToNextActor(true);
  }, 380);
}

function runEnemyTurn(enemy) {
  state.isBusy = true;
  setTimeout(() => {
    if (state.battleOver || enemy.hp <= 0) {
      state.isBusy = false;
      return;
    }

    const allies = getLivingUnits('ally');
    if (!allies.length) {
      state.isBusy = false;
      checkBattleEnd();
      return;
    }

    triggerUnitClass(enemy.id, 'is-lunge-left', 260);
    const intent = enemy.intent || { label: '撕擊 14', dmg: 14, kind: 'phys', scope: 'ally' };

    if (intent.scope === 'allies') {
      for (const ally of allies) {
        dealDamage(enemy, ally, intent.dmg, intent.kind, 0.1);
      }
      addLog(`${enemy.name} 發動「${intent.label}」，橫掃我方全體。`);
    } else {
      const target = allies[Math.floor(Math.random() * allies.length)];
      const { dmg } = dealDamage(enemy, target, intent.dmg, intent.kind, 0.15);
      addLog(`${enemy.name} 發動「${intent.label}」，對 ${target.name} 造成 ${dmg} 傷害。`);
    }

    renderAll();

    setTimeout(() => {
      state.isBusy = false;
      advanceToNextActor(true);
    }, 440);
  }, 420);
}

function checkBattleEnd() {
  const aliveAllies = getLivingUnits('ally').length;
  const aliveEnemies = getLivingUnits('enemy').length;

  if (aliveEnemies === 0) {
    state.battleOver = true;
    els.resultTitle.textContent = '深淵掃蕩勝利';
    els.resultSub.textContent = `共歷經 ${Math.floor(state.virtualTime / 100) + 1} 輪次，可切換其他職業繼續測試介面。`;
    els.resultBanner.hidden = false;
    renderAll();
    return true;
  }

  if (aliveAllies === 0) {
    state.battleOver = true;
    els.resultTitle.textContent = '遠征隊伍全滅';
    els.resultSub.textContent = '沙盒戰鬥結束，點擊下方重新部署測試隊伍。';
    els.resultBanner.hidden = false;
    renderAll();
    return true;
  }

  return false;
}

function triggerUnitClass(unitId, className, durationMs) {
  const el = document.querySelector(`[data-unit-id="${unitId}"]`);
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  setTimeout(() => el.classList.remove(className), durationMs);
}

function spawnFloatingNumber(unitId, text, variant = 'phys') {
  const unitEl = document.querySelector(`[data-unit-id="${unitId}"]`);
  if (!unitEl) return;

  const stageRect = els.battleStage.getBoundingClientRect();
  const unitRect = unitEl.getBoundingClientRect();
  const jitterX = (Math.random() - 0.5) * 36;
  const x = unitRect.left - stageRect.left + unitRect.width * 0.5 + jitterX;
  const y = unitRect.top - stageRect.top + unitRect.height * 0.32;

  const node = document.createElement('span');
  node.className = `float-number float-number--${variant}`;
  node.textContent = text;
  node.style.left = `${Math.round(x)}px`;
  node.style.top = `${Math.round(y)}px`;
  els.floatingLayer.appendChild(node);

  setTimeout(() => node.remove(), 480);
}

function renderTopHud() {
  const round = Math.floor(state.virtualTime / 100) + 1;
  els.roundBadge.textContent = `輪次 ${round}`;
  els.timeBadge.textContent = `時間 ${state.virtualTime}`;

  const active = getUnit(state.activeUnitId);
  if (state.battleOver) {
    els.turnBanner.textContent = '戰鬥結束';
  } else if (active) {
    els.turnBanner.textContent = active.side === 'ally'
      ? `我方回合 ${active.name}`
      : `敵方行動 ${active.name}`;
  }
}

function renderSpeedRail() {
  const ordered = sortByActionValue(getLivingUnits());
  els.speedList.innerHTML = '';

  for (const unit of ordered) {
    const isActive = unit.id === state.activeUnitId;
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = [
      'speed-node',
      unit.side === 'ally' ? 'speed-node--ally' : 'speed-node--enemy',
      isActive ? 'speed-node--active' : '',
    ].filter(Boolean).join(' ');
    btn.setAttribute('aria-label', `${unit.name} 行動值 ${unit.av}`);

    btn.innerHTML = `
      <span class="speed-node__avatar-wrap">
        <img class="speed-node__avatar" src="${unit.portrait}" alt="${unit.name}" />
        <span class="speed-node__faction">${unit.side === 'ally' ? '我' : '敵'}</span>
      </span>
      <span class="speed-node__av-col">
        <span class="speed-node__av">${unit.av}</span>
        ${isActive ? '<span class="speed-node__tag">行動</span>' : ''}
      </span>
    `;

    btn.addEventListener('mouseenter', () => setHighlightedUnit(unit.id));
    btn.addEventListener('mouseleave', () => setHighlightedUnit(null));
    btn.addEventListener('focus', () => setHighlightedUnit(unit.id));
    btn.addEventListener('blur', () => setHighlightedUnit(null));
    btn.addEventListener('click', () => {
      if (unit.side === 'enemy' && unit.hp > 0) {
        state.selectedTargetId = unit.id;
        renderBattlefield();
      }
    });

    li.appendChild(btn);
    els.speedList.appendChild(li);
  }
}

function setHighlightedUnit(unitId) {
  state.highlightedUnitId = unitId;
  document.querySelectorAll('.actor-unit').forEach((node) => {
    node.classList.toggle('is-highlighted', node.dataset.unitId === unitId);
  });
}

function buildStatusChipsHtml(statuses) {
  if (!statuses || !statuses.length) return '';
  return statuses
    .slice(0, 4)
    .map((st) => {
      const icon = STATUS_ICONS[st.key];
      if (!icon) return '';
      return `
        <span class="status-chip" title="${icon.name} x${st.stacks}">
          <img class="status-chip__img" src="${icon.src}" alt="${icon.name}" />
          <span class="status-chip__stacks">${st.stacks}</span>
        </span>
      `;
    })
    .join('');
}

function createActorElement(unit) {
  const isActing = unit.id === state.activeUnitId;
  const isTargeted = unit.side === 'enemy' && unit.id === state.selectedTargetId;
  const isHighlighted = unit.id === state.highlightedUnitId;
  const hpRatio = Math.max(0, Math.min(1, unit.hp / unit.maxHp));
  const shieldRatio = Math.max(0, Math.min(1, (unit.shield || 0) / unit.maxHp));
  const lowHp = hpRatio > 0 && hpRatio <= 0.35;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.dataset.unitId = unit.id;
  btn.className = [
    'actor-unit',
    unit.side === 'ally' ? 'actor-unit--ally' : 'actor-unit--enemy',
    isActing ? 'is-acting' : '',
    isTargeted ? 'is-targeted' : '',
    isHighlighted ? 'is-highlighted' : '',
    unit.hp <= 0 ? 'is-defeated' : '',
  ].filter(Boolean).join(' ');

  btn.setAttribute(
    'aria-label',
    `${unit.name} 生命 ${unit.hp}/${unit.maxHp}${unit.shield > 0 ? ` 護盾 ${unit.shield}` : ''}`
  );

  btn.innerHTML = `
    <div class="actor-unit__figure-wrap">
      ${unit.side === 'enemy' && unit.hp > 0 && unit.intent ? `<span class="actor-unit__intent">${unit.intent.label}</span>` : ''}
      <div class="actor-unit__pedestal" aria-hidden="true"></div>
      <img class="actor-unit__sprite" src="${unit.sprite}" alt="${unit.name}" draggable="false" />
      ${unit.side === 'enemy' ? `
        <span class="actor-unit__reticle" aria-hidden="true">
          <span class="actor-unit__reticle-tag">鎖定目標</span>
        </span>
      ` : ''}
    </div>
    <div class="unit-plate">
      <div class="unit-plate__header">
        <span class="unit-plate__name">${unit.name}</span>
        <span class="unit-plate__hp-text">${unit.hp}/${unit.maxHp}${unit.shield > 0 ? ` (+${unit.shield})` : ''}</span>
      </div>
      <div class="hp-track">
        <span class="hp-track__fill ${lowHp ? 'hp-track__fill--warn' : ''}" style="--hp-ratio: ${hpRatio};"></span>
        <span class="hp-track__shield" style="--shield-ratio: ${shieldRatio};"></span>
      </div>
      <div class="unit-plate__footer">
        <span class="unit-plate__hp-text">速 ${unit.spd}</span>
        <span class="status-row">${buildStatusChipsHtml(unit.statuses)}</span>
      </div>
    </div>
  `;

  btn.addEventListener('click', () => {
    if (unit.side === 'enemy' && unit.hp > 0) {
      state.selectedTargetId = unit.id;
      renderBattlefield();
    }
  });

  return btn;
}

function renderBattlefield() {
  els.sideAllies.innerHTML = '';
  els.sideEnemies.innerHTML = '';

  for (const unit of state.units) {
    const node = createActorElement(unit);
    if (unit.side === 'ally') {
      els.sideAllies.appendChild(node);
    } else {
      els.sideEnemies.appendChild(node);
    }
  }
}

function showTooltipDelayed(skill) {
  clearTimeout(state.tooltipTimer);
  state.tooltipTimer = setTimeout(() => {
    const cdText = skill.cdMax > 0 ? `冷卻 ${skill.cdMax} 回合` : '無冷卻';
    els.tooltipTitle.textContent = `${skill.name}（${cdText}）`;
    els.tooltipDesc.textContent = skill.desc;
    els.skillTooltip.hidden = false;
  }, 260);
}

function hideTooltip() {
  clearTimeout(state.tooltipTimer);
  els.skillTooltip.hidden = true;
}

function renderCommandDock() {
  const active = getUnit(state.activeUnitId);
  const isAllyTurn = Boolean(active && active.side === 'ally' && !state.battleOver);

  if (active) {
    els.activePortrait.src = active.portrait;
    els.activePortrait.alt = active.name;
    els.activeName.textContent = active.name;
    els.activeStats.textContent = `HP ${active.hp}/${active.maxHp} 攻 ${active.atk} 速 ${active.spd}`;
    els.activeTurnNote.textContent = active.side === 'ally'
      ? '點擊技能即可對鎖定目標施放'
      : '敵方行動中，請稍候';
  }

  els.btnEndTurn.disabled = !isAllyTurn || state.isBusy;
  els.skillBar.innerHTML = '';

  const skillOwner = isAllyTurn ? active : getLivingUnits('ally')[0];
  if (!skillOwner) return;

  const typeLabelMap = {
    phys: '物理',
    mag: '魔法',
    defense: '防禦',
    heal: '治癒',
  };
  const scopeLabelMap = {
    enemy: '單體',
    enemies: '全體',
    allies: '我方全體',
    self: '自身',
  };

  skillOwner.skills.forEach((skill, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const disabled = !isAllyTurn || state.isBusy || skill.cd > 0;
    btn.className = 'skill-btn';
    btn.disabled = disabled;

    const cdBadge = skill.cdMax > 0 ? `CD ${skill.cdMax}` : '無冷卻';

    btn.innerHTML = `
      <span class="skill-btn__top">
        <span class="skill-btn__hotkey">${idx + 1}</span>
        <span class="skill-btn__cost">${cdBadge}</span>
      </span>
      <span class="skill-btn__name">${skill.name}</span>
      <span class="skill-btn__meta">
        <span class="skill-btn__type--${skill.kind}">${typeLabelMap[skill.kind]} ${scopeLabelMap[skill.scope]}</span>
        <span>${skill.cd > 0 ? `冷卻 ${skill.cd}` : '就緒'}</span>
      </span>
      ${skill.cd > 0 ? `<span class="skill-btn__cd-overlay" aria-hidden="true">${skill.cd}</span>` : ''}
    `;

    btn.addEventListener('mouseenter', () => showTooltipDelayed(skill));
    btn.addEventListener('mouseleave', hideTooltip);
    btn.addEventListener('focus', () => showTooltipDelayed(skill));
    btn.addEventListener('blur', hideTooltip);

    btn.addEventListener('click', () => {
      hideTooltip();
      if (!disabled) executeAllySkill(skill.id);
    });

    els.skillBar.appendChild(btn);
  });
}

function renderRosterModal() {
  els.rosterGrid.innerHTML = '';
  els.rosterCount.textContent = `已選擇 ${state.draftRoleKeys.length} / 4 位`;
  els.btnApplyRoster.disabled = state.draftRoleKeys.length === 0;

  for (const role of ROLE_CATALOG) {
    const pickIdx = state.draftRoleKeys.indexOf(role.key);
    const isPicked = pickIdx !== -1;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `role-pick-card ${isPicked ? 'is-picked' : ''}`;
    btn.setAttribute('aria-pressed', String(isPicked));

    btn.innerHTML = `
      <img class="role-pick-card__img" src="${role.portrait}" alt="${role.name}" />
      <span class="role-pick-card__body">
        <span class="role-pick-card__name">${role.name}</span>
        <span class="role-pick-card__meta">${role.dmgLabel} 速 ${role.spd}</span>
      </span>
      ${isPicked ? `<span class="role-pick-card__order">${pickIdx + 1}</span>` : ''}
    `;

    btn.addEventListener('click', () => {
      if (isPicked) {
        if (state.draftRoleKeys.length > 1) {
          state.draftRoleKeys = state.draftRoleKeys.filter((k) => k !== role.key);
        }
      } else if (state.draftRoleKeys.length < 4) {
        state.draftRoleKeys = [...state.draftRoleKeys, role.key];
      } else {
        // Replace oldest pick so switching stays effortless
        state.draftRoleKeys = [...state.draftRoleKeys.slice(1), role.key];
      }
      renderRosterModal();
    });

    els.rosterGrid.appendChild(btn);
  }
}

function openRosterModal() {
  state.draftRoleKeys = [...state.selectedRoleKeys];
  renderRosterModal();
  els.rosterModal.hidden = false;
}

function closeRosterModal() {
  els.rosterModal.hidden = true;
}

function renderLog() {
  els.logList.innerHTML = '';
  for (const line of state.logs) {
    const li = document.createElement('li');
    li.className = 'log-drawer__item';
    li.textContent = line;
    els.logList.appendChild(li);
  }
}

function renderAll() {
  renderTopHud();
  renderSpeedRail();
  renderBattlefield();
  renderCommandDock();
}

function cycleTarget(delta) {
  const enemies = getLivingUnits('enemy');
  if (!enemies.length) return;
  const idx = enemies.findIndex((e) => e.id === state.selectedTargetId);
  const nextIdx = (idx + delta + enemies.length) % enemies.length;
  state.selectedTargetId = enemies[nextIdx].id;
  renderBattlefield();
}

function runDemoFx() {
  const enemies = getLivingUnits('enemy');
  const allies = getLivingUnits('ally');
  if (enemies[0]) {
    spawnFloatingNumber(enemies[0].id, '-38', 'crit');
    triggerUnitClass(enemies[0].id, 'is-hit', 300);
  }
  if (enemies[1]) {
    setTimeout(() => spawnFloatingNumber(enemies[1].id, '-21', 'mag'), 110);
  }
  if (allies[0]) {
    setTimeout(() => spawnFloatingNumber(allies[0].id, '+24', 'heal'), 180);
  }
  addLog('已觸發浮動傷害與治療特效預覽。');
}

// Wire controls
els.btnOpenRoster.addEventListener('click', openRosterModal);
els.btnCancelRoster.addEventListener('click', closeRosterModal);
els.rosterModal.addEventListener('click', (e) => {
  if (e.target === els.rosterModal) closeRosterModal();
});

els.btnRandomRoles.addEventListener('click', () => {
  const shuffled = [...ROLE_CATALOG].sort(() => Math.random() - 0.5);
  state.draftRoleKeys = shuffled.slice(0, 3).map((r) => r.key);
  renderRosterModal();
});

els.btnApplyRoster.addEventListener('click', () => {
  if (!state.draftRoleKeys.length) return;
  closeRosterModal();
  initBattle(state.draftRoleKeys);
});

els.backdropSelect.addEventListener('change', (e) => {
  els.backdropImg.src = e.target.value;
});

els.btnDemoFx.addEventListener('click', runDemoFx);
els.btnResetBattle.addEventListener('click', () => initBattle(state.selectedRoleKeys));
els.btnPlayAgain.addEventListener('click', () => initBattle(state.selectedRoleKeys));

els.btnEndTurn.addEventListener('click', () => {
  if (state.isBusy || state.battleOver) return;
  const active = getUnit(state.activeUnitId);
  if (active && active.side === 'ally') {
    addLog(`${active.name} 跳過本回合。`);
    advanceToNextActor(true);
  }
});

els.btnToggleLog.addEventListener('click', () => {
  const willOpen = els.logDrawer.hidden;
  els.logDrawer.hidden = !willOpen;
  els.btnToggleLog.setAttribute('aria-expanded', String(willOpen));
});

els.btnCloseLog.addEventListener('click', () => {
  els.logDrawer.hidden = true;
  els.btnToggleLog.setAttribute('aria-expanded', 'false');
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !els.rosterModal.hidden) {
    closeRosterModal();
    return;
  }
  if (!els.rosterModal.hidden) return;
  if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;

  if (e.key >= '1' && e.key <= '4') {
    const active = getUnit(state.activeUnitId);
    if (active && active.side === 'ally') {
      const sk = active.skills[Number(e.key) - 1];
      if (sk) executeAllySkill(sk.id);
    }
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    cycleTarget(1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    cycleTarget(-1);
  } else if (e.key.toLowerCase() === 'e') {
    els.btnEndTurn.click();
  } else if (e.key.toLowerCase() === 'r') {
    initBattle(state.selectedRoleKeys);
  }
});

initBattle(state.selectedRoleKeys);

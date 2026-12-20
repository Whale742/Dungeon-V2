# V1 重要設計來源對照表 (`SOURCE_MAP.md`)

- **原始專案**：`https://github.com/Whale742/dungeon.git`
- **Branch / Commit SHA**：`main` @ `70243eadd5a9265312f4c29d0e08aedb66de6bcd`
- **取得時間**：`2026-12-20T21:54:17+08:00`

| 原始檔案路徑 | 主要函式 / 資料定義 | 關鍵行號範圍 | 相關測試 | 相依關係 | 封存位置 / 狀態 |
|---|---|---|---|---|---|
| `game/stats.js` | `INITIAL_STATS`, `resolveStats`, `resolveSkillAttack`, `mitigateDirectDamage`, `skillValue`, `crossbowAllocations` | `1-94` | `Room.test.js`, `sage-equation-attack.test.js` | 被 `Room.js`, `role-mechanics.js`, `druid.js` 引用 | `archive/v1/role-logic/stats.js`（已封存） |
| `game/constants.js` | `CLASSES`, `LOOT_TABLE`, `LEADER_SKILLS`, `ROLE_DETAILS`, `GAME_BALANCE`, `getActionPriority`, `getPlayerSkills`, `calculateShopBuyPrice` | `9-376`, `954-1401`, `1961-2254`, `2444-2496` | `Room.test.js`, `LeaderCopy.test.js` | 載入時合併 `role-config.js`, `role-copy.js`, `v2-copy.json` | `archive/v1/role-logic/constants.js`（已封存） |
| `game/role-config.js` | `NEW_CLASSES`, `NEW_LOOT`, `NEW_ROLE_DETAILS`（後 8 職業） | `1-93` | `Room.test.js` | 併入 `constants.js` | `archive/v1/role-logic/role-config.js`（已封存） |
| `game/role-copy.js` | `PHASE81_COPY`（織夢、觀星、角鬥、武士、智者文案） | `1-114` | `Room.test.js`, `LeaderCopy.test.js` | 併入 `constants.js` | `archive/v1/role-logic/role-copy.js`（已封存） |
| `game/v2-copy.json` | 全部 15 職業運行期覆寫文案 | `1-502` | `LeaderCopy.test.js` | 啟動時覆寫 `CLASSES` 與 `ROLE_DETAILS` | `archive/v1/role-logic/v2-copy.json`（已封存） |
| `game/role-mechanics.js` | `phase8Methods`（織夢、觀星、角鬥、武士、智者、聖騎、卜者、戰士被動反擊） | `1-1201` | `Room.test.js`, `sage-equation-attack.test.js` | 混入 `Room.prototype` | `archive/v1/role-logic/role-mechanics.js`（已封存） |
| `game/Room.js` | 回合流程、傷害／護盾／超量、前 7 職業與陰陽師技能、隊長技、事件鉤子 | `1563-2908`, `5117-7860` | `Room.test.js`（共 3894 行） | 核心耦合大檔（8450 行），僅供規則追溯 | `archive/v1/role-logic/Room.js`（已封存並標註範圍） |
| `game/onmyoji.js` | `TALISMAN_TYPES`, `attachTalisman`, `ageTalismans`, `distributeLeaderTalismans` | `1-69` | `Room.test.js:793-845`, `combat-lab.test.js:534-538` | 被 `Room.js`, `boss-resistance.js` 引用 | `archive/v1/role-logic/onmyoji.js`（已封存） |
| `game/druid.js` | `rollDruidForm`, `enterBearForm`, `restoreBearForm` | `1-24` | `Room.test.js:3142-3220` | 被 `Room.js` 引用 | `archive/v1/role-logic/druid.js`（已封存） |
| `game/assassin.js` | `ASSASSIN_BALANCE`, `assassinCritRate`, `getAssassinFollowUpCap`, `isAssassinHidden` | `1-29` | `Room.test.js:1384,1463,1863` | 被 `Room.js`, `enemy-mechanics.js` 引用 | `archive/v1/role-logic/assassin.js`（已封存） |
| `game/boss-resistance.js` | `rollBonusResistance`, `getBossResistance` | `1-39` | `boss-resistance-talisman.test.js` | 與卜者、弓箭手、陰陽師交互 | `archive/v1/role-logic/boss-resistance.js`（已封存） |
| `game/enemy-mechanics.js` | 敵人攻擊管線、夥伴攔截與 DOT、狀態清單 | `130-553` | `Room.test.js` | 含聖騎／德魯伊／刺客／角鬥士互動 | `archive/v1/role-logic/enemy-mechanics.js`（已封存） |
| `game/combat-schema.js` | `companionSnapshot`, 狀態快照、卜者結果排序 | `1-324` | `Room.test.js`, `combat-lab.test.js` | 前後端呈現契約 | `archive/v1/role-logic/combat-schema.js`（已封存） |
| `public/js/presentation/*.js` | 18 個職業與共用演出腳本（含武士、智者、織夢、觀星、卜者、陰陽師、角鬥士等） | 全檔 | `combat-lab.test.js` | 透過 `player-battlefield.js` 調度 | `archive/v1/presentations/js/presentation/`（已封存） |
| `public/css/presentation/*.css` | 5 個演出樣式檔 | 全檔 | — | 搭配演出腳本 | `archive/v1/presentations/css/presentation/`（已封存） |
| `public/js/combat/{player-battlefield,portrait-status-fx,sage-resource-hud,samurai-soul-hud}.js` | 戰場演出舞台與職業專屬 HUD | 全檔 | `combat-lab.test.js` | 與演出腳本高度相依 | `archive/v1/presentations/js/combat/`（已封存） |
| `public/js/audio/sfx-assets.js` | `SFX_ASSETS`, `SFX_ALIASES`, `SFX_PRESENTATION_PROFILES` | `1-135` | `AssetPaths.test.js` | 搭配 `presentation-core.js` | `archive/v1/presentations/js/audio/sfx-assets.js`（已封存） |
| `specs/prototypes/*.html` | 5 個獨立 HTML 演出原型（卜者、武士、陰陽師、智者） | 全檔 | — | 武士切圖與演出原始設計來源 | `archive/v1/prototypes/`（已封存） |
| `specs/equipment/專屬裝備.md` | 專屬裝備歷史設計稿 | `1-115` | — | 與現行實作多處矛盾，見 `KNOWN_ISSUES.md` | `archive/v1/role-logic/specs-exclusive-equipment.md`（已封存） |

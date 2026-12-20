# 聖騎士 (`paladin`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（神聖打擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人
- **傷害公式**：`Math.floor(applyFateBlessing(p, Math.round(1 + 0.5 * P)) * bardDmgMultiplier)`（初始 `5`）→ `phys`。
- **護盾獲取（`Room.js:5871-5882`）**：依實際扣除敵人 HP `Math.min(monsterHpBefore, dmg) * 2` 獲得永久護盾（`turns = Infinity`，`kind = 'paladin_basic'`）。若聖騎士為隊長，改為**全體存活友軍**獲得等量護盾。

## 2. 主動技能 1 — `pal_glory`（榮耀讚歌）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / `phys` / CD `2` / Priority `3` / 單體敵人 + 自身／下回合全隊
- **當回合立即效果（`Room.js:6705-6721`）**：
  - 自身獲得 `applyFateBlessing(p, Math.round(0.5 * H))`（初始 `45`）2 回合護盾（`kind='paladin_glory_self'`）。
  - 標記 `paladinGloryCastedRound = battleRound` 開始追蹤本回合全隊（含自己與德魯伊夥伴）對敵人造成的實際 HP 扣減總量 `paladinGloryTrackedDamage`。
  - 對目標造成 `Math.floor(applyFateBlessing(p, Math.round(7 + P)) * bardDmgMultiplier)`（初始 `15`）物理傷害。
- **下回合初團隊回響（`role-mechanics.js:541-558`，需聖騎士存活）**：
  - `gloryShield = Math.floor(tracked * 0.70)`。
  - 負面檢定：`40%`（裝備 `pal_cuirass` 降為 `15%`，經卜者 `interveneNegative`）機率使 `gloryShield = Math.floor(gloryShield * 0.50)`。
  - 上限 `Math.min(gloryShield, p.maxHp)`，賦予全隊 2 回合 `kind='paladin_glory'` 護盾。
  - **榮耀增傷（`Room.js:5592`）**：任何角色持有 `paladin_glory` 護盾時，行動獲得 `1.20x` 傷害乘區。

## 3. 主動技能 2 — `pal_grace`（代受恩典）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / CD `2` / Priority `3` / 指定 1 名存活友軍
- **持續效果（2 回合）**：
  - 聖騎士自身直接承傷與轉移承傷享 `15%` 減傷（`Math.floor(dmg * 0.85)`；注意 `enemy-mechanics.js:236` 未檢核 `targetId` 且無 15% 轉移減傷，見 `KNOWN_ISSUES.md`）。
  - 攔截並 100% 轉移被守護者所受敵方傷害、流血與鍊金腐蝕／DOT，累計實際承傷 `interceptedDamage`。
- **2 回合結束轉盾（`role-mechanics.js:559-575`，需聖騎士存活）**：`50%` 機率（經 `interveneNegative(50)`）獲得 `Math.floor(interceptedDamage * 0.50)` 之 2 回合 `paladin_grace` 護盾。

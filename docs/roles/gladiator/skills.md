# 角鬥士 (`gladiator`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`（含 `gladiatorInspirationAttack(p)`，上限 +40）。

## 1. 普通攻擊 — `basic`（鬥士斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(4 + 0.5 * P)) * bardDmgMultiplier)`（初始 `10`）→ `phys`。

## 2. 場外 1 技 — `g_sacrifice`（血戰邀約）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（無自損 HP）
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(3 + P)) * bardDmgMultiplier)`（初始 `15`）→ `phys`。
- **邀戰（`gladiatorChallenge`）**：命中有效傷害且目標存活時，本回合對該敵人鎖定權重 `1.5x`，且該敵人直接攻擊角鬥士時額外獲得 `+1` 鬥志（每回合上限 1 次，獨立於基礎受擊鬥志）。裝備 `g_xiphos` 時命中與反擊各再 `+1` 鬥志。

## 3. 場外 2 技 — `g_arena`（死鬥宣告）
- **類型 / 冷卻 / 優先級**：`BUFF` / CD `2` / Priority `4`
- **效果（`role-mechanics.js:492-511`）**：預約下回合初進入 1 回合「死亡角鬥場」（`until = battleRound`）。進場時不修改雙方基礎屬性，將 `recoveredHp = Math.max(0, p.maxHp - p.hp)` 存入 `arena.bloodsong` 緩衝池（先於 `tempHp`／`HP` 吸收傷害；不直接修改 `p.hp`）。場內僅角鬥士與目標敵人可行動，雙方攻擊均無視防禦與抗性（真實結算）。

## 4. 場內 1 技 — `g_sacrifice`（血殺重擊，`cooldownKey: 'arena_g_sacrifice'`）
- **類型 / 冷卻 / 優先級**：`OFFENSIVE` / `phys` / CD `0` / Priority `8`
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(10 + 2 * P + rage * (6 + 0.6 * P))) * bardDmgMultiplier)`（依施放前 `rage` 計算；命中 +1 鬥志）。

## 5. 場內 2 技 — `g_arena`（浴血裁決，`cooldownKey: 'arena_g_arena'`）
- **類型 / 冷卻 / 優先級**：`OFFENSIVE` / `phys` / CD `0` / Priority `4`
- **消耗與公式**：消耗全部 `arena.bloodsong`（`cost = recoverySpent ? 0 : bloodsong`，不扣減 `p.hp`，確保 `p.hp >= 1`），造成 `Math.floor(applyFateBlessing(p, Math.round(15 + P + (has('g_cingulum') ? 2 : 1.5) * cost)) * bardDmgMultiplier)`（命中 +1 鬥志）。

## 6. 離場結算與凱旋（`triumph`，`role-mechanics.js:448-474`）
- 回合結束或角鬥士陣亡時退出角鬥場：若角鬥士存活，剩餘 `arena.bloodsong` 實際補回 `p.hp`（不超過 `maxHp`），消耗全部 `rage` 歸零，賦予所有其他隊友持續 2 回合之 `triumph` 傷害加成：`Math.round(200 * consumedRage / (consumedRage + 5.6))`%（`floor(raw * (1 + val/100))`，不套用於智者方程）。

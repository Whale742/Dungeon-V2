# 觀星者 (`stargazer`) — 技能完整規格

> 基礎計算變數：`M = ATK_base + MAtk_gear`，`ATK_base` 為基礎攻擊力。

## 1. 普通攻擊 — `basic`（星光引導）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人
- **公式**：`Math.floor(applyFateBlessing(p, Math.round(1 + 0.8 * M)) * bardDmgMultiplier)`（初始 `10`）→ `mag`。

## 2. 主動技能 1 — `sg_observe`（天體觀測・深空探索）
- **類型 / 冷卻 / 優先級**：`BUFF` / `mag` / CD `1` / Priority `7`
- **機率分佈**：
  - 無 `sg_eye`：`star` 60% / `planet` 10% / `galaxy` 10% / `blackhole` 10% / `boundary` 10%。
  - 有 `sg_eye`：移除 `star`；`planet` / `galaxy` / `blackhole` / `boundary` 各 25%（強化版）。
- **五種天體公式（`role-mechanics.js:826-852`）**：
  - **`star`（發現星座）**：`Math.floor(applyFateBlessing(p, Math.round(5 + 1.5 * M)) * bardDmgMultiplier)` 魔法（初始 `22`；與 `v2-copy.json` 15 矛盾）。
  - **`planet`（發現星球）**：基礎 `Math.round(3 + 2 * M)`（25）+ 10% 暈眩；強化 `Math.round(2 + 3 * M)`（35）+ 30% 暈眩（經卜者 `intervenePositive` 與敵方效果抗性）。
  - **`galaxy`（發現星系）**：全體存活隊友本回合 `ATK_base` 增加 `Math.round(ATK_base * (enhanced ? 1.5 : 1))`（1 回合；注意取 `ATK_base` 而非 `M`）。
  - **`blackhole`（發現黑洞）**：對目標造成 `true` 傷害（基礎 `Math.round(M)` = 11、強化 `Math.round(2.5 * M)` = 28，**不套用 `applyFateBlessing` 與 `bardDmgMultiplier`**）；無 `sg_eye` 時全體存活友軍各受 `5` 點真實傷害。
  - **`boundary`（發現宇宙邊界）**：選取當前 HP 最低之 1 名（強化 2 名）友軍賦予永久 `boundary`（`until = Infinity`）：致死時強制保留 `1 HP`（`Room.js:2393`，**觸發後不移除**，持續整場戰鬥；`sage_confusion` 除外）。若觀星者為隊長則標記 `stargazerBoundaryScoutedNext = true`。

## 3. 主動技能 2 — `sg_clock`（星軌干涉・時計重塑）
- **類型 / 冷卻 / 優先級**：`BUFF` / CD `2` / Priority `4`
- **機率分佈**：無 `sg_watch` 為 70% `accelerate` / 10% `reset` / 10% `overload` / 10% `nothing`；有 `sg_watch` 為 50% / 25% / 25% / 0%。
- **效果（延後至標準冷卻寫入後執行 `p8Cooldowns`，`role-mechanics.js:1018-1024`）**：
  - `accelerate`：全隊存活成員所有 `cd > 0` 技能冷卻 `-1`。
  - `reset`：全隊存活成員所有技能冷卻歸 `0`。
  - `overload`：全隊存活成員所有 `cd > 0` 技能冷卻 `+1`，並立即賦予 1 回合 `overload`（下次非普攻、非方程、非真傷技能附加 `Math.round(1 + 0.35 * M)` 傷害，每次行動限 1 次）。
  - `nothing`：無效果。

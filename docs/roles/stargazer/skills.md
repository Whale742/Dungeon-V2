# 觀星者 (`stargazer`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`，`ATK_base` 為基礎攻擊力。

## 1. 普通攻擊 — `basic`（星光引導）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `mag` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(1 + 0.8 * M)`（初始 `10`）→ `mag`。

## 2. 主動技能 1 — `sg_observe`（天體觀測・深空探索）
- **類型 / 冷卻 / 優先級**：`BUFF` / `mag` / CD `1` / Priority `7`
- **機率分佈**：無 `sg_eye` 為 `star` 60% / 其餘四者各 10%；有 `sg_eye` 移除 `star`，其餘四者各 25%（強化版）。
- **五天體公式（依 V1 正式程式定案）**：
  - **`star`（發現星座）**：`Math.round(5 + 1.5 * M)`（初始 `22`）`mag`。
  - **`planet`（發現星球）**：基礎 `Math.round(3 + 2 * M)`（25）+ 10% 暈眩；強化 `Math.round(2 + 3 * M)`（35）+ 30% 暈眩（經卜者 `intervenePositive` 與敵方效果抗性）。
  - **`galaxy`（發現星系）**：全體存活隊友 `ATK_base` 增加 `Math.round(ATK_base * (enhanced ? 1.5 : 1))`（1 回合）。
  - **`blackhole`（發現黑洞）**：對目標實例（`instanceId`）造成 `true` 傷害（基礎 `Math.round(M)` = 11、強化 `Math.round(2.5 * M)` = 28，不套用 `applyFateBlessing` 與 `bardDmgMultiplier`）；無 `sg_eye` 時全隊各受 `5` 點真實傷害（友軍／自身傷害來源分類見 `TDD-002` / `TDD-003`）。
  - **`boundary`（發現宇宙邊界）**：選取當前 HP 最低之 1 名（強化 2 名）友軍賦予整場永久 `boundary`（致死鎖 `1 HP`；生命保護優先級待 `TDD-003`）。原隊長揭露標記已移除（DEC-09）。

## 3. 主動技能 2 — `sg_clock`（星軌干涉・時計重塑）
- **類型 / 冷卻 / 優先級**：`BUFF` / CD `2` / Priority `4`
- **機率分佈**：無 `sg_watch` 為 70% `accelerate` / 10% `reset` / 10% `overload` / 10% `nothing`；有 `sg_watch` 為 50% / 25% / 25% / 0%。
- **效果（延後至標準冷卻寫入後執行）**：`accelerate`（cd>0 減 1）、`reset`（全歸 0）、`overload`（cd>0 加 1 並賦予 1 回合非普攻／非方程／非真傷技能附加 `Math.round(1 + 0.35 * M)` 傷害，每次行動限 1 次）、`nothing`（無效）。

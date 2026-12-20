# 聖騎士 (`paladin`) — 技能完整規格

> **規格狀態**：`basic` 與 `pal_glory` 為 `CONFIRMED`；`pal_grace` 改版方向已 `CONFIRMED`（DEC-10），具體嘲諷數值／公式為 `PENDING_DESIGN`（`TDD-006`）。  
> 基礎計算變數：`P = ATK_base + PAtk_gear`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（神聖打擊）— `CONFIRMED`
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **傷害公式**：`Math.round(1 + 0.5 * P)`（初始 `5`）→ `phys`。
- **護盾獲取**：依實際扣除敵人 HP `actualHpLoss * 2` 獲得自身永久護盾（`turns = Infinity`，`kind = 'paladin_basic'`；原隊長技全體化已移除 DEC-09）。

## 2. 主動技能 1 — `pal_glory`（榮耀讚歌）— `CONFIRMED`（DEC-20）
- **類型 / 冷卻 / 優先級 / 目標**：`BUFF` / `phys` / CD `2` / Priority `3` / 單體敵人（依 `instanceId`）+ 自身／下回合全隊
- **當回合立即效果**：
  - 自身獲得 `Math.round(0.5 * H)`（初始 `45`，受命運加護加成）2 回合護盾（`kind='paladin_glory_self'`）。**此當回合自身護盾不受 40% 隨機減半影響（DEC-20）**。
  - 開始追蹤本回合全隊（含自己與德魯伊夥伴）對敵人造成的實際 HP 扣減總量 `paladinGloryTrackedDamage`。
  - 對目標造成 `Math.round(7 + P)`（初始 `15`）物理傷害。
- **下回合初團隊護盾（需聖騎士存活）**：
  - 基礎團隊護盾 `Math.floor(tracked * 0.70)`；維持 `40%`（裝備 `pal_cuirass` 降為 `15%`，經卜者 `interveneNegative`）機率減少 `50%`（DEC-20）；上限 `p.maxHp`。
  - 賦予全隊 2 回合 `kind='paladin_glory'` 護盾；持有此護盾期間全傷害 `1.20x`。

## 3. 主動技能 2 — `pal_grace`（庇護改版為提高嘲諷）— 方向 `CONFIRMED` / 數值 `PENDING_DESIGN`（DEC-10）
- **類型 / 冷卻 / 優先級**：`BUFF` / CD `2` / Priority `3` / 自身（不再指定單一隊友）
- **已確認新版規則（DEC-10）**：
  - **已移除**：指定隊友庇護、強制攔截友軍攻擊、傷害與負面狀態轉移至聖騎士、以及原本與庇護轉移綁定之 15% 專屬減傷與攔截轉盾。
  - **新版方向**：施放後提高聖騎士的嘲諷值或被敵人選為攻擊目標的權重；嘲諷於敵人決定攻擊目標時生效，且**不等同於無條件強制攻擊**。
- **待 TDD 討論（`TDD-006` `PENDING_DESIGN`）**：具體嘲諷提升數值、持續回合、目標選擇權重公式、以及特殊敵人是否能無視嘲諷。

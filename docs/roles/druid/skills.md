# 德魯伊 (`druid`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`P = ATK_base + PAtk_gear`，`D = DEF`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（依形態切換）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式（`stats.js:57,63-66`）**：人形／樹精 `Math.round(5 + 0.5 * P)`（10）；狼人 `Math.round(10 + 2.5 * P)`（35）；巨熊 `Math.round(10 + 1.0 * P)`（20）；休眠樹無法行動（夥伴仍共擊）。

## 2. 主動技能 1 — `dru_transform`（形態轉變）
- **類型 / 冷卻 / 優先級**：`TRANSFORM` / CD `0`（變身期間禁用） / Priority `6`
- **隨機池（`druid.js:3-7`）**：無 `dru_beast` 為 50% `werewolf` / 50% `treant`；有 `dru_beast` 為各 1/3 `werewolf` / `treant` / `bear`；持續 `2` 回合。
- **狼人**：暫扣 `20% maxHp`（結束還原），變身當下立即發動一次 `dru_claw`（`Math.round(10 + 2.5 * P)` 物理攻擊）。
- **遠古樹精**：獲得 `Math.round(0.85 * H)`（72）2 回合護盾、自身承傷 `-30%`、分攤隊友 `50%` 傷害（分攤部分再享 30% 減傷；非角鬥場）；首次致死鎖 `1 HP` 轉 `tree` 1 回合並下回合暈眩。
- **巨熊（依 V1 正式程式 `Room.js:6614-6617` 定案）**：`maxHp` 與 `hp` 增加 `Math.round(2 * D)`（結束／死亡還原，存活保底 1 HP），**變身當下不觸發立即攻擊**。

## 3. 主動技能 2/3 — 召喚夥伴（上限 3 隻，Priority `6`，CD `0`）
- **`dru_summon_treant`**：`maxHp = Math.floor(10 + p.maxHp * 0.25) + (has('dru_resonance') ? 5 : 0)`（31／36），`atk = 1`（依 V1 正式程式定案）。
- **`dru_summon_wolf`**：`maxHp = Math.floor(5 + p.maxHp * 0.10)`（13），`atk = Math.max(1, Math.floor(P * 0.80)) + (has('dru_resonance') ? 2 : 0)`（8／10）。

## 4. 夥伴自動共擊、傷害攔截與 DOT
- 德魯伊行動後，存活夥伴依序對合法目標敵人實例（`instanceId`）發動 `phys` 攻擊（走統一傷害結算系統 DEC-08）；敵方攻擊攔截與夥伴 DOT 生命週期詳見 `TDD-005` / 召喚物生命週期 `PENDING_DESIGN`。

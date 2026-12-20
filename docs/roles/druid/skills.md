# 德魯伊 (`druid`) — 技能完整規格

> 基礎計算變數：`P = ATK_base + PAtk_gear`，`D = DEF`，`H = maxHp`。

## 1. 普通攻擊 — `basic`（依形態切換）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人
- **公式（`game/stats.js:57,63-66`）**：
  - 人形／遠古樹精：`Math.round(5 + 0.5 * P)`（初始 `10`）
  - 狼人形態（`werewolf`）：`Math.round(10 + 2.5 * P)`（初始 `35`）
  - 巨熊形態（`bear`）：`Math.round(10 + 1.0 * P)`（初始 `20`）
  - 休眠樹（`tree`）：無法行動（夥伴仍照常共擊）。

## 2. 主動技能 1 — `dru_transform`（形態轉變）
- **類型 / 冷卻 / 優先級**：`TRANSFORM` / CD `0`（`druidFormTurns > 0` 時禁用） / Priority `6`
- **隨機池（`game/druid.js:3-7`）**：無 `dru_beast` 為 50% `werewolf` / 50% `treant`；裝備 `dru_beast` 為各 1/3 `werewolf` / `treant` / `bear`。皆持續 `2` 回合（`druidFormTurns = 2`）。
- **狼人形態（`Room.js:6585-6613, 7033-7052`）**：
  - 暫時扣除 `20%` 最大生命（`deduct = maxHp - max(1, floor(maxHp * 0.80))`），變身結束還原。
  - **彩蛋**：面對「暗影魔狼族長」時直接投降（`isSurrendered = true`），若無其他非投降存活隊友則立即戰敗。
  - 變身當下立即發動一次 `dru_claw`（`Math.round(10 + 2.5 * P)` 物理攻擊）。
- **遠古樹精（`Room.js:6618-6623, 7432-7434, 7561-7580`）**：
  - 賦予自身 `applyFateBlessing(p, Math.round(0.85 * H))`（初始 `72`）2 回合護盾（`kind='treant'`）。
  - 自身受直接傷害 `-30%`（`floor(dmg * 0.70)`）；攔截並分攤每位隊友 50% 承傷（非角鬥場），分攤傷害再享 30% 減傷（`kind='secondary'`）。
  - **瀕死轉樹**：致命傷時鎖血 `1 HP`，轉為 `tree` 形態 1 回合並 `stunnedNextTurn = true`（維持 30% 減傷、停止分攤、不再二次鎖血）。
- **巨熊形態（`game/druid.js:8-24`, `Room.js:6614-6617`）**：
  - 增加 `added = Math.max(0, Math.round(2 * D))` 最大生命與當前生命（結束／死亡／戰後還原，存活時最低保底 1 HP）。
  - **注意**：實際程式碼變身巨熊時**不會**立即攻擊（與 `v2-copy.json:113` 文案矛盾）。

## 3. 主動技能 2/3 — 召喚夥伴（上限 3 隻，Priority `6`，CD `0`）
- **`dru_summon_treant`（召喚小樹精）**：`maxHp = Math.floor(10 + p.maxHp * 0.25) + (has('dru_resonance') ? 5 : 0)`（初始 `31`／`36`），`atk = 1`（固定常數）。
- **`dru_summon_wolf`（召喚幼狼）**：`maxHp = Math.floor(5 + p.maxHp * 0.10)`（初始 `13`），`atk = Math.max(1, Math.floor(P * 0.80)) + (has('dru_resonance') ? 2 : 0)`（初始 `8`／`10`）。

## 4. 夥伴自動共擊、傷害攔截與 DOT
- **共擊（`Room.js:5530-5557`）**：德魯伊每回合行動後（含暈眩／休眠／跳過），所有存活夥伴依序以 `Math.floor((treant ? 1 : m.atk) * bardDmgMultiplier)` 發動物理攻擊（納入聖騎士榮耀追蹤與觀星者斗篷計數）。
- **攔截（`Room.js:7379-7419`, `enemy-mechanics.js:469-489`）**：敵方散射與聚焦攻擊先由夥伴（由後往前）吸收傷害，存活攔截者會承接敵方命中 DOT（流血／餘燼／試劑等），並於回合初獨立結算夥伴 DOT（`enemy-mechanics.js:529-545`）。

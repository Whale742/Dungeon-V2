# 角鬥士 (`gladiator`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（未實作：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`P = ATK_base + PAtk_gear`（含 `gladiatorInspirationAttack`，上限 +40）。

## 1. 普通攻擊 — `basic`（鬥士斬擊）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(4 + 0.5 * P)`（初始 `10`）→ `phys`。

## 2. 場外 1 技 — `g_sacrifice`（血戰邀約）
- **類型 / 冷卻 / 優先級 / 目標**：`OFFENSIVE` / `phys` / CD `0` / Priority `8` / 單體敵人（依 `instanceId`）
- **公式**：`Math.round(3 + P)`（初始 `15`）→ `phys`。命中有效傷害且該敵人實例存活時，建立對該 `instanceId` 的 `gladiatorChallenge`（1.5x 受擊權重，反擊受擊 +1 鬥志；裝備 `g_xiphos` 時命中與反擊各額外 +1 鬥志）。

## 3. 場外 2 技 — `g_arena`（死鬥宣告）
- **類型 / 冷卻 / 優先級**：`BUFF` / CD `2` / Priority `4` / 指定目標敵人實例（`instanceId`）
- **進場規則（依 V1 正式程式定案）**：預約下回合初與指定 `enemyId`（`instanceId`）進入 1 回合死亡角鬥場；將 `Math.max(0, maxHp - hp)` 存入 `arena.bloodsong` 緩衝池（不直接修改 `p.hp`），雙方攻擊經統一傷害系統無視防禦與抗性結算，隔離所有其餘隊友與敵人實例。

## 4. 場內 1 技 — `g_sacrifice`（血殺重擊）
- **公式**：`Math.round(10 + 2 * P + rage * (6 + 0.6 * P))`（依施放前 `rage`；命中 +1 鬥志）。

## 5. 場內 2 技 — `g_arena`（浴血裁決）
- **消耗與公式**：消耗全部 `arena.bloodsong`（不扣減 `p.hp`），造成 `Math.round(15 + P + (has('g_cingulum') ? 2 : 1.5) * cost)`（命中 +1 鬥志）。

## 6. 離場與凱旋（`triumph`）
- 回合末或陣亡離場；存活時剩餘 `bloodsong` 補回 `p.hp`（不超過 `maxHp`），消耗全部 `rage` 歸零，賦予所有其他隊友 2 回合 `Math.round(200 * consumedRage / (consumedRage + 5.6))`% 增傷（不套用於智者方程）。

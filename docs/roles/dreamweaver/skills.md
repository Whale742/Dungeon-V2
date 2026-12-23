# 織夢術士 (`dreamweaver`) — 技能完整規格

> **規格狀態**：`CONFIRMED`（`DEC-11`, `DEC-17`, `DEC-45`, `DEC-46`, `DEC-53` / 平衡待驗收：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`）  
> 基礎計算變數：`M = ATK_base + MAtk_gear`。所有夢境與混淆預設持續 **完整 `2` 個全局回合（`200` 虛擬時間，自施加起算）**，裝備 `dw_history`（偽史古卷）增加 **完整 `1` 個全局回合（`+100` 虛擬時間，總計 `300`）**。

---

## 1. 普通攻擊 — `basic`（恍惚編織）
- **類型 / 傷害類型 / 目標**：`OFFENSIVE` / `mag` / 單體敵人（依 `instanceId`）
- **AP / CD**：`1 AP` / `CD 0`（每個人回合預設最多 1 次）
- **傷害公式**：`round(4 + 0.6M)`（初始 `M = 10` → `10`）
- **附加效果（混淆）**：`50%` 機率（裝備 `dw_spindle` 時 `75%`）等機率（各 `25%`）附加四種混淆之一，持續 `2` 個完整全局回合（詳見 [passives.md](passives.md)）；受卜者正位干涉白名單允許。

---

## 2. 主動技能 1 — `dw_butterfly`（清醒夢・薛丁格之蝶／蝴蝶夢境）
- **類型 / 目標**：`BUFF`（規則轉換） / 任意存活隊友或敵人（以 `instanceId` 綁定，取代 V1 `currentMonster`）
- **AP / CD**：`2 AP` / `CD 3`（個人回合初扣除）
- **持續時間**：完整 `2` 個全局回合（`200` 虛擬時間；`dw_history` 時 `300`）；同名不疊加、重施刷新；不同效果獨立計時。
- **夢境判定（完整保留 V1 原版）**：
  - 單次施放時擲骰一次決定結果（**不逐段重骰**，不受卜者機率干涉）：
    - **`60%` 美夢（`dream_heal`）**：有效期間內所有符合轉換資格之傷害轉化為治療（傷害歸 `0`），治療量基於**轉換前原始傷害**（進統一治療管線，無超量轉盾）。
    - **`40%` 惡夢（`nightmare`）**：有效期間內所有符合轉換資格之傷害轉化為**真實傷害**（無視 DEF 與物魔抗，**可被適用護盾吸收**）；對友軍觸發實際 HP 損失時，若持有 `dw_loom` 則依條件治療受傷存活隊友。
  - 敵我雙方皆依原版規則運作（角鬥士友軍免疫友軍惡夢）；有效期間內**不限轉換次數**。
- **傷害轉換邊界**：
  - **可轉換來源**：普攻、主動技、多段傷害、追擊、反擊、召喚物攻擊、DOT、一般友軍傷害。
  - **排除來源**：反傷（`reflect`）、環境傷害（`environment`）、獨立生命支付（`life_payment`，如狂亂反噬、卜者命債到期）。
  - **結算位置**：命中、閃避、適用匿蹤免傷**先判定**，通過後再執行夢境轉換，之後再進入適用護盾與生命保護（武士招架等優先序待跨職稽核 `DC-20` 定案）。

---

## 3. 主動技能 2 — `dw_false_dream`（虛構歷史／偽造殘夢／虛假夢境）
> *命名核對註記*：V1 正式程式 `role-config.js:10` 名稱為「虛構歷史」，Phase 0.5 文件曾記「偽造殘夢」，Phase 1F.2 亦稱「虛假夢境」；正式技能 ID 維持 `dw_false_dream` 不變。

- **類型 / 目標**：`DEBUFF` / 單體敵人（依 `instanceId`）
- **AP / CD**：`2 AP` / `CD 4`（個人回合初扣除）
- **持續時間**：完整 `2` 個全局回合（`200` 虛擬時間；`dw_history` 時 `300`）；**新虛假夢境覆蓋既有同類**。
- **四種等機率（各 `25%`）虛假條件（完整保留 V1 `role-mechanics.js:813-823` 與 `constants.js:1089-1102`，不擅自加倍率限制，不受卜者干涉）**：
  1. **淺層清夢（`shallow`）**：虛假樓層 = 每 5 層區間起點 `floor_fake = floor((currentFloor - 1) / 5) * 5 + 1`，人數維持當前階段人數 `players_fake = stagePlayers`。
  2. **深淵墜夢（`deep`）**：虛假樓層 = 每 5 層區間終點 `floor_fake = floor((currentFloor - 1) / 5) * 5 + 5`，人數維持 `stagePlayers`。
  3. **孤影殘夢（`lone`）**：樓層維持 `currentFloor`，虛假人數 `players_fake = max(1, livingPlayers - 3)`。
  4. **百鬼夜行（`horde`）**：樓層維持 `currentFloor`，虛假人數 `players_fake = livingPlayers + 3`。
- **完整 V1 比例縮放公式**（依 `archive/v1/role-logic/constants.js:1090-1102`、`role-mechanics.js:817-820`）：
  - 樓層難度倍率：
    `bonusPercent(f) = Σ_{k=2..f} (10 + floor((k - 1) / 5) * 5)`，`mult(f) = 1 + bonusPercent(f) / 100`。
  - 生命縮放倍率：
    `hpScale = (mult(floor_fake) / mult(currentFloor)) × (players_fake / stagePlayers)`
  - 攻擊縮放倍率：
    `atkScale = (mult(floor_fake) / mult(currentFloor)) × ((1 + (players_fake - 1) × 0.5) / (1 + (stagePlayers - 1) × 0.5))`
  - **套用與還原**：
    - 基於敵人原始基準值（`originalMaxHp`, `originalAttack`）獨立倍率計算：`newMaxHp = max(1, round(originalMaxHp × hpScale))`、`newAtk = max(1, round(originalAttack × atkScale))`；**不修改 `DEF`**。
    - 當前 HP 依既有比例縮放：`newHp = max(1, round(newMaxHp × (hp / maxHp)))`，**不視為治療或傷害**。
    - 到期時依同樣比例還原至原始基準（若有惡夢衰弱共存，兩者以獨立倍率疊乘各自計時與還原）。
    - *註*：若 V2 新版樓層難度縮放公式（`BAL-41`）於後續調整，虛假夢境須掛載引擎提供的標準樓層／人數倍率查詢介面（`ADAPTER_REQUIRED`）。

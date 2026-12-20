# Dungeon Abyss 2.0 — 遊戲邏輯規格議題總覽 (`LOGIC_ISSUES.md`)

> **更新階段**：Phase 0.5（Role Design Decisions Completed）  
> **原則**：本文件僅追蹤實質遊戲邏輯與系統設計；已排除舊版歷史文案差異（依正式程式定案）與 V1 技術遺留／過時測試問題。  
> **注意**：標記為 `CONFIRMED` 代表設計規格已定案，**不代表程式碼已實作**（目前皆為 `NOT_IMPLEMENTED`）。

---

## 1. 已確認的規格變更 (`CONFIRMED` / `NOT_IMPLEMENTED`)

| 決策 ID | 涉及範圍 | 確認之新版規格 | 對應原問題 |
|---|---|---|---|
| `DEC-08` | 全系統 / `mage` | 統一核心傷害結算系統（含主／次目標、濺射、反擊、追擊、敵攻、自傷、真傷） | `KI-MAG-03`, `KI-SYS-01` |
| `DEC-10` | `paladin` | 聖騎士庇護改為提高自身嘲諷值／受擊權重（不強制攻擊、不轉移隊友傷害）；具體公式待 `TDD-006` | `KI-PAL-04`, `KI-SYS-01` |
| `DEC-11` | 全系統 / `dreamweaver` | 所有敵人具備獨立 `templateId` 與戰鬥唯一 `instanceId`，不再以 `currentMonster` 判別敵人 | `KI-DRM-02` |
| `DEC-13` | 全系統 / `mage` | 統一吸血規則：預設以「主目標實際生命損失 × 吸血比例」計算，不計次要／護盾／免疫／溢出 | `KI-MAG-04` |
| `DEC-14` | `samurai` | 妖刀・村雨架刀先套用正常防禦、抗性與一般減傷，再將適用傷害乘以 `0.5` | `KI-SAM-02` |
| `DEC-15` | `sage` / 全系統 | 智者混亂自傷可被護盾與適用生命保護吸收，並歸類為非敵方攻擊以避免誤觸發敵擊反應 | `KI-SAG-03` |
| `DEC-16` | `sage` / `augur` | 智者方程式傷害不受到卜者逆位凶兆（`reversedOmen`）傷害放大 | `KI-SAG-04` |
| `DEC-17` | `sage` / `dreamweaver` | `sage_exposed` 與 `dissociate` 不得同時生效；具體覆蓋／計時細節待 `TDD-007` | `KI-SAG-05` |
| `DEC-18` | `archer` | 移除 `a_bow` 與 `a_archangel_bow` 的裝備閃避懲罰（保留蹲伏等技能閃避限制） | `KI-ARC-01` |
| `DEC-19` | `alchemist` | 維持友軍反噬 DOT 固定數值（中毒 8/2t、燃燒 10/1t、骨折 5/3t、寒冷 6/2t） | `KI-ALC-02` |
| `DEC-20` | `paladin` | 榮耀讚歌維持當回合個人自盾不減半、下回合團隊護盾 40%（聖鎧 15%）減半 | `KI-PAL-03` |

---

## 2. 已移除的舊版機制 (`REMOVED`)

以下舊有機制已明確退出 Dungeon Abyss 2.0 正式規格（原碼與素材仍保留於 `archive/v1/` 作為 `HISTORICAL_REFERENCE`）：

| 決策 ID | 移除機制 | 涵蓋原問題 ID |
|---|---|---|
| `DEC-09` | 全部 15 職業之主動與被動隊長技能（含地圖偵查、商店折扣、菁英金幣、事件專屬選項、額外變身、隊長技鎖定繼承；多人房主權限另議） | `KI-WAR-06`, `KI-MAG-05`, `KI-ARC-05`, `KI-ASN-03`, `KI-ASN-05`, `KI-DRU-04`, `KI-GLA-02`, `KI-STG-04`, `KI-ONM-01`, `KI-SYS-04` |
| `DEC-10` | 聖騎士指定隊友庇護、傷害與負面狀態強制攔截轉移、及綁定之 15% 專屬減傷與攔截轉盾 | `KI-PAL-04`, `KI-SYS-01` |
| `DEC-12` | 定義為「裝備效果減半」的腐蝕機制（個人、全隊、敵方腐蝕減益、腐蝕重算與免減半特例） | `KI-ASN-04`, `KI-AUG-03` |

---

## 3. 尚待確認的實際遊戲機制 (`PENDING_DESIGN`)

以下項目因 V1 正式程式缺乏定義或移除舊機制後需補齊規格，**不得自行填造**，留待使用者確認：

| 編號 | 職業／系統 | 項目說明 | 狀態 |
|---|---|---|---|
| `LI-01` | `alchemist` | **普攻移除腐蝕後之中毒參數**：DEC-12 確認普攻移除腐蝕並「僅保留機率中毒」，但 V1 正式程式 `Room.js:5883-5911` 原僅有腐蝕與 15% 送藥、無中毒參數，需使用者確認中毒機率、傷害與回合數。 | `PENDING_DESIGN` |
| `LI-02` | `warrior` | **專屬裝備 `w_thorn_shield`（荊棘重盾）**：V1 正式程式無任何屬性或被動，需確認移除或重新設計。 | `PENDING_DESIGN` |
| `LI-03` | `assassin` | **專屬裝備 `s_boots`（赫米斯之靴）**：V1 正式程式無任何屬性或被動，需確認移除或重新設計。 | `PENDING_DESIGN` |
| `LI-04` | `sage` | **專屬裝備 `sge_template`（解題範本）**：V1 正式程式未實作，需確認移除或重新設計。 | `PENDING_DESIGN` |
| `LI-05` | `paladin` | **新版 `pal_grace` 嘲諷數值與持續時間**：方向已確認改為提高嘲諷（DEC-10），具體數值與目標選擇公式待討論（連動 `TDD-006`）。 | `PENDING_DESIGN` |
| `LI-06` | 通用系統 | **`battleStartShield` 持續時間與 `regenPerRound` 治療管線**：V1 開戰護盾第 1 回合末被清、回合回復未統一走治療管線（原 `KI-SYS-02`），待 `TDD-003` 確認。 | `PENDING_DESIGN` |
| `LI-07` | 通用系統 | **通用裝備未讀取欄位**（`starlight_earring`、`hymn_scepter`、`frost_ring`，原 `KI-SYS-03`）：通用裝備系統將於 Phase 1 重設計，待決定是否保留。 | `PENDING_DESIGN` |

---

## 4. TDD 待討論事項 (`PENDING_DESIGN`)

核心引擎通用規則均彙整於 [TDD.md](TDD.md) 之 `Pending Technical Design Decisions` 章節（`TDD-001` ～ `TDD-013` 與補充系統項目），此階段不自行定案。

# Dungeon Abyss 2.0 — Technical Design Document (TDD)

> **文件狀態**：Phase 0.5（Role Design Decisions Completed）  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未實作任何核心引擎、職業模組、前端或資料庫程式）。  
> 本文件明確區分：**已確認架構方向 (`CONFIRMED`)**、**已確認遊戲規則 (`CONFIRMED`)**、**已移除歷史架構 (`REMOVED`)** 與 **待討論技術設計 (`PENDING_DESIGN`)**。

---

## 1. 已確認的架構方向 (`CONFIRMED`)

1. **檔案類型 × 功能領域模組化並行結構**：
   - 後端 `server/` 分為 `engine/`（通用核心）、`modules/`（內容模組）、`services/`（基礎服務）、`studio/`（內容管理）。
   - 共用契約位於 `shared/{protocol,schemas,identifiers}/`。
   - 前端 `public/` 嚴格依 `pages/`、`js/`、`css/`、`assets/` 分類，內部再依功能切分。
2. **核心引擎與職業模組解耦**：15 個職業邏輯各自封裝於 `server/modules/roles/{role-id}/`，嚴禁在 `server/engine/` 累積職業 ID 條件分支。
3. **三層嚴格隔離（Engine / Presentation / GUI）**：
   - `server/engine/` 負責權威結算並輸出結構化事件。
   - `public/js/presentation/` 僅依結果事件播放動畫與音效，不計算傷害、不改寫狀態、不依賴 GUI 固定 DOM ID。
   - `public/js/gui/` 僅呈現唯讀狀態與送出玩家意圖，不計算傷害。
4. **Archive 絕對隔離**：`archive/v1/` 僅供歷史參考與追溯，嚴禁正式程式碼匯入或公開靜態存取。

---

## 2. 已確認的核心遊戲規則 (`CONFIRMED` / `NOT_IMPLEMENTED`)

以下規則已由使用者於 Phase 0.5 確立，未來核心引擎與職業模組實作時必須嚴格遵守（詳細對應見 [DECISIONS.md](DECISIONS.md)）：

- **`DEC-08` 統一傷害結算系統**：所有傷害類型（普攻、技能、群體、多段、濺射、反擊、追擊、追加、DOT、召喚物、敵攻、友傷、自傷、真傷）統一由同一核心管線結算。
- **`DEC-11` 敵人獨立戰鬥實例 ID**：所有敵人必須區分 `templateId` 與戰鬥中唯一不可重用之 `instanceId`，獨立持有生命、護盾、狀態、冷卻、資源與職業標記；禁止以 `currentMonster` 或名稱判別敵人。
- **`DEC-13` 統一吸血規則**：預設以「主目標實際生命損失 × 吸血比例」計算，排除次要／濺射／護盾吸收／免疫／閃避零傷／溢出傷害。
- **`DEC-10` 聖騎士嘲諷改版**：移除指定隊友傷害／狀態轉移，改為提高聖騎士受擊嘲諷權重（不等同無條件強制攻擊）。
- **`DEC-14` 武士妖刀・村雨架刀**：先完成正常傷害計算與防禦／抗性／一般減傷，架刀成功再乘以 `0.5`。
- **`DEC-15` 智者混亂自傷**：可被一般護盾與適用生命保護吸收，並歸類為非敵方攻擊來源，不觸發敵擊反應。
- **`DEC-16` 智者方程式排除凶兆**：智者方程式傷害不受卜者逆位凶兆（`reversedOmen`）放大。
- **`DEC-17` 暴露與解離互斥**：`sage_exposed` 與 `dissociate` 不得同時生效。
- **`DEC-18` / `DEC-19` / `DEC-20`**：移除弓箭手專屬弓閃避懲罰；維持鍊金友軍反噬 DOT 固定 `8/10/5/6`（`2/1/3/2` 回合）；維持聖騎士榮耀讚歌自盾不減半、下回合團隊盾 40%（聖鎧 15%）減半。

---

## 3. 已移除的歷史架構與機制 (`REMOVED`)

- **職業隊長技能系統**（`DEC-09`）：全部 15 職業主動／被動隊長技、隊長技鎖定與繼承不納入新版引擎（多人房主權限另行設計）。
- **裝備效果減半腐蝕機制**（`DEC-12`）：移除 `equipmentEffectMultiplier`、個人／全隊腐蝕重算與免減半武器特例。
- **V1 雙敵人攻擊路徑與單體 `currentMonster` 假設**（`DEC-08`, `DEC-11`）。
- **V1 聖騎士指定庇護與傷害轉移管線**（`DEC-10`）。
- **V1 全域變數 SPA、舊 Socket.IO 事件名、舊 DOM ID 與舊 Supabase Schema**。

---

## 4. 職業擴充生命週期介面規劃 (`PENDING_DESIGN`)

未來職業模組預計透過統一生命週期鉤子接入核心引擎（皆為規劃草案，待 TDD 討論定案）：
- **基礎鉤子草案**：`onInitialize`、`onAdventureStart`、`onFloorEnter`、`onBattleStart`、`onRoundStart`、`validateAction`、`beforeAction`、`executeSkill`、`afterAction`、`onDamageDealt`、`onDamageTaken`、`onHealReceived`、`onUnitDeath`、`onRoundEnd`、`onBattleEnd`。
- **經 15 職業盤點需配合設計之擴充鉤子**：`onGetAvailableSkills`、`onGetActionPriority`、`onPreResolveTurn`、`onModifyStats`、`onModifyRoll`、`onModifyOutgoingDamage`、`onInterceptDamage`、`onBeforeShieldGain`、`onBeforeHeal`、`onBeforeStatusApply`、`onSelectionStart`、`onAllyAction`、`onEnemyAction`、`onCooldownPhase`、`onEquipChange`。
- 註：因 `DEC-09` 移除隊長技，不再需要隊長技專用地圖／商店／金幣鉤子（刺客陷阱 100% 迴避等探索特性留待 Phase 1 探索系統決定）。

---

## 5. Pending Technical Design Decisions (`PENDING_DESIGN`)

以下所有通用核心引擎與資料契約項目均標記為 **`PENDING_DESIGN`**，將於後續與使用者逐項討論定案，現階段不得自行實作或假定最終規格：

| ID | 系統 | 待討論事項 | 狀態 |
|---|---|---|---|
| `TDD-001` | Damage System | 完整傷害結算順序、傷害倍率、乘區、抗性、防禦、特殊標籤（如方程式／架刀）及取整規則 | `PENDING_DESIGN` |
| `TDD-002` | Damage Source | 主動、反擊、追擊、DOT、自傷（如智者混亂／爆裂箭）、友軍傷害、敵方直接傷害等來源分類契約 | `PENDING_DESIGN` |
| `TDD-003` | HP System | 生命值、具名護盾帳本、暫存超量生命、血池、治療（含 `regenPerRound`／`battleStartShield`）及生命保護優先順序 | `PENDING_DESIGN` |
| `TDD-004` | Target System | 主目標、次要目標、多目標、無效／不可指定目標、隔離作用域與目標提前死亡處理 | `PENDING_DESIGN` |
| `TDD-005` | Enemy System | 敵人種類（`templateId`）、獨立戰鬥實例 ID（`instanceId`）、生成、召喚、移除、死亡與快照格式 | `PENDING_DESIGN` |
| `TDD-006` | Aggro System | 嘲諷值、受擊權重、目標選擇公式（含聖騎士新版 `pal_grace`、角鬥士邀戰）及特殊敵人是否無視嘲諷 | `PENDING_DESIGN` |
| `TDD-007` | Status System | 疊加、互斥（含 `sage_exposed` vs `dissociate` 覆蓋／優先／計時）、刷新、持續時間、淨化與優先順序 | `PENDING_DESIGN` |
| `TDD-008` | Lifesteal System | 實際生命損失基礎值、多段傷害累計方式、無效目標判定及特殊全體吸血覆寫規則 | `PENDING_DESIGN` |
| `TDD-009` | Reaction System | 招架、反擊、追擊、額外行動、事件觸發順序、重入防護與防無限循環限制 | `PENDING_DESIGN` |
| `TDD-010` | Equipment System | 裝備屬性、唯一限制、被動效果及共用效果註冊方式（已無腐蝕減半） | `PENDING_DESIGN` |
| `TDD-011` | Enemy AI | 統一敵人行動管線、目標選擇、失誤率（如破綻印記）與傷害結算 | `PENDING_DESIGN` |
| `TDD-012` | Reforge System | 重鑄與附魔系統是否保留，以及其未來規格 | `PENDING_DESIGN` |
| `TDD-013` | Event System | 移除職業隊長技後的特殊事件設計及職業互動依賴 | `PENDING_DESIGN` |

### 其他待討論核心機制（均為 `PENDING_DESIGN`）
- **回合開始與回合結束效果順序**（`onRoundStart` / `onRoundEnd` 固定階段順序）。
- **技能冷卻時機**（標準遞減、寫入與觀星者／智者／刺客／戰士覆寫順序）。
- **戰鬥行動優先級**（Priority `-1` ～ `8` 契約與同優先級平手規則）。
- **被動觸發與循環觸發限制**（`isSecondary`、事件去重、單回合次數上限）。
- **多人技能選擇及鎖定**（含房主／隊伍管理權限與斷線策略）。
- **戰鬥事件佇列及演出完成確認**（Presentation Queue 與前後端同步）。
- **召喚物生命週期**（德魯伊夥伴獨立 HP、攔截、共擊、DOT 與移除）。
- **隨機數與可重現戰鬥結果**（種子化 RNG 與卜者機率干涉介面）。
- **專屬職業資源的統一管理介面**（跨回合／跨戰鬥／跨樓層／死亡保存策略）。
- **技術棧選型**：Node.js ESM vs TypeScript、前端框架、WebSocket vs Socket.IO、全新 Supabase 專案與 Schema。

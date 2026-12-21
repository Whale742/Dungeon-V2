# Dungeon Abyss 2.0 — Technical Design Document (TDD)

> **文件狀態**：`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未實作任何核心引擎、職業模組、前端、GUI、測試程式或資料庫遷移）。  
> **權威分工**：本文件定義系統架構、模組責任邊界、共通戰鬥與持久化技術契約，以及待定案技術項目（`TDD-001` ～ `TDD-020`）。遊戲規則見 [GDD.md](GDD.md)，決策紀錄見 [DECISIONS.md](DECISIONS.md)，待定數值見 [BALANCE_PENDING.md](BALANCE_PENDING.md)，跨系統矛盾見 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)。

---

## 1. 已確認的系統架構與模組分工 (`CONFIRMED` / `NOT_IMPLEMENTED`)

1. **檔案類型 × 功能領域模組化並行結構（`DEC-04`）**：
   - `server/engine/`：通用戰鬥引擎、CTB 時間軸、AP 行動系統、統一傷害／治療、護盾池帳本、狀態系統、事件與反應管線、共通數值與生命週期。
   - `server/modules/`：15 個獨立職業模組（`roles/{role-id}/`）、敵人（`enemies/`）、裝備與消耗品（`equipment/`、`consumables/`）、召喚物、事件（`events/`）、地下城與冒險篇章（`dungeon/`）。
   - `server/services/`：房間管理、匿名控制權憑證、多人同步、存檔快照與事件恢復、雲端內容版本管理。
   - `server/studio/`：獨立管理控制台後端 API、驗證、資產與版本管理（需獨立管理者驗證）。
   - `shared/`：前後端共用 Protocol、Schema、穩定識別碼與共通常數。
   - `public/`：嚴格依 `pages/`、`js/`（`core/`, `network/`, `stores/`, `scenes/`, `gui/`, `presentation/`, `audio/`, `studio/`）、`css/`（`foundation/`, `gui/`, `scenes/`, `presentation/`, `layouts/`, `studio/`）、`assets/` 分類。
2. **核心引擎與職業模組解耦（`DEC-05`）**：嚴禁於 `server/engine/` 硬編碼職業 ID 分支；所有職業、裝備、狀態與召喚物透過統一 Action / Effect / Event / Reaction 介面接入。
3. **Engine / Presentation / GUI 嚴格隔離（`DEC-06`, `DEC-41`）**：
   - 引擎負責權威結算並輸出結構化事件；演出等待不得改變行動順序或結算結果。
   - Presentation 依事件與獨立演出腳本播放動畫／音效，不修改狀態、不依賴 GUI 固定 DOM ID。
   - GUI 僅呈現唯讀狀態與送出意圖，不計算傷害或機率。
4. **Archive 絕對隔離（`DEC-07`）**：`archive/v1/` 僅為唯讀歷史參考與稽核證據，嚴禁正式程式碼匯入或公開存取。

---

## 2. 新版共通戰鬥與系統技術契約 (`CONFIRMED` 方向 / 細則見第 5 節)

### 2.1 CTB、雙軌回合與戰鬥流程（`DEC-32`, `DEC-33`）
- **戰鬥生命週期 11 階段**：1. 戰鬥初始化 → 2. 建立敵人與召喚物實例 → 3. 建立 CTB 時間軸 → 4. 全局回合與個人回合事件 → 5. 行動指令選擇與驗證 → 6. 行動資源支付（AP／職業資源） → 7. 統一效果結算 → 8. 戰鬥反應佇列 → 9. 行動與回合結束 → 10. 勝敗判定 → 11. 戰後獎勵與進度保存。
- **CTB 時間軸**：玩家、敵人與召喚物共用虛擬時間軸，由 `SPD` 決定行動頻率；思考與動畫不消耗虛擬時間；速度變化時保留已累積之相對行動進度。
- **雙軌回合**：區分「全局回合（Global Round）」與「個人回合（Personal Turn）」。DOT／HOT、仇恨衰減採全局回合；普攻次數（1 次）、同主動技能次數（預設 1 次）、AP 重置採個人回合；原職業未特別說明之回合優先採全局回合並於 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) 逐技稽核。
- **AP 行動資源**：普攻 1 AP；主動技能獨立設定 AP（通常 > 1）；使用消耗品與戰中換裝（限 1 部位）等同標準主動技能 AP；AP 預設不跨個人回合累積，不取代職業專屬資源。

### 2.2 統一傷害、護盾池、治療與生命保護（`DEC-08`, `DEC-13`, `DEC-34`, `DEC-35`）
- **傷害類型與來源分離**：類型僅分 `phys` / `mag` / `true`；來源獨立標記（`basic`、`active`、`follow_up`、`counter`、`reflect`、`dot`、`self`、`ally`、`environment` 等）；生命消耗為獨立資源支付，不走傷害減免與護盾吸收。
- **統一結算管線 13 步驟**：目標合法性 → 命中／閃避 → 傷害基礎公式 → 暴擊（多段預設逐段獨立判定） → 攻擊端修正 → 防禦（固定扣除 `DEF`）、抗性與穿透 → 一般減傷與特殊修正（如 `DEC-14` 村雨架刀、`DEC-16` 方程排除凶兆） → 護盾吸收 → 生命保護 → 實際生命損失 → 溢出傷害 → 死亡判定 → 後續反應事件。保留中間精度並於指定邊界取整。
- **護盾池帳本**：同類型護盾合併顯示與運算為護盾池，底層保留各來源獨立明細（`sourceId`、`kind`、剩餘量、到期時間、解除／附加條件）；專用盾優先吸收適用傷害，其次依到期時間與建立順序消耗。
- **治療與吸血**：統一治療管線，溢出預設捨棄（明文效果可轉盾），一般治療不可復活；吸血以主目標實際生命損失為基準（`DEC-13`），受受治療修正與禁療影響，施法治療增幅預設不通用於吸血。
- **生命保護**：獨立於一般護盾之介入層（如鎖血、免死、血池緩衝），依各效果明文時機結算。

### 2.3 狀態、反應、循環防護與召喚物（`DEC-36`, `DEC-37`, `DEC-38`）
- **狀態系統**：區分常駐增益、減益、DOT、HOT、控制與職業特殊狀態；支援疊加、刷新、獨立計時、強弱覆蓋、通用互斥群組（如 `DEC-17` `sage_exposed` vs `dissociate`）、解除條件與觸發上限。死亡清除角色全部狀態（職業專屬資源、永久能力變化與事件資料獨立管理）。非戰鬥遭遇結束結算一次適用 DOT／HOT（探索 DOT 最低保留 `1 HP`）。
- **反應與四層循環防護**：Action / Effect / Event / Reaction 分離；追擊預設於主動行動後執行（特殊可逐段），追擊／反擊預設 0 AP；反傷不可暴擊／閃避且不觸發後續反應；四層防護＝(1) 觸發來源限制、(2) 根行動與觸發鏈追蹤、(3) 個別效果次數上限、(4) 核心硬性安全上限。
- **召喚物**：獨立 `instanceId`、獨立 CTB、全自動行動、自有仇恨、不占玩家名額；戰後與主人死亡全數消失。

### 2.4 敵人、AI、仇恨與探索生成（`DEC-10`, `DEC-11`, `DEC-25`, `DEC-39`）
- **敵人實例**：具 `templateId` 與戰鬥唯一 `instanceId`，共用核心結算與 CTB／AP；普怪權重決策、菁英獨立固定設計、Boss 具多條件階段與個別控制抗性；每敵獨立仇恨表（全局回合比例衰減）＋仇恨／嘲諷／戰術加權隨機選標。
- **地下城混合生成**：底層保留節點／路線資料模型（不以 2D 地圖呈現），入層預規劃主題、必要遭遇、Boss、隱藏深度與限制，探索中逐步生成岔路並於選擇前鎖定，禁止刷新重抽。

### 2.5 雲端內容版本、存檔與一致性（`DEC-42`, `DEC-43`）
- **資料權威分離**：核心機制程式碼、可調遊戲內容資料、文本（動態插值正式技能數值）、美術／演出素材、正式冒險狀態五者分離。
- **版本鎖定**：管理員修改成功即自動建立新版本並對新冒險立即生效；進行中冒險鎖定起始版本並保留舊版內容／素材引用。
- **Snapshot ＋ Event Log 持久化**：跟隨 6 位房號保存（最後有效進度後 7 天到期自動刪除）；戰後保存完整快照，戰中記錄足以重現狀態之必要事件紀錄（含 RNG 狀態），防止重複扣血、重複交易／領取、刷新重抽與多重控制權。

---

## 3. 已移除的歷史架構與機制 (`REMOVED`)

- 全部 15 職業主動與被動隊長技能（`DEC-09`）。
- 裝備效果減半之腐蝕機制（`DEC-12`）。
- 聖騎士指定隊友庇護與傷害／狀態轉移（`DEC-10`）。
- 重鑄系統（`DEC-27`，暫時移除，原 `TDD-012` 標記為 `REMOVED`）。
- 傳統 2D 地圖、公開房間列表、需求／貪婪擲骰、V1 全域變數 SPA、舊 Socket.IO 事件名、舊 DOM ID、舊 Supabase Schema 與單體 `currentMonster` 假設。

---

## 4. 職業與系統擴充介面草案 (`PENDING_DESIGN`)

職業模組預計透過事件與效果生命週期介面接入引擎（取代硬編碼分支）：
- **全局／戰鬥鉤子**：`onAdventureStart`、`onFloorEnter`、`onNonCombatEncounterEnd`、`onBattleStart`、`onGlobalRoundStart`、`onGlobalRoundEnd`、`onPersonalTurnStart`、`onPersonalTurnEnd`、`onBattleEnd`。
- **行動與結算鉤子**：`onGetAvailableSkills`、`validateAction`、`onComputeApCost`、`beforeAction`、`executeSkill`、`afterAction`、`onModifyStats`、`onModifyRoll`、`onModifyOutgoingDamage`、`onBeforeDefense`、`onAfterDamageMitigation`、`onShieldAbsorb`、`onLifeProtection`、`onDamageDealt`、`onDamageTaken`、`onBeforeHeal`、`onHealReceived`、`onBeforeStatusApply`、`onUnitDeath`、`onUnitRevive`、`onEquipChange`。

---

## 5. Pending Technical Design Decisions (`PENDING_DESIGN`)

以下所有通用核心引擎與服務契約均維持 **`PENDING_DESIGN`**（`TDD-012` 已依 `DEC-27` 改標 `REMOVED`），待 Phase 1F 後續逐批討論定案，現階段禁止實作或擅自拍板：

| ID | 系統 | 待討論事項 | 狀態 |
|---|---|---|---|
| `TDD-001` | Damage System | 完整 13 步驟順序、DEF 適用範圍（是否適用魔傷）、多段扣 DEF 規則、最低傷害、穿透、抗性上限、暴擊倍率、增減傷乘區、特殊標籤（方程／架刀）與取整邊界 | `PENDING_DESIGN` |
| `TDD-002` | Damage Source | 傷害來源分類枚舉（普攻／主動／追擊／反擊／反傷／DOT／自傷／友傷／敵直擊／環境）與生命消耗資源支付介面 | `PENDING_DESIGN` |
| `TDD-003` | HP & Shield System | 同類型護盾池帳本結構、吸收優先序、`battleStartShield`／`regenPerRound`（`LI-06`）、溢出轉盾與生命保護介入優先順序 | `PENDING_DESIGN` |
| `TDD-004` | Target System | 主／次／多目標、不可指定、隔離作用域（角鬥場於 CTB 之行為）、目標提前死亡與普攻自動改標規則 | `PENDING_DESIGN` |
| `TDD-005` | Enemy System | 敵人 `templateId`／`instanceId` 生命週期、生成、召喚、移除、死亡、快照與多人難度鎖定結構 | `PENDING_DESIGN` |
| `TDD-006` | Aggro System | 獨立仇恨表生成／全局回合衰減公式、嘲諷倍率與持續時間（連動 `LI-05` 聖騎士、角鬥士）、召喚物仇恨與無視嘲諷規則 | `PENDING_DESIGN` |
| `TDD-007` | Status System | 狀態疊加、刷新、獨立計時、通用互斥群組覆蓋規則（含 `sage_exposed` vs `dissociate`）、探索衰減量、淨化與「職業資源 vs 狀態」邊界 | `PENDING_DESIGN` |
| `TDD-008` | Lifesteal System | 主目標實際生命損失基準、多段累計、無效目標判定、受治療修正／禁療連動與特殊全體吸血覆寫 | `PENDING_DESIGN` |
| `TDD-009` | Reaction System | Action / Effect / Event / Reaction 佇列、反應優先級、追擊／反擊連鎖上限、反傷規則、死亡反應存續與四層防循環硬性上限 | `PENDING_DESIGN` |
| `TDD-010` | Equipment System | 固定裝備部位數、專屬與通用共用欄位規則、專屬裝備部位映射、同時穿戴限制、戰中 AP 換裝啟停副作用與隨機詞條結構 | `PENDING_DESIGN` |
| `TDD-011` | Enemy AI | 普怪權重決策、菁英／Boss 行為腳本、行動後重決策、行動預告公開欄位與失誤率（破綻印記）管線 | `PENDING_DESIGN` |
| `TDD-012` | Reforge System | 重鑄與附魔系統已依 `DEC-27` 暫時移除 | `REMOVED` |
| `TDD-013` | Event & Dungeon System | 混合生成資料結構、洞穴線索映射、多階段／連鎖事件狀態機與共同／個人確認協定 | `PENDING_DESIGN` |
| `TDD-014` | CTB & AP System | CTB 基準時間、全局回合長度、`SPD` 上下限、變速進度保留、同時間點排序、基礎 AP、技能 AP 成本與舊行動優先級（`-1`～`8`）映射 | `PENDING_DESIGN` |
| `TDD-015` | Summon System | 召喚物獨立 CTB／SPD／AP 初始化、自動 AI、受擊規則、欄位上限與主人死亡／戰後清理契約 | `PENDING_DESIGN` |
| `TDD-016` | Multiplayer & Control | 無帳號匿名控制憑證設計、斷線 120 秒移交、操作逾時自動普攻、死亡房主決策代理、同步點等待與背包並行領取鎖定 | `PENDING_DESIGN` |
| `TDD-017` | Persistence & Recovery | 房號 7 天 TTL、戰後 Snapshot ＋ 戰中 Event Log 格式、事件提交原子邊界、崩潰重演防重複結算與冪等鍵 | `PENDING_DESIGN` |
| `TDD-018` | Cloud Content Versioning | 內容即時版本號生成、進行中冒險版本鎖定、舊素材引用保留、動態文案數值插值與引擎更新舊存檔相容策略 | `PENDING_DESIGN` |
| `TDD-019` | RNG & Determinism | 種子化 RNG 狀態序列化（支援斷線／崩潰重現）與卜者正逆位機率干涉統一介面 | `PENDING_DESIGN` |
| `TDD-020` | Tech Stack & Schema | 後端語言（Node.js ESM vs TypeScript）、前端架構、WebSocket vs Socket.IO 與全新資料庫 Schema 選型 | `PENDING_DESIGN` |

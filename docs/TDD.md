# Dungeon Abyss 2.0 — Technical Design Document (TDD)

> **文件狀態**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未實作任何核心引擎、職業模組、前端、GUI、測試程式或資料庫遷移；**Phase 1G 已完成底層技術架構與六批次引擎契約規劃，所有未定遊戲規則與重大架構取捨仍標記 `PENDING_USER_CONFIRMATION`**）。  
> **權威分工**：本文件定義系統架構邊界、共通戰鬥與持久化技術契約，以及 20 項技術契約總表（`TDD-001` ～ `TDD-020`，`TDD-012` 為 `REMOVED`）。完整模組拓樸、資料流、六批次介面與資料結構示例見 [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)，待使用者確認決策包見 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)，Phase 2 階段規劃草案見 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md)，遊戲規則見 [GDD.md](GDD.md)，決策紀錄見 [DECISIONS.md](DECISIONS.md)（`DEC-01` ～ `DEC-72`），待定數值見 [BALANCE_PENDING.md](BALANCE_PENDING.md)，跨系統矛盾見 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)，跨職矩陣見 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)。

---

## 1. 已確認的系統架構與模組分工 (`CONFIRMED` / `NOT_IMPLEMENTED`)

1. **檔案類型 × 功能領域模組化並行結構（`DEC-04`, `DEC-63`, `DEC-70`）**：
   - 技術棧確認（`DEC-63`）：Node.js `>=22` ESM（純 JS）、Express、Socket.IO、原生 HTML/CSS/JS（無前端框架）、Supabase PostgreSQL（全新 V2 Schema）、`node:test`、JSDoc 靜態型別檢查、JSON Schema 驗證契約、npm。
   - `server/app.js`、`server/config/`：伺服器組裝入口（DI Root）與環境設定（僅未來實作）。
   - `server/engine/`：純確定性通用戰鬥引擎（CTB 時間軸、AP 行動系統、統一傷害／治療／生命支付、護盾池帳本、狀態系統、事件與反應管線、中央 RNG、共通數值與探索框架）；完全脫離 Express、Socket.IO、Supabase、DOM 與真實時間。
   - `server/modules/`：15 個獨立職業模組（`roles/{role-id}/`）、敵人（`enemies/`）、裝備與消耗品（`equipment/`、`consumables/`）、事件（`events/`）、地下城與冒險篇章（`dungeon/`）。
   - `server/services/`：房間單寫者指令佇列、匿名控制權憑證、多人同步、Snapshot ＋ Event Log 持久化、雲端內容版本鎖定。
   - `server/transport/`（Phase 1G 新增建議邊界）：Express HTTP 與 Socket.IO 訊息收發、Envelope 與 Schema 驗證、錯誤碼映射與公開投影廣播；嚴禁直接改寫遊戲狀態。
   - `server/studio/`：獨立管理控制台後端 API、獨立管理者驗證、資料與程式分離之內容發布驗證（禁執行任意程式）。
   - `shared/`：前後端共用 Protocol、Schema、命名空間識別碼與錯誤碼；不暴露伺服器私有權威欄位。
   - `public/`：嚴格依 `pages/`、`js/`（`core/`, `network/`, `stores/`, `scenes/`, `gui/`, `presentation/`, `audio/`, `studio/`, `dev/`）、`css/`（`foundation/`, `gui/`, `scenes/`, `presentation/`, `layouts/`, `studio/`）、`assets/` 分類。
2. **核心引擎與職業模組解耦（`DEC-05`）**：嚴禁於 `server/engine/` 硬編碼職業 ID 分支；所有職業、裝備、狀態與召喚物透過統一 Action / Effect / Event / Reaction 介面接入。
3. **Engine / Presentation / GUI 嚴格隔離（`DEC-06`, `DEC-41`）**：
   - 引擎負責權威結算並輸出結構化事件；演出等待不得改變行動順序或結算結果。
   - Presentation 依事件與獨立演出腳本播放動畫／音效，不修改狀態、不依賴 GUI 固定 DOM ID。
   - GUI 僅呈現唯讀狀態與送出意圖，不計算傷害或機率。
4. **Archive 絕對隔離（`DEC-07`）**：`archive/v1/` 僅為唯讀歷史參考與稽核證據，嚴禁正式程式碼匯入或公開存取。

---

## 2. 新版共通戰鬥與系統技術契約 (`CONFIRMED` 方向 / 細則見第 5 節)

### 2.1 CTB、SPD、AP、雙軌回合與冷卻契約（`DEC-32`, `DEC-33`, `DEC-45`, `DEC-46`）
- **戰鬥生命週期 11 階段**：1. 戰鬥初始化 → 2. 建立敵人與召喚物實例 → 3. 建立 CTB 時間軸 → 4. 全局回合與個人回合事件 → 5. 行動指令選擇與驗證 → 6. 行動資源支付（AP／職業資源） → 7. 統一效果結算 → 8. 戰鬥反應佇列 → 9. 行動與回合結束 → 10. 勝敗判定 → 11. 戰後獎勵與進度保存。
- **SPD 與 CTB 虛擬時間軸（`CONFIRMED` / `NOT_IMPLEMENTED`）**：
  - `SPD` 不隨等級成長，主要透過裝備及特殊效果少量調整；`SPD` 上下限留待完整戰鬥模擬後確認（`PENDING_VALIDATION`）。
  - 標準 `SPD = 100`，每 `100` 單位虛擬時間為一個**全局回合（Global Round）**；`SPD 100` 的完整標準行動週期為 `100` 虛擬時間。
  - **完整行動週期公式**：`T = 10000 / SPD`；**AP 比例行動延遲公式**：`Delay = (10000 / SPD) × (本次消耗 AP / 3)`。
  - 每次行動完成後依上述公式重新排入 CTB 時間軸；每次取得行動機會時依最新戰況重新決策；思考與動畫不消耗虛擬時間；角色 `SPD` 變化時保留相對行動進度，不直接重置累積時間。
  - **同時間點（Tie-break）排序**：1. 實際有效 `SPD` 較高者優先；2. 若仍相同，使用可重現的固定順序。
  - **全局回合結算點重合**：先處理全局效果，再進入角色個人回合或行動機會。
  - **開場順序**：敵人開場原則上完全依 CTB，允許高速敵人搶先；明文定義之開場優先例外（如吟遊詩人無提琴被動）不得額外獲得免費 AP。
- **雙軌回合與六大行動概念區分**：
  - 引擎必須明確區分：(1) 一次主動行動、(2) 一個正常個人回合、(3) 額外行動、(4) 額外完整個人回合、(5) 全局回合、(6) 被動反應與觸發鏈；嚴禁混用導致重複刷新 AP、冷卻或技能使用次數。
  - 一般 BUFF／DEBUFF 以**完整全局虛擬時間**計算（自施加時起算）；DOT／HOT 於固定全局回合結算點觸發；暈眩、冰凍等硬控制消耗指定次數的**目標個人回合**，因控制跳過個人回合時，技能冷卻照常推進。
- **AP 與技能冷卻契約**：
  - 所有角色基礎 `AP` 統一為 `3`；普攻 `1 AP`（每個人回合預設最多 1 次）；主動技能依職業定義多為 `2` 或 `3 AP`（每項主動技預設最多 1 次）；道具與戰中換裝（限 1 部位）消耗相當於標準主動技能的 AP（具體通用數值待 `TDD-014` 定案）；AP 預設不跨個人回合累積，亦不取代職業專屬資源。
  - 一般技能冷卻以**個人回合**為基礎，於個人回合開始時扣除；額外行動及額外完整個人回合預設不額外推進冷卻（明文例外者除外）。
  - **冷卻修改與歸零邊界（如觀星者 `sg_clock`）**：冷卻歸零不等於刷新 AP、提供額外行動、刷新同個人回合技能使用次數、重置職業特殊資源、重置每場戰鬥限定使用次數、取消既有生命代價或改變智者階段。
- **行動提前（Action Advance，如吟遊詩人 `b_buff`）**：
  - 提前對象下一次既有行動至 CTB 最前方時，必須取消其原先待執行的行動時點（不得重複執行），且不得額外刷新 AP 或提供免費完整個人回合；行動完成後依最新 `SPD` 與 `AP` 消耗重新排入 CTB。
  - 隨行動提前附帶之攻擊加成必須透過**行動與觸發鏈上下文（Action / Trigger Chain Context）**管理，衍生之額外行動與追擊均繼承之，整個觸發鏈結束後清除，不得改寫為一般永久屬性且不可疊加。
- **獨立 CTB 子戰鬥（如角鬥士 `g_arena`）**：
  - 支援凍結場外全部角色與敵人之 CTB、AP 與狀態計時，於子戰場內維持雙方原有行動進度與剩餘 AP，各完成一次個人回合（或其中一方死亡）後結束並同步恢復主時間軸。
- **Phase 1F.2 新增職業引擎契約需求（`DEC-53` ～ `DEC-62`）**：
  - **智者專屬 CTB 最小間隔鉤子（`DEC-60`）**：允許特定職業覆寫完成演算之正常個人回合延遲為 `max(一般 AP 延遲, 10000 / 有效 SPD)`，不得外洩套用至其他職業。
  - **特殊扣防比例與乘算契約（`DEC-50`, `DEC-59`, `DEC-60`）**：支援技能層部分扣防（武士燕返 `50% DEF`、弓箭手箭雨 `25% DEF`、智者方程均分 `DEF / N`）與裝備無視防禦（如 `a_bow` `×0.75`）之乘算介面。
  - **多實例獨立快照 DOT 與通用增益池（`DEC-54`）**：支援同類 DOT 無上限獨立實例（不刷新舊實例、固定全局結算點敵我統一觸發）以及 6 類通用增益（每類上限 5 層、與職業專屬資源／不可清除狀態嚴格分離）。
  - **獨立比例 HP 調整與夢境轉換攔截點（`DEC-53`）**：支援以獨立倍率調整 `maxHp`/`hp` 並維持比例而不觸發治療／傷害事件；夢境轉換介入於命中／閃避／匿蹤之後、護盾與生命保護之前，並排除反傷／環境／獨立生命支付。
  - **敵正常回合初鉤子與非強制權重倍乘（`DEC-57`, `DEC-59`, `DEC-62`）**：支援敵方正常個人回合初依序觸發全戰場陷阱（致死取消行動）與陰陽師 6 步符咒老化；支援聖騎士 `130%` 基礎權重與 `pal_grace` 最終權重 `×3`（僅適用一般選標）。
  - **19 項中央 RNG 事件白名單與命名空間分離（`DEC-54`, `DEC-61`）**：所有可被卜者干涉之隨機事件必經中央 RNG 服務並攜帶明確事件 ID（未列入白名單預設禁止干涉）；技能與裝備 ID 必須分命名空間（如 `skill:alc_flask` vs `equip:alc_flask`）。

### 2.2 統一傷害、護盾池、治療與生命保護（`DEC-08`, `DEC-13`, `DEC-34`, `DEC-35`, `DEC-44`, `DEC-47`）
- **傷害類型與來源分離**：類型僅分 `phys` / `mag` / `true`；來源獨立標記（`basic`、`active`、`follow_up`、`counter`、`reflect`、`dot`、`self`、`ally`、`environment` 等）；生命消耗為獨立資源支付（如狂亂反噬 10% 最大生命、命債到期），不受護盾、減傷與匿蹤影響，不觸發受擊反應。
- **移除舊版通用雙爆（`DEC-44`）**：正式移除通用暴擊率／暴擊傷害作為全角色數值；個別職業仍可具備明確定義的機率傷害強化（如武士 `sa_cut` 武魂爆發）。既有統一結算管線中之通用暴擊步驟與敵方暴擊定義標記為 `PENDING_DESIGN` 需於 `TDD-001` 同步重新確認，不得自行擴大移除範圍或重建新暴擊公式。
- **統一結算管線（待 `TDD-001` 確認細節）**：目標合法性 → 命中／閃避 → 傷害基礎公式 → （通用暴擊步驟待同步重審 `DEC-44`） → 攻擊端修正（含過載躍遷之多段／群傷均分並保留中間精度） → 防禦（固定扣除 `DEF`，含特殊扣防比例如燕返逐段扣 50% DEF）、抗性與穿透 → 一般減傷與特殊修正（如 `DEC-14` 村雨架刀、`DEC-16` 方程排除凶兆） → 護盾吸收 → 生命保護 → 實際生命損失 → 溢出傷害 → 死亡判定 → 後續反應事件。保留中間精度並於指定邊界取整。
- **護盾池帳本**：同類型護盾合併顯示與運算為護盾池，底層保留各來源獨立明細（`sourceId`、`kind`、剩餘量、到期時間、解除／附加條件）；專用盾優先吸收適用傷害，其次依到期時間與建立順序消耗；角鬥場期間場內一般護盾暫停吸收、退場後恢復。
- **治療管線與全面移除超量治療轉盾（`DEC-47`，覆寫 `DEC-35` 舊規則）**：
  - V2 **完全移除超量治療自動轉換護盾機制**：治療最多回復至角色最大生命，超量治療一律直接捨棄，不保留吟遊詩人或專屬裝備之例外。
  - 明確定義的獨立護盾技能、角鬥士治療轉鼓舞、卜者治療優先清償命債皆不屬超量治療，正常保留。
  - 一般治療不可復活；吸血以主目標實際生命損失為基準（`DEC-13`），受受治療修正與禁療影響。
- **特殊生命保護層**：獨立於一般護盾之介入層（如觀星者 `boundary` 單次致死保留 `1 HP`、角鬥士 `bloodsong` 特殊血池、德魯伊樹人鎖血等），各保護機制間的優先排序與與獨立生命消耗之相容性待 `TDD-003` 定案。

### 2.3 狀態、反應、循環防護、換裝冷卻與召喚物（`DEC-36`, `DEC-37`, `DEC-38`, `DEC-46`, `DEC-51`）
- **狀態系統**：區分常駐增益、減益、DOT、HOT、控制與職業特殊狀態；支援疊加、刷新、獨立計時、強弱覆蓋、通用互斥群組（如 `DEC-17` `sage_exposed` vs `dissociate`）、解除條件與觸發上限。死亡清除角色全部狀態（職業專屬資源、永久能力變化與事件資料獨立管理）。非戰鬥遭遇結束結算一次適用 DOT／HOT（探索 DOT 最低保留 `1 HP`）。多個全局回合結算效果同時觸發時之優先順序待 `TDD-007` / `TDD-009` 定案。
- **反應與四層循環防護**：Action / Effect / Event / Reaction 分離；追擊預設於主動行動後執行（特殊可逐段），追擊／反擊預設 0 AP；反傷不可閃避且不觸發後續反應；四層防護＝(1) 觸發來源限制、(2) 根行動與觸發鏈追蹤（同時承載行動提前等上下文加成）、(3) 個別效果次數上限（如刺客額外行動遞減上限與赫米斯之靴第 4 次硬上限）、(4) 核心硬性安全上限。
- **裝備互斥與戰中換裝技能欄位冷卻繼承**：裝備互斥（如武士 `sa_murasame` vs `sa_haori`、吟遊詩人 `b_harp` vs `b_violin`）必須由裝備規則直接阻止同時裝備；允許戰中切換替換技能型武器時，主動技能冷卻依**技能欄位繼承**，嚴禁透過換裝刷新冷卻或重觸開場優先被動，且不得取消已建立之獨立生命代價記錄。
- **有效傷害段數引擎追蹤（如觀星者 `sg_cloak`）**：裝備／技能若需統計對特定敵人 `instanceId` 的有效傷害段數，必須由核心戰鬥結算管線直接統計（計入主動、多段、額外行動、追擊、召喚物；排除 DOT、反傷與效果本身），**嚴禁**從純視覺演出、動畫命中或 UI 紀錄推算。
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
- 舊版通用雙爆系統（通用暴擊率／暴擊傷害與刺客暴擊連動構築，`DEC-44`；保留個別職業明確機率爆發）。
- 超量治療自動轉換護盾機制（`DEC-47`，全面移除，不保留吟遊詩人或專屬裝備例外）。
- 傳統 2D 地圖、公開房間列表、需求／貪婪擲骰、V1 全域變數 SPA、舊 Socket.IO 事件名、舊 DOM ID、舊 Supabase Schema 與單體 `currentMonster` 假設。

---

## 4. 職業與系統擴充介面契約（`TECHNICAL_CONFIRMED` 介面框架 / 排序插槽待 `Q-P0-03`, `Q-P0-05`）

職業與裝備模組統一透過 `ModuleRegistry` 註冊至純引擎生命週期鉤子（取代硬編碼職業 ID 分支；完整介面契約見 [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §2.4 & §3）：
- **全局／戰鬥鉤子**：`onAdventureStart`、`onFloorEnter`、`onNonCombatEncounterEnd`、`onBattleStart`、`onGlobalRoundStart`、`onGlobalRoundEnd`、`onPersonalTurnStart`、`onPersonalTurnEnd`、`onEnemyNormalTurnStart`（弓箭手陷阱／陰陽師 6 步老化）、`onBattleEnd`。
- **行動與結算鉤子**：`onGetAvailableSkills`、`validateAction`、`onComputeApCost`、`onComputeCtbDelay`（智者最小 1T 間隔）、`beforeAction`、`executeSkill`、`afterAction`、`onModifyStats`、`onModifyRoll`（卜者 19 項白名單）、`onBeforeHitCheck`、`onTryNegateHit`、`onTryParry`、`onTransformDamage`、`onModifyOutgoingDamage`、`onBeforeDefense`、`onAfterDamageMitigation`、`onShieldAbsorb`、`onLifeProtection`、`onDamageDealt`、`onDamageTaken`、`onInterceptHealOrShield`、`onBeforeHeal`、`onHealReceived`、`onBeforeStatusApply`、`onUnitDeath`、`onUnitRevive`、`onEquip`、`onUnequip`。

---

## 5. Pending Technical Design Decisions (`Phase 1G` 追蹤總表 — `NOT_IMPLEMENTED`)

以下完整盤點全部 20 項技術設計契約（19 項有效項目 ＋ `TDD-012` 保持 `REMOVED`）。每項皆已於 [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) 建立底層工程契約，並明確區分「可自主確認之工程介面（`TECHNICAL_CONFIRMED`）」、「必須由使用者拍板之遊戲／架構決策（`PENDING_USER_CONFIRMATION`）」與「須待 Phase 2D 模擬驗證（`PENDING_VALIDATION`）」：

| ID | 系統 | 對應架構章節與自主工程決策 | 待使用者確認／待模擬項目（詳見 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)） | 狀態 |
|---|---|---|---|---|
| `TDD-001` | Damage System | `TECHNICAL_ARCHITECTURE.md` §3 批次 B（`DEC-66`：`DamageRequest`/`DamageResult` 欄位與可插拔管線） | `Q-P0-01`（DEF 適用魔傷、最低傷、抗性上下限、穿透與乘區、取整邊界）、`Q-P0-02`（`DEC-44` 暴擊殘留與敵方暴擊） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-002` | Damage Source | `TECHNICAL_ARCHITECTURE.md` §3 批次 B（`DEC-66`：`sourceCategory` 枚舉與獨立 `LifePaymentRequest` 通道） | `Q-P0-05`（`sg_cloak` 與零傷／全盾統計邊界）、`Q-P0-06`（反傷防禦規則） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-003` | HP & Shield System | `TECHNICAL_ARCHITECTURE.md` §3 批次 B（`DEC-66`：具名護盾池帳本 `ShieldEntry`、角鬥場暫停、`DEC-47` 移除超量轉盾） | `Q-P0-03`（招架 vs 夢境、多具名盾吸收序、`boundary` vs 樹人鎖血、命債致死交互）、`Q-P0-07`（`LI-06` `battleStartShield`/`regenPerRound`） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-004` | Target System | `TECHNICAL_ARCHITECTURE.md` §3 批次 D（`DEC-64`, `DEC-65`：`TargetSpec` 與角鬥場作用域隔離） | `Q-P0-08`（目標提前死亡重選標／多段中止規則、角鬥場跨場 Boss 階段與召喚互動） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-005` | Enemy System | `TECHNICAL_ARCHITECTURE.md` §3 批次 D（`DEC-64`, `DEC-65`：敵人 `templateId`/`instanceId` 統一表與入戰鎖定契約） | `Q-P0-08`（多敵死亡與跨場規則）、`Q-P2-03`（`BAL-40`～`42` 敵屬性與 1～4 人威脅預算曲線） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) & `PENDING_VALIDATION` (`P2`) |
| `TDD-006` | Aggro System | `TECHNICAL_ARCHITECTURE.md` §3 批次 D（`DEC-65`：獨立仇恨表與一般選標 vs 特殊選標分離） | `Q-P0-08`（仇恨生成與衰減公式 `BAL-30`/`31`、聖騎 130%/×3 與樹精 150%/狼 50%/邀戰 +50% 合成方式） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-007` | Status System | `TECHNICAL_ARCHITECTURE.md` §3 批次 C（`DEC-65`, `DEC-67`：四層生命週期標籤、三計時軌、互斥群組、煉金淨化白名單） | `Q-P0-05`（固定全局結算點 7 階段排序）、`Q-P0-07`（`DEC-17` 互斥覆蓋策略、一般 DOT 疊加、探索衰減量） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-008` | Lifesteal System | `TECHNICAL_ARCHITECTURE.md` §3 批次 B.4（`DEC-13`, `DEC-47`, `DEC-66`：依 `isPrimaryTarget && hpDamage` 進統一治療管線） | `Q-P0-08`（多段累計取整與無效／不可指定目標判定） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-009` | Reaction System | `TECHNICAL_ARCHITECTURE.md` §3 批次 C.5（`DEC-67`：Action/Effect/Event/Reaction 分層、`ReactionChainContext` 與四層防護架構） | `Q-P0-05`（全局反擊排序）、`Q-P0-06`（FIFO/LIFO、死亡後反應存續、四層硬性上限不截斷多敵燕返） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) |
| `TDD-010` | Equipment System | `TECHNICAL_ARCHITECTURE.md` §3 批次 E（`DEC-64`, `DEC-69`：`equip:` 命名空間、技能欄位 CD 繼承、互斥阻擋、換裝防刷血） | `Q-P1-01`（固定槽位數、`DC-04` 47 件槽位表、智／卜重複裝去留、`LI-07` 舊欄位）、`Q-P2-03`（`BAL-38` 隨機詞條與掉落） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-011` | Enemy AI | `TECHNICAL_ARCHITECTURE.md` §3 批次 D.3（`DEC-65`：`EnemyAIStrategy` 與公開行動預告 `publicPreview` 契約） | `Q-P0-08`（選標與跨場規則）、`Q-P2-03`（`BAL-40`～`42` 普怪權重與 Boss 階段參數） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) & `PENDING_VALIDATION` (`P2`) |
| `TDD-012` | Reforge System | 重鑄與附魔系統已依 `DEC-27` 暫時移除（本階段維持移除，不恢復） | 無 | `REMOVED` |
| `TDD-013` | Event & Dungeon System | `TECHNICAL_ARCHITECTURE.md` §3 批次 E.4（`DEC-68`, `DEC-69`：`FloorPlan` 預規劃、`pendingForks` 選擇前鎖定、`EventStateMachine`） | `Q-P1-05`（死亡房主代理、`LI-10` 探索陷阱保留、背包滿格）、`Q-P2-03`（`BAL-43`～`47`）、`Q-P3-02`（`BAL-48`～`49` 首篇內容） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-014` | CTB & AP System | `TECHNICAL_ARCHITECTURE.md` §3 批次 C.2～C.3（`DEC-45`, `DEC-46`, `DEC-67`：可序列化 CTB、相對進度公式、六大行動隔離、角鬥場子時間軸） | `Q-P0-04`（固定 Tie-break、多開場優先排序、道具／換裝確切 AP、額外行動邊界）、`Q-P2-01`（`BAL-03` SPD 上下限模擬） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) & `PENDING_VALIDATION` (`P2`) |
| `TDD-015` | Summon System | `TECHNICAL_ARCHITECTURE.md` §3 批次 D.3（`DEC-38`, `DEC-55`, `DEC-64`：獨立 `instanceId`/CTB、屬性快照、主人死與戰後全清） | `Q-P0-08`（角鬥場跨場互動與仇恨合成）、`Q-P2-02`（德魯伊 3 狼獨立 CTB 平衡模擬） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P0`) & `PENDING_VALIDATION` (`P2`) |
| `TDD-016` | Multiplayer & Control | `TECHNICAL_ARCHITECTURE.md` §3 批次 F.2～F.4（`DEC-70`：`controlToken` 雜湊、`controlVersion`、雙通道 Envelope、房間單寫者佇列） | `Q-P1-05`（死亡房主平票與跳過敘事代理、離線自動普攻逾時、營地替換資源）、`Q-P1-06`（並發領取回饋） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-017` | Persistence & Recovery | `TECHNICAL_ARCHITECTURE.md` §3 批次 F.4～F.5（`DEC-65`, `DEC-70`, `DEC-71`：V2 六組概念表、7 天 TTL、樂觀鎖、無副作用純重演） | `Q-P1-06`（`DC-12` 戰中同步寫入 vs 非同步批次、重演 Hash 分歧回退策略） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-018` | Cloud Content Versioning | `TECHNICAL_ARCHITECTURE.md` §3 批次 F.6（`DEC-71`：`contentVersion` 開局鎖定、舊素材保留、純佔位符插值、Studio 資料沙箱） | `Q-P1-06`（`DC-11` 後端核心引擎升級與 7 天舊冒險相容策略） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-019` | RNG & Determinism | `TECHNICAL_ARCHITECTURE.md` §3 批次 C.6（`DEC-68`：可序列化 32-bit PRNG、穩定呼叫序、19 項卜者白名單註冊表） | `Q-P1-03`（`DC-24` 智者三態逆位區間分配、多卜者同觀測順序與空間不足轉移） | `TECHNICAL_CONFIRMED` 介面 / `PENDING_USER_CONFIRMATION` (`P1`) |
| `TDD-020` | Tech Stack & Schema | `TECHNICAL_ARCHITECTURE.md` §1 & §3 批次 A/F（`DEC-63`, `DEC-64`, `DEC-65`, `DEC-71`, `DEC-72`：使用者確認技術棧、模組拓樸、ID 命名空間、JSDoc/JSON Schema/`node:test`、Supabase V2 概念表） | 技術選型核心已確認；細節受 `Q-P0-01`（取整）、`Q-P1-01`（裝備槽位鍵）、`Q-P1-06`（同步寫入與版本相容）聯動 | **`CONFIRMED` 技術棧 / `TECHNICAL_CONFIRMED` 契約**（`NOT_IMPLEMENTED`） |

# Dungeon Abyss 2.0 — Technical Design Document (TDD)

> **文件狀態**：`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`  
> **實作狀態**：`NOT_IMPLEMENTED`（尚未實作任何核心引擎、職業模組、前端、GUI、測試程式或資料庫遷移）。  
> **權威分工**：本文件定義系統架構、模組責任邊界、共通戰鬥與持久化技術契約，以及待定案技術項目（`TDD-001` ～ `TDD-020`）。遊戲規則見 [GDD.md](GDD.md)，決策紀錄見 [DECISIONS.md](DECISIONS.md)（`DEC-01` ～ `DEC-52`），待定數值見 [BALANCE_PENDING.md](BALANCE_PENDING.md)，跨系統矛盾見 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)。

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

## 4. 職業與系統擴充介面草案 (`PENDING_DESIGN`)

職業模組預計透過事件與效果生命週期介面接入引擎（取代硬編碼分支）：
- **全局／戰鬥鉤子**：`onAdventureStart`、`onFloorEnter`、`onNonCombatEncounterEnd`、`onBattleStart`、`onGlobalRoundStart`、`onGlobalRoundEnd`、`onPersonalTurnStart`、`onPersonalTurnEnd`、`onBattleEnd`。
- **行動與結算鉤子**：`onGetAvailableSkills`、`validateAction`、`onComputeApCost`、`beforeAction`、`executeSkill`、`afterAction`、`onModifyStats`、`onModifyRoll`、`onModifyOutgoingDamage`、`onBeforeDefense`、`onAfterDamageMitigation`、`onShieldAbsorb`、`onLifeProtection`、`onDamageDealt`、`onDamageTaken`、`onBeforeHeal`、`onHealReceived`、`onBeforeStatusApply`、`onUnitDeath`、`onUnitRevive`、`onEquipChange`。

---

## 5. Pending Technical Design Decisions (`PENDING_DESIGN`)

以下所有通用核心引擎與服務契約均維持 **`PENDING_DESIGN`**（`TDD-012` 已依 `DEC-27` 改標 `REMOVED`），待 Phase 1F 後續逐批討論定案，現階段禁止實作或擅自拍板：

| ID | 系統 | 待討論事項 | 狀態 |
|---|---|---|---|
| `TDD-001` | Damage System | 完整傷害結算順序、DEF 適用範圍（是否適用魔傷）、多段扣 DEF 通用規則（武士燕返已定逐段扣 50% DEF）、最低傷害、穿透、抗性上限、增減傷乘區、特殊標籤（方程／架刀）、取整邊界；**既有通用暴擊率／暴擊傷害與敵方暴擊定義因 `DEC-44` 須同步重新確認** | `PENDING_DESIGN` |
| `TDD-002` | Damage Source | 傷害來源分類枚舉（普攻／主動／追擊／反擊／反傷／DOT／自傷／友傷／敵直擊／環境）、有效傷害段數計數邊界（`sg_cloak`：零傷／全盾吸收／N=0）與生命消耗資源支付介面（如狂亂反噬／命債） | `PENDING_DESIGN` |
| `TDD-003` | HP & Shield System | 同類型護盾池帳本結構、吸收優先序、角鬥場暫停／恢復護盾介面、`battleStartShield`／`regenPerRound`（`LI-06`）、**超量治療轉盾已依 `DEC-47` 全面移除**、特殊生命保護（`boundary`／`bloodsong`／樹人鎖血／匿蹤免傷）與獨立生命消耗之優先順序 | `PENDING_DESIGN` |
| `TDD-004` | Target System | 主／次／多目標、不可指定、獨立 CTB 子戰鬥隔離作用域（角鬥場內外時間同步、召喚物與 Boss 階段跨場事件）、目標提前死亡與普攻自動改標規則 | `PENDING_DESIGN` |
| `TDD-005` | Enemy System | 敵人 `templateId`／`instanceId` 生命週期、生成、召喚、移除、死亡、快照與多人難度鎖定結構 | `PENDING_DESIGN` |
| `TDD-006` | Aggro System | 獨立仇恨表生成／全局回合衰減公式、嘲諷倍率與持續時間（連動 `LI-05` 聖騎士、角鬥士）、召喚物仇恨與無視嘲諷規則 | `PENDING_DESIGN` |
| `TDD-007` | Status System | 狀態疊加、刷新、獨立計時、通用互斥群組覆蓋規則（含 `sage_exposed` vs `dissociate`）、探索衰減量、淨化、多個全局回合結算效果同時觸發之優先順序，以及「職業資源 vs 狀態」邊界 | `PENDING_DESIGN` |
| `TDD-008` | Lifesteal System | 主目標實際生命損失基準、多段累計、無效目標判定、受治療修正／禁療連動與特殊全體吸血覆寫 | `PENDING_DESIGN` |
| `TDD-009` | Reaction System | Action / Effect / Event / Reaction 佇列、反應優先級、觸發鏈上下文（如狂熱協奏加成繼承與清除）、追擊／反擊連鎖上限、反傷規則、死亡反應存續與四層防循環硬性上限 | `PENDING_DESIGN` |
| `TDD-010` | Equipment System | 固定裝備部位數、專屬與通用共用欄位規則、專屬裝備部位映射、裝備規則直接互斥（如村雨／羽織、豎琴／提琴）、戰中換裝技能欄位冷卻繼承、換裝後被動／maxHp 清理與隨機詞條結構 | `PENDING_DESIGN` |
| `TDD-011` | Enemy AI | 普怪權重決策、菁英／Boss 行為腳本、行動後重決策、行動預告公開欄位與失誤率（破綻印記）管線 | `PENDING_DESIGN` |
| `TDD-012` | Reforge System | 重鑄與附魔系統已依 `DEC-27` 暫時移除 | `REMOVED` |
| `TDD-013` | Event & Dungeon System | 混合生成資料結構、洞穴線索映射、多階段／連鎖事件狀態機與共同／個人確認協定 | `PENDING_DESIGN` |
| `TDD-014` | CTB & AP System | 已確認標準 SPD 100、全局回合 100、`T=10000/SPD`、`Delay=(10000/SPD)*(AP/3)`、基礎 AP 3、個人回合冷卻（`DEC-45`/`DEC-46`）；**尚待定案**：SPD 上下限（`PENDING_VALIDATION`）、道具／換裝確切 AP、額外行動 AP／次數／CTB 邊界、多個開場優先效果排序、固定 Tie-break 規則與其餘 10 職舊優先級映射 | `PENDING_DESIGN` |
| `TDD-015` | Summon System | 召喚物獨立 CTB／SPD／AP 初始化、自動 AI、受擊規則、欄位上限與主人死亡／戰後清理契約 | `PENDING_DESIGN` |
| `TDD-016` | Multiplayer & Control | 無帳號匿名控制憑證設計、斷線 120 秒移交、操作逾時自動普攻、死亡房主決策代理、同步點等待與背包並行領取鎖定 | `PENDING_DESIGN` |
| `TDD-017` | Persistence & Recovery | 房號 7 天 TTL、戰後 Snapshot ＋ 戰中 Event Log 格式、事件提交原子邊界、崩潰重演防重複結算與冪等鍵 | `PENDING_DESIGN` |
| `TDD-018` | Cloud Content Versioning | 內容即時版本號生成、進行中冒險版本鎖定、舊素材引用保留、動態文案數值插值與引擎更新舊存檔相容策略 | `PENDING_DESIGN` |
| `TDD-019` | RNG & Determinism | 種子化 RNG 狀態序列化（支援斷線／崩潰重現）與卜者正逆位機率干涉統一介面 | `PENDING_DESIGN` |
| `TDD-020` | Tech Stack & Schema | 後端語言（Node.js ESM vs TypeScript）、前端架構、WebSocket vs Socket.IO 與全新資料庫 Schema 選型 | `PENDING_DESIGN` |

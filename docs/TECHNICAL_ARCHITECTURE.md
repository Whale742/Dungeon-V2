# Dungeon Abyss 2.0 — 底層技術架構與引擎契約規劃 (`TECHNICAL_ARCHITECTURE.md`)

> **文件狀態**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（本文件僅為技術架構、模組責任、資料結構與介面契約規劃；**不含任何正式程式碼、JSON Schema 檔案、SQL Migration 或套件安裝**）。  
> **權威分工**：  
> - 本文件定義模組拓樸、依賴方向、單次行動資料流與六批次（A～F）核心技術契約。  
> - 既有 19 項有效 TDD 追蹤與狀態表見 [TDD.md](TDD.md)（`TDD-012` 保持 `REMOVED`）。  
> - 所有需使用者拍板之遊戲機制與架構取捨集中於 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)（`Q-P0-01` ～ `Q-P1-06`）。  
> - 自主確認之工程決策收錄於 [DECISIONS.md](DECISIONS.md)（`DEC-63` ～ `DEC-72`，標記 `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED`）。  
> - 未來實作順序與驗收門檻草案見 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md)。

---

## 1. 確認技術棧與工程基準（`TDD-020` / `DEC-63`）

| 面向 | 確認選型 | 工程約束與未來選型原則（`TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED`） |
|---|---|---|
| 後端執行環境 | Node.js `>= 22.0.0`、純 JavaScript ES Modules（ESM，`import`/`export`） | 維持 `package.json` `"type": "module"`；不引入 TypeScript 編譯管線與轉譯開銷。 |
| HTTP 層 | Express | 僅負責 REST API、靜態資源、健康檢查與 Studio API 路由；不承載戰鬥狀態。 |
| 即時多人通訊 | Socket.IO | 僅負責房間頻道、意圖接收、權威事件／快照廣播與斷線偵測；不沿用 V1 事件名。 |
| 前端架構 | 原生 HTML / CSS / JavaScript（ESM） | 不使用 React / Vue / 前端打包框架；嚴格隔離 `stores` / `gui` / `presentation`。 |
| 持久化 | Supabase PostgreSQL（全新 V2 Schema） | 不遷移 V1 Schema；採 `Snapshot`（戰後／檢核點）＋ `Event Log`（戰中）；憑證僅留伺服器環境變數。 |
| 自動化測試 | Node.js 原生 `node:test` + `node:assert/strict` | 無需引入 Jest / Vitest；確保核心引擎測試可脫離網路、DB 與瀏覽器毫秒級執行。 |
| 型別輔助 | JSDoc + 靜態型別檢查（未來導入 `tsc --noEmit --allowJs --checkJs`） | 透過 `jsconfig.json` 與 JSDoc `@typedef` / `@param` / `@returns` 提供靜態檢查，不改寫為 `.ts`。 |
| 資料契約驗證 | JSON Schema（Draft 2020-12 概念） | 未來實作時選用輕量標準驗證器（如 Ajv，待 Phase 2A 授權安裝），統一驗證 Transport 輸入、內容資料與存檔載入。 |
| 套件管理與架構 | `npm`、模組化單體（Modular Monolith） | 伺服器權威、獨立戰鬥引擎、明確事件與反應管線；不引入微服務或外部訊息佇列。 |

---

## 2. 系統模組拓樸、目錄草案與依賴方向

### 2.1 模組責任與目錄草案（維持現有目錄結構，不為形式過度拆分）

| 目錄／入口 | 責任範圍 | 允許依賴 | 嚴格禁止 |
|---|---|---|---|
| `server/app.js`、`server/config/` | 未來組裝入口（DI 組合 Root）、讀取環境變數、註冊職業與內容模組 | `server/*`、`shared/` | 不寫戰鬥規則；不將金鑰寫入程式碼。 |
| `server/engine/` | **純函式／可重現通用核心引擎**：CTB、AP/CD、數值、傷害、生命、護盾、治療、狀態、實體、選標、仇恨、事件、反應管線、中央 RNG、裝備框架、探索生成框架 | 僅 `server/engine/*`、`shared/` | **禁止**依賴 Express、Socket.IO、Supabase、DOM、真實時鐘（`Date.now`/`setTimeout`）、`Math.random()`、**職業 ID 分支**、`archive/`。 |
| `server/modules/roles/{role-id}/` | 15 個職業獨立規格實作（基礎數值、技能、被動、職業資源、專屬裝備鉤子、職業專用檢查） | `server/engine/`（契約介面）、`shared/` | 不直接讀寫 DB／Socket／DOM；不直接修改其他職業私有內部狀態。 |
| `server/modules/{enemies,equipment,consumables,dungeon,events}/` | 敵人 AI 與階段、通用／專屬裝備定義、消耗品、冒險篇章與岔路池、事件劇本 | `server/engine/`（契約介面）、`shared/` | 不承載房間狀態或網路邏輯。 |
| `server/services/` | 房間生命週期、單寫者指令佇列、匿名控制權憑證、冒險主循環協調、Snapshot/EventLog 持久化、內容版本鎖定 | `server/engine/`、`server/modules/`、`shared/`、DB Client | 不直接實作傷害／CTB 細節；不暴露私有權威欄位給前端。 |
| `server/transport/`（建議新增） | HTTP REST 與 Socket.IO 訊息收發、Envelope 與 Schema 驗證、錯誤碼映射、房間投影推送 | `server/services/`、`shared/` | **禁止**直接修改 `BattleState` 或計算戰鬥結果。 |
| `server/studio/` | 管理員獨立驗證、內容資料 CRUD、發布前 Schema 與引用檢查、自動建立新版 `contentVersion` | `server/services/content/`、`shared/`、DB Client | 禁止執行任意程式碼（`eval`/動態腳本）或覆寫核心戰鬥規則。 |
| `shared/` | 前後端共用 Protocol Envelope、語意識別碼（ID 命名空間常數）、錯誤碼、公開投影與意圖 Schema | 無外部執行期依賴 | **禁止**包含伺服器私有戰鬥權威狀態（如 RNG 內部種子／狀態、隱藏深度、未揭露岔路內容）。 |
| `public/` | 原生前端：`pages/`、`js/{core,network,stores,scenes,gui,presentation,audio,studio,dev}/`、`css/*`、`assets/` | `shared/`（公開契約） | **GUI 禁止計算正式傷害／命中／CD／勝負**；**Presentation 禁止修改權威狀態**；**禁止依賴 GUI 固定 DOM ID**。 |
| `tests/` | 未來 `node:test` 測試：`engine/`、`roles/`、`gameplay/`、`multiplayer/`、`persistence/`、`integration/` | 對應受測模組 | 不依賴 `archive/v1/` 執行正式邏輯。 |
| `archive/v1/` | V1 唯讀封存與追溯證據 | 無 | **嚴禁**在 `server/`、`shared/`、`public/` 匯入或透過 HTTP 靜態公開提供。 |

### 2.2 模組依賴方向圖

```mermaid
flowchart TD
    PublicGUI["public/js/gui + scenes (Read-Only UI & Intent)"]
    PublicPres["public/js/presentation (Event Player & Audio)"]
    Shared["shared/ (Protocol, Public Schemas, IDs, Error Codes)"]
    Transport["server/transport/ (Express + Socket.IO Adapter)"]
    Studio["server/studio/ (Admin Auth & Data-Only Publishing)"]
    Services["server/services/ (Room Queue, Control, Persistence, Version)"]
    AppRoot["server/app.js + config/ (Composition Root)"]
    Modules["server/modules/ (15 Roles, Enemies, Gear, Dungeon, Events)"]
    Engine["server/engine/ (Pure Deterministic Core Engine)"]
    DB["Supabase PostgreSQL (V2 Schema)"]

    PublicGUI --> Shared
    PublicPres --> Shared
    PublicGUI --> Transport
    Transport --> PublicPres
    Transport --> Shared
    Transport --> Services
    Studio --> Shared
    Studio --> Services
    AppRoot --> Transport
    AppRoot --> Studio
    AppRoot --> Services
    AppRoot --> Modules
    AppRoot --> Engine
    Services --> Engine
    Services --> Modules
    Services --> Shared
    Services --> DB
    Modules --> Engine
    Modules --> Shared
    Engine --> Shared
```

### 2.3 單次玩家行動的完整資料流

```mermaid
sequenceDiagram
    participant GUI as Frontend GUI
    participant Trans as server/transport
    participant Svc as server/services (Room Queue)
    participant Eng as server/engine (Pure Core)
    participant Role as server/modules/roles
    participant DB as Supabase PostgreSQL
    participant Pres as Frontend Presentation

    GUI->>Trans: ActionIntent Envelope (opId, seq, stateVersion, controlToken)
    Trans->>Trans: Schema & Envelope Validation
    Trans->>Svc: enqueueRoomCommand(roomCode, command)
    Svc->>Svc: Verify ControlToken, Active Turn Actor & Idempotency (opId)
    Svc->>Eng: stepBattle(battleState, actionIntent, contentBundle, registry)
    Eng->>Role: validateAction / onComputeApCost (via Hook Registry)
    Eng->>Eng: Deduct AP, Set Skill CD / Usage, Create Root ActionContext
    Eng->>Role: executeSkill (emits Effect Requests)
    Eng->>Eng: Unified Damage / Heal / Shield / Status / LifePayment Pipeline
    Eng->>Eng: Drain Reaction Queue (4-Layer Anti-Loop Guard)
    Eng->>Eng: Reschedule CTB / Advance Virtual Time / Check Win-Lose
    Eng-->>Svc: StepResult (nextState, authoritativeEvents, presentationEvents, rngState)
    Svc->>DB: Commit Event Log (with idempotencyKey & stateVersion)
    Svc->>Trans: Broadcast Public State Projection + Presentation Events
    Trans-->>GUI: State Projection Update (Redacted Private Fields)
    Trans-->>Pres: Ordered Presentation Events (Playback Only)
```

### 2.4 權威狀態所有權、純引擎介面與修改邊界（`DEC-65`）

1. **單一寫入權（Single-Writer Authority）**：每個房間實例（`roomCode`）在伺服器記憶體中由 `RoomCommandQueue` 嚴格序列化所有狀態變更（戰鬥行動、戰中換裝、岔路投票、背包領取、商店購買、控制權移交），消除同房競態。
2. **純引擎執行介面（無 I/O、無真實時間）**：
   ```text
   stepBattle(
     state: BattleState,
     intent: ActionIntent,
     ctx: { content: ContentBundle, registry: ModuleRegistry, rules: RulesetConfig }
   ) -> StepResult {
     ok: boolean,
     errorCode?: ErrorCode,
     nextState: BattleState,
     events: AuthoritativeEvent[],
     presentationCues: PresentationCue[],
     audit: { rootActionId, rngCallsUsed, stateHash }
   }
   ```
3. **確定性保證**：在相同的 `(initialBattleState, contentVersion, engineVersion, rngState, intentSequence)` 條件下，無論是否連接 Express、Socket.IO、Supabase 或瀏覽器，結果與 `stateHash` 必須 100% 一致；玩家思考與前端演出耗時絕不改變 `virtualTime`。
4. **引擎與職業解耦（Hook 註冊與注入）**：啟動時由 `server/app.js`（或測試組裝工廠）將 15 個職業模組註冊至 `ModuleRegistry`。引擎僅依資料欄位（`unit.roleId`、`skill.id`、`equip.id`、`status.id`）查表呼叫對應生命週期鉤子，**禁止**在 `server/engine/` 寫出 `if (unit.roleId === 'samurai')` 類硬編碼分支。

---

## 3. 六批次核心技術契約

---

### 批次 A：技術棧與核心資料契約（`TDD-020` / `DEC-63`、`DEC-64`、`DEC-65`、`DEC-72`）

#### A.1 既有已定案規則
- 技術棧確認（Node.js 22+ ESM、Express、Socket.IO、原生前端、Supabase PostgreSQL V2、node:test、JSDoc、JSON Schema、npm、`DEC-63`）。
- 敵人區分 `templateId` 與戰鬥唯一 `instanceId`（`DEC-11`）；召喚物獨立 `instanceId`（`DEC-38`）；技能與裝備 ID 必須分離命名空間（如 `skill:alc_flask` vs `equip:alc_flask`，`DEC-54`）。
- 雲端內容版本鎖定與動態文案插值（`DEC-42`）；雙軌背包、固定裝備部位與 15 職業規格（`DEC-29`～`DEC-62`）。

#### A.2 ID 命名空間與實例識別契約（`DEC-64`）
所有靜態定義與動態實例強制採統一前綴或欄位分離，防止不同子系統 ID 碰撞：

| 類型 | 格式規範 | 範例 | 備註 |
|---|---|---|---|
| 職業模板 | `role:{roleId}` | `role:alchemist` | 對應 `docs/ROLE_MANIFEST.json` 的 15 個 `role-id`。 |
| 技能定義 | `skill:{roleOrScope}:{skillId}` 或分離欄位 `{ namespace: "skill", id: "alc_flask" }` | `skill:alc_flask`、`skill:basic` | **強制與裝備分離**，解決煉金 `alc_flask` 技能與賢者燒瓶同名問題。 |
| 裝備定義 | `equip:{equipId}` | `equip:alc_flask`、`equip:sa_murasame` | 全部 47 件專屬裝與通用裝共用 `equip:` 命名空間。 |
| 狀態定義 | `status:{statusId}` | `status:sage_exposed`、`status:dissociate` | 區分 `templateId` 與場上實例 `statusInstanceId`。 |
| 敵人模板 / 實例 | 模板 `enemy:{templateId}`；實例 `u_enemy_{seq}` | `enemy:goblin_scout` / `u_enemy_003` | 實例 ID 單場戰鬥單調遞增、絕不重用（`DEC-11`）。 |
| 玩家 / 召喚物實例 | 玩家 `u_player_{slot}`；召喚物 `u_summon_{seq}` | `u_player_1` / `u_summon_002` | 與敵人同處 `BattleState.units` 統一表，以 `faction` 區分。 |
| 隨機事件 ID | `rng:{scope}:{eventKey}` | `rng:alchemist:flask_backfire` | 對應卜者 19 項白名單註冊表（`DEC-61`）。 |
| 操作與事件 ID | `op_{uuid}` / `evt_{battleId}_{seq}` / `act_{seq}` | `evt_b12_0048`、`act_0015` | 供冪等驗證、`causationId` 與 `rootActionId` 追蹤。 |

#### A.3 狀態分層與投影邊界（`DEC-65`）
為防止作弊、資料洩漏與存檔膨脹，所有狀態嚴格劃分為五層：

| 狀態分層 | 內容範例 | 是否持久化 | 是否傳送前端 |
|---|---|---|---|
| 1. **持久權威狀態（Persistent State）** | 角色基礎屬性、HP、裝備、技能 CD、職業資源、持久狀態、冒險節點歷史、背包、金幣、EXP、內容版本號 | 是（Snapshot） | 經裁剪後轉公開投影 |
| 2. **衍生計算屬性（Derived State）** | 有效 `P` / `M` / `Pe` / `DEF` / `SPD` / 抗性、可用技能清單、預覽 AP 成本 | 否（每次由持久狀態＋內容＋鉤子純計算重建） | 計算結果可附於投影供 UI 顯示 |
| 3. **公開前端投影（Public Projection）** | 隊友／敵人公開血量、護盾總量與具名摘要、狀態列表、CTB 行動條順序、敵方公開預告、岔路視覺線索 | 否（即時生成） | 是（唯一合法前端狀態來源） |
| 4. **伺服器私有狀態（Server-Private State）** | 樓層隱藏深度、尚未選擇之岔路實際遭遇、控制權憑證雜湊、防作弊稽核雜湊、敵方隱藏 AI 權重 | 是（獨立私有欄位／表） | **嚴禁傳送前端** |
| 5. **可重現 RNG 狀態（Deterministic RNG State）** | PRNG 演算法名稱、初始 `seed`、當前內部狀態向量、累積呼叫計數 `callIndex` | 是（Snapshot 與 Event Log 檢核點） | **嚴禁傳送前端** |

#### A.4 核心資料結構概念示例（不可執行 Markdown 草案）

```jsonc
// BattleState 概念結構（禁止存檔 Infinity / NaN；無自然到期以 expiresAtVt: null 表示）
{
  "schemaVersion": "2.0.0-draft",
  "engineVersion": "2.0.0-alpha.0",
  "contentVersion": "cv_20261224_0001",
  "battleId": "btl_0007",
  "encounterType": "ELITE",
  "partySizeAtEnter": 4,
  "floorIndex": 3,
  "phase": "AWAITING_ACTION", // INIT | RUNNING_TICK | AWAITING_ACTION | RESOLVING | SUB_BATTLE | ENDED
  "virtualTime": 200,         // 整數或固定精度基準；全局回合結算點為 100, 200, 300...
  "globalRound": 2,
  "nextGlobalTickAtVt": 300,
  "activeActorId": "u_player_1",
  "activeTurnContext": {
    "turnKind": "NORMAL_PERSONAL_TURN",
    "apRemaining": 3,
    "apSpentThisTurn": 0,
    "usedSkillIdsThisTurn": [],
    "swappedEquipmentThisTurn": false,
    "sageComputationUsedThisTurn": false
  },
  "ctbQueue": [
    { "unitId": "u_player_1", "nextActionAtVt": 200.0, "relativeProgress": 1.0, "paused": false, "tieOrder": 1 }
  ],
  "subBattle": null,          // 角鬥場啟動時保存 ArenaScope（含凍結快照與場內進度）
  "units": {},                // Map<instanceId, UnitInstance>
  "battlefieldEffects": [],   // 例：弓箭手唯一全戰場陷阱 arrowTrap
  "rngState": { "algo": "sfc32", "seed": "hex...", "state": [0, 0, 0, 0], "callIndex": 42 },
  "seqCounters": { "unit": 6, "event": 48, "action": 15, "shield": 19, "status": 31 }
}
```

```jsonc
// UnitInstance 核心概念（持久核心欄位 vs 職業模組私有資源槽）
{
  "instanceId": "u_player_2",
  "templateId": "role:paladin",
  "faction": "PLAYER",        // PLAYER | SUMMON | ENEMY
  "ownerUnitId": null,        // 召喚物指向主人 instanceId
  "alive": true,
  "flags": { "targetable": true, "attackable": true, "inArena": false },
  "baseStats": { "maxHp": 90, "atk": 8, "def": 10, "spd": 95, "baseAp": 3, "baseAggroWeight": 1.3 },
  "hp": 90,
  "level": 1,
  "exp": 0,
  "equipmentSlots": {},       // 具體槽位鍵待 Q-P1-01 定案
  "skillSlots": [
    { "slotIndex": 0, "skillId": "skill:basic", "cooldown": 0, "battleUses": 0 },
    { "slotIndex": 1, "skillId": "skill:pal_glory", "cooldown": 0, "battleUses": 0 },
    { "slotIndex": 2, "skillId": "skill:pal_grace", "cooldown": 0, "battleUses": 0 }
  ],
  "shields": [],              // ShieldEntry[]（具名護盾池帳本）
  "statuses": [],             // StatusInstance[]（一般增益／減益／DOT／HOT／硬控）
  "roleResources": {},        // 職業模組專屬序列化資源（嚴禁未分類混入 statuses）
  "aggroTable": {}            // 僅敵人實例使用：Map<targetInstanceId, number>
}
```

```jsonc
// ActionIntent / GameEvent / Snapshot 概念契約
{
  "ActionIntent": {
    "opId": "op_9f2a...",
    "battleId": "btl_0007",
    "actorId": "u_player_1",
    "intentType": "USE_SKILL", // USE_SKILL | USE_ITEM | SWAP_EQUIPMENT | END_TURN | FLEE
    "skillSlotIndex": 1,
    "targetIds": ["u_enemy_001"],
    "payload": {}
  },
  "AuthoritativeEvent": {
    "eventId": "evt_btl_0007_0048",
    "seq": 48,
    "virtualTime": 200,
    "rootActionId": "act_0015",
    "causationId": "evt_btl_0007_0047",
    "eventType": "DAMAGE_RESOLVED",
    "actorId": "u_player_1",
    "targetId": "u_enemy_001",
    "payload": {}
  }
}
```

#### A.5 數值表示與序列化約束（`DEC-65`）
- **JSON 安全**：所有持久化與傳輸狀態嚴禁出現 `Infinity`、`-Infinity`、`NaN`、`undefined` 或 `Map`/`Set` 原生物件；「無自然到期（戰後清除）」統一以 `expiresAtVt: null, clearOnBattleEnd: true` 表達。
- **中間精度與取整邊界**：虛擬時間（`T = 10000 / SPD`）與傷害中間運算保留 IEEE-754 雙精度浮點，比較時採固定容差或定點分數（建議虛擬時間比較以 `1e-9` epsilon 判定「同時間點」，避免 `10000/110 * 3` 類浮點尾差誤判先後）；所有影響遊戲傷害／治療／護盾數值之取整位置，均透過 `RulesetConfig.roundingPolicy` 注入，待 `Q-P0-01` 確認後鎖定。
- **Schema 驗證邊界**：1. Transport 入口驗證 `Envelope` 與 `ActionIntent`；2. Content Loader 載入雲端內容包前驗證全部 `SkillDefinition`／`EquipmentDefinition`／`EnemyTemplate`；3. Persistence 讀寫前驗證 `Snapshot` 與 `EventLog` 的 `schemaVersion`。

#### A.6 依賴與待確認
- **自主確認**：`DEC-63`、`DEC-64`、`DEC-65`、`DEC-72`（`TECHNICAL_CONFIRMED / NOT_IMPLEMENTED`）。
- **待使用者確認**：裝備槽位鍵名依賴 `Q-P1-01`；取整邊界依賴 `Q-P0-01`。
- **驗收案例**：[TEST_PLAN.md](TEST_PLAN.md) `T-01`、`T-11`、`T-13`、`T-14`；[PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) Phase 2A。

---

### 批次 B：傷害、治療、生命支付與護盾池（`TDD-001` ～ `TDD-003`, `TDD-008`; `DC-20`, `DC-22`）

#### B.1 既有已定案規則
- 統一傷害管線（`DEC-08`、`DEC-34`）：傷害類型為 `phys` / `mag` / `true`，與傷害來源獨立。
- 移除通用雙爆（`DEC-44`），保留職業明文機率爆發（如武士 `sa_cut`）。
- 固定扣 `DEF` 再算抗性（`DEC-34`）；部分扣防與無視防禦乘算：武士燕返 `50% DEF`（`DEC-50`）、弓箭手箭雨 `25% DEF` × 獵弓 `0.75`（`DEC-59`）、智者方程每敵 `DEF / N`（`DEC-60`）。
- 特殊傷害契約：村雨架刀先防抗減傷再 `×0.5`（`DEC-14`）；智者混亂可被盾吸收且非敵擊（`DEC-15`）；智者方程排除凶兆與非方程易傷（`DEC-16`、`DEC-60`）；織夢蝴蝶夢境於命中／閃避／匿蹤後、護盾前介入，排除反傷／環境／生命支付（`DEC-53`）；過載躍遷多段／群傷均分保留中間精度（`DEC-52`）；重弩混合箭最大餘數法（`DEC-59`）。
- 全面移除超量治療轉盾（`DEC-47`）；保留獨立護盾、角鬥士治／盾轉鼓舞（上限 `+20`）、卜者一般治療 1:1 優先抵債（含滿血抵債）。
- 統一吸血以主目標實際 HP 損失為基準（`DEC-13`）；獨立生命支付（狂亂反噬、卜者命債到期）獨立於傷害事件，不觸發受擊反應。

#### B.2 統一傷害、生命支付、治療與護盾資料契約（`DEC-66`）

```jsonc
// DamageRequest（每次對單一目標單一段傷害之請求；多目標／多段拆為獨立請求並共享 rootActionId 與 hitGroupId）
{
  "requestId": "dmg_001",
  "rootActionId": "act_0015",
  "causationId": "evt_btl_0007_0045",
  "hitGroupId": "grp_001",        // 用於區分同一多段／群傷（如狂刀多段僅判 1 次、鬥志不重計、過載均分）
  "hitIndex": 0,
  "hitCount": 10,
  "isPrimaryTarget": true,
  "sourceUnitId": "u_player_3",
  "targetUnitId": "u_enemy_001",
  "damageType": "phys",           // phys | mag | true
  "sourceCategory": "ACTIVE",     // BASIC | ACTIVE | EXTRA_ACTION | FOLLOW_UP | COUNTER | REFLECT | DOT | SUMMON | SELF | ALLY | ENVIRONMENT | EQUATION
  "skillId": "skill:a_rain",
  "rawBaseAmount": 7,
  "defMultiplier": 0.25,          // 技能扣防係數（預設 1.0；燕返 0.5；箭雨 0.25；智者方程 1/N）
  "resistancePenetration": 0.0,   // 0..1（如穿甲箭 1.0、智者 ODD 1.0、EVEN 0.4）
  "flags": {
    "canDodge": true,
    "canBeBlockedByStealth": true,
    "canTriggerParry": false,     // 僅敵方主動攻擊為 true
    "canDreamConvert": true,
    "isEquation": false,          // true 時自動排除凶兆與非方程易傷（DEC-16）
    "countsForStargazerCloak": true,
    "canTriggerReactions": true
  }
}
```

```jsonc
// DamageResult（強制分離各項統計欄位，供各職業被動精準查詢，不得混用）
{
  "requestId": "dmg_001",
  "targetUnitId": "u_enemy_001",
  "outcome": "HIT",               // HIT | MISS | DODGED | STEALTH_NEGATED | PARRIED | CONVERTED_TO_HEAL | INVALID_TARGET
  "rawDamage": 7,                 // 進入防抗前之攻擊端計算值
  "mitigatedDamage": 5,           // 通過 DEF／抗性／減傷／夢境轉換後、進入護盾前之傷害
  "shieldAbsorbed": 2,            // 護盾池吸收總量（附 shieldBreakdown: [{ shieldId, poolKind, absorbed, broken }]）
  "bloodsongAbsorbed": 0,         // 角鬥士特殊血池吸收量
  "hpDamage": 3,                  // 實際扣除之 HP（吸血、聖騎普攻盾／榮耀追蹤、法袍群療之權威基準）
  "overkill": 0,                  // 超過剩餘 HP 之溢出量
  "lifeProtectionTriggered": null,// 若觸發宇宙邊界／樹人鎖血則記錄保護來源 ID
  "targetDied": false,
  "convertedHealResult": null     // 若經美夢轉化則附 HealResult
}
```

```jsonc
// LifePaymentRequest（完全獨立於 DamageRequest，絕不走傷害管線與受擊鉤子）
{
  "requestId": "lp_001",
  "rootActionId": "tick_200",
  "targetUnitId": "u_player_5",
  "sourceTag": "bard_frenzy_backlash", // bard_frenzy_backlash | augur_fate_debt_expire
  "amount": 7,
  "minRemainingHp": 1,                 // 狂亂反噬 = 1；命債到期 = 0（可致死）
  "respectLethalProtection": null      // 由 RulesetConfig 依 Q-P0-03 注入，未確認前不寫死
}
```

```jsonc
// ShieldEntry（具名護盾池帳本項目）
{
  "shieldId": "shd_019",
  "poolKind": "GENERAL",          // GENERAL | DEDICATED_PHYS | DEDICATED_MAG | DEDICATED_TRUE | ROLE_FORM
  "namedType": "paladin_glory_team", // paladin_basic | paladin_glory_self | paladin_glory_team | paladin_grace_shield | warrior_shield | druid_treant | sage_even | generic
  "sourceUnitId": "u_player_2",
  "amount": 35,
  "maxAmount": 35,
  "createdAtVt": 100,
  "expiresAtVt": 300,             // null 表示無自然到期（如 paladin_basic）
  "createdSeq": 19,
  "clearOnBattleEnd": true,
  "clearOnFormEnd": false,        // 德魯伊樹人盾為 true
  "pausedByArena": false,         // 進入角鬥場暫停吸收，退場恢復
  "stackPolicy": "STACK",         // STACK | REPLACE_HIGHER（如智者偶盾）| REFRESH
  "tags": ["paladin_glory"]       // 供 pal_glory +20% 增傷與 pal_banner 持盾檢查查詢
}
```

#### B.3 可插拔統一傷害管線與鉤子點（候選階段，未定序位保留配置插槽）

1. **前置驗證**：目標存活／`attackable` 合法性檢查（不合法則回傳 `INVALID_TARGET`）。
2. **命中／閃避／匿蹤層**：命中率（含破綻未命中）、閃避（弓箭手 40%、蹲伏 0%）、刺客匿蹤免傷（`onBeforeHitCheck` / `onTryNegateHit`）。
3. **【待確認排序槽 A：`Q-P0-03`】武士狂刀招架 vs 織夢蝴蝶夢境轉換**：
   - 引擎透過 `RulesetConfig.parryVsDreamOrder` 決定先執行 `onTryParry` 或 `onTransformDamage`。
   - 美夢（`dream_heal`）轉交統一治療管線並以 `CONVERTED_TO_HEAL` 結束；惡夢（`nightmare`）將 `damageType` 轉為 `true` 並跳過防抗。
4. **攻擊端修正**：基礎公式 → 職業明文機率爆發（非通用雙爆，`DEC-44`）→ 攻擊修正（含過載躍遷均分、觸發鏈 `+5`、智者 `Pe` 隔離）。
5. **防禦、抗性與穿透層**：
   - `true` 傷害跳過本層。
   - 有效防禦扣除：`effectiveDef = target.def * request.defMultiplier * gearDefIgnoreMultiplier`（乘算契約已定；`mag` 是否適用 `DEF` 與最低傷害由 `Q-P0-01` 配置）。
   - 抗性計算、穿透與降抗先後及上下限由 `Q-P0-01` 配置。
6. **減傷／易傷／分攤／特殊終端修正**：
   - 排除 `isEquation` 對凶兆與非方程易傷的適用（`DEC-16`）。
   - 互斥群組（`sage_exposed` vs `dissociate`）僅計一份 `+10%`（`DEC-17`）。
   - 角鬥場內一般減傷失效（`DEC-49`）；德魯伊樹人 50% 分攤後再套自身 30% 減傷（`DEC-55`）；村雨架刀於一般防抗減傷後最終 `×0.5`（`DEC-14`）。
   - 加算／乘算乘區劃分由 `Q-P0-01` 配置。
7. **護盾吸收層（`ShieldLedger`）**：
   - 角鬥場內一般護盾暫停（`pausedByArena = true`）。
   - 專用盾優先，其次依 `RulesetConfig.shieldConsumePolicy`（到期時間／建立順序／具名盾規則，待 `Q-P0-03` 確認）扣減並記錄每筆 `broken: boolean`（供戰士 `w_thorn_shield` 偵測敵攻完全擊破一般護盾）。
8. **特殊血池層**：角鬥士 `bloodsong` 吸收剩餘傷害（`DEC-49`）。
9. **【待確認排序槽 B：`Q-P0-03`】致死保護與實際 HP 損失**：
   - 計算預期扣血；若將降至 `<= 0`，依 `RulesetConfig.lethalProtectionPriority` 呼叫註冊之致死保護鉤子（觀星者 `boundary`、德魯伊樹人鎖 1 HP 變樹）。
   - 產出最終 `hpDamage` 與 `overkill`。
10. **死亡判定與事件發佈**：若 `hp === 0` 標記死亡並發出 `UNIT_DIED`；發出 `DAMAGE_RESOLVED` 供吸血（`TDD-008`）、受擊疊層、反擊累積、段數統計（`sg_cloak`）與反應佇列消費。

#### B.4 統一治療管線（`DEC-47` 移除超量轉盾）
1. 驗證目標存活（一般治療不可復活）。
2. 角鬥士攔截鉤子（`onInterceptHealOrShield`）：角鬥士依規格轉換為鼓舞（上限 `+20`），不進入普通回血。
3. 禁療與受治療倍率（如煉金治療通用增益 `+10%/層`）計算 `effectiveHeal`。
4. **卜者命債優先清償（`DEC-61`）**：若目標為卜者且持有命債，即使已滿血亦以 `1:1` 優先按 FIFO 清償命債（註：卜者 `aug_reckon` 清償 `>=15` 觸發之獎勵治療標記 `bypassFateDebt: true`，依規格不被自身命債再吸）。
5. 剩餘治療量回復 HP：`actualHpHealed = min(target.maxHp - target.hp, remainingHeal)`；**超量部分 `overheal = remainingHeal - actualHpHealed` 一律捨棄，嚴禁轉盾（`DEC-47`）**。
6. 吸血（`TDD-008`）：讀取 `DamageResult.hpDamage`（僅 `isPrimaryTarget === true`，排除護盾與溢出），乘以吸血比例後送入本統一治療管線。

#### B.5 依賴與待確認
- **自主確認**：`DEC-66`（欄位分離、生命支付獨立通道、具名護盾帳本結構、鉤子介面）。
- **待使用者確認**：`Q-P0-01`（DEF 適用魔傷、最低傷害、抗性上下限、乘區、穿透、取整）、`Q-P0-02`（`DEC-44` 暴擊殘留與敵方暴擊）、`Q-P0-03`（招架 vs 夢境、多盾順序、致死保護順序與命債交互）、`Q-P0-05`（零傷／全盾統計邊界）、`Q-P0-08`（吸血多段與無效目標）。
- **驗收案例**：[TEST_PLAN.md](TEST_PLAN.md) `T-01`、`T-03`、`T-05`。

---

### 批次 C：CTB、AP/CD、狀態、事件與中央 RNG（`TDD-007`, `TDD-009`, `TDD-014`, `TDD-019`; `DC-21`, `LI-17`）

#### C.1 既有已定案規則
- CTB 標準 `SPD = 100`、全局回合 `100` VT、`T = 10000 / SPD`、`Delay = (10000 / SPD) × (AP_spent / 3)`、基礎 `AP = 3`、個人回合初扣 CD、變速保留相對進度、同時間先全局結算、同刻先有效 `SPD` 後固定序（`DEC-45`、`DEC-46`）。
- 智者專屬 CTB 最小間隔鉤子：`Delay = max(AP_Delay, 10000 / effSPD)`（`DEC-60`）。
- 吟遊詩人 `b_buff` 取消原行動時點、依有效 `SPD` 降序提前（不含自身與召喚物）、`+5` 攻擊綁觸發鏈上下文（`DEC-51`）；角鬥士 `g_arena` 獨立 CTB 子戰鬥與場外凍結（`DEC-49`）。
- 卜者 19 項中央 RNG 白名單、每全局 1 次干涉、固定全局結算後刷新、單事件最多一次干涉（`DEC-61`）。

#### C.2 六大行動概念型別隔離（`DEC-67`）
引擎以明確列舉嚴格區分六種執行上下文，避免任何冷卻／AP／次數誤刷：

| 概念型別 (`TurnOrExecKind`) | 補滿基礎 AP (`3`) | 個人回合初扣 CD | 推進硬控計數 | 重算 CTB Delay | 推進智者階段／敵回合初老化／陷阱 |
|---|---|---|---|---|---|
| 1. `ACTIVE_ACTION`（單次主動行動） | 否（扣除當回合 AP） | 否 | 否 | 結束回合時合計 | 依技能規格 |
| 2. `NORMAL_PERSONAL_TURN`（正常個人回合） | **是** | **是** | **是**（受控跳過仍扣 CD） | **是**（依本回合消耗 AP） | **是** |
| 3. `EXTRA_ACTION`（額外行動，如刺客連擊） | **待 `Q-P0-04` 定案** | **否** | **否** | **否**（不重複延遲） | **否**（`DEC-60`, `DEC-62`） |
| 4. `EXTRA_FULL_PERSONAL_TURN`（額外完整個人回合，預留） | 是 | 預設**否**（除非明文） | 否 | 依明文 | 預設否（敵陷阱待 `Q-P1-04`） |
| 5. `GLOBAL_ROUND_TICK`（固定全局結算點 `t=100k`） | 否 | 否 | 否 | 否 | 否（結算 DOT/HOT/反擊/斗篷/刷新干涉） |
| 6. `REACTION_CHAIN`（被動反應／反擊／追擊） | 否（預設 `0 AP`） | **否** | **否** | **否** | **否** |

#### C.3 可序列化 CTB Scheduler 契約
- **時間推進演算法**：
  1. 檢查是否存在 `nextGlobalTickAtVt <= minUnitActionVt + EPS`：若成立，推進 `virtualTime = nextGlobalTickAtVt`，執行全局回合結算並設 `nextGlobalTickAtVt += 100`。
  2. 否則選取未暫停存活單位中 `nextActionAtVt` 最小者（同時間點先比有效 `SPD` 降序，再依 `Q-P0-04` 定案之固定 Tie-break）。
- **變速保留相對進度公式（`DEC-45`）**：
  - 設單位於 `scheduledAtVt` 排程至 `nextActionAtVt`（原區間 `oldInterval = nextActionAtVt - scheduledAtVt`）。
  - 在時刻 `t` 變速使週期從 `T_old` 變為 `T_new`：已走進度 `p = clamp((t - scheduledAtVt) / oldInterval, 0, 1)`；剩餘比例 `1 - p`；新剩餘時間 `remainingNew = (1 - p) * oldInterval * (T_new / T_old)`；更新 `nextActionAtVt = t + remainingNew`（`scheduledAtVt` 重記為 `t`，確保多次變速單調且可序列化）。
- **行動提前（`ActionAdvance`）**：取消目標現有排程，將目標（群組內依有效 `SPD` 降序）插至 `virtualTime` 佇列前端，並附掛 `TriggerChainContext.inheritedMods`（如 `b_buff` `+5` 攻）；目標完成行動後依最新 `SPD` 與 `AP` 重排。
- **角鬥場獨立子時間軸（`SubBattleScope`）**：進入時對所有場外單位與全局時鐘設定 `paused = true`（記錄 `pausedAtVt`），僅對角鬥士與目標敵人開放子時間軸並沿用兩人既有進度與剩餘 AP；退場時將子戰場經過之時間標記為局部時間而不推進場外 `virtualTime` 與狀態剩餘時間，並恢復場外單位與一般護盾。
- **召喚物進出**：召喚時排入 `nextActionAtVt = virtualTime + 10000 / summon.spd`；死亡、主人死亡或戰後立即移出 `ctbQueue`。

#### C.4 狀態引擎與資源分離契約
- **四層生命週期標籤**（解決 `DC-05` 結構層）：
  1. `combat_only_status`：死亡清、戰後清（例：`paladin_basic`、`boundary`、角鬥場狀態、破綻、殘心）。
  2. `persistent_status`：死亡清、戰後保留、非戰鬥遭遇結束結算一次（例：煉金友軍反噬 DOT、探索增益／減益）。
  3. `battle_resource`：職業專屬欄位，由職業模組定義死亡是否保留，戰後清空（例：`warriorStacks` 死亡留／戰後清、卜者命債死亡清／戰後清）。
  4. `adventure_resource`：職業專屬欄位，跨戰與跨層保留（例：重弩彈藥、智者 `X` 與 `X` 負債）。
- **計時軌分離**：
  - `GLOBAL_VT`：一般 BUFF/DEBUFF（如 200 VT），於 `virtualTime >= expiresAtVt` 到期。
  - `GLOBAL_TICK`：DOT/HOT（如煉金獨立實例 DOT），於每個固定全局結算點觸發並 `remainingTicks -= 1`。
  - `PERSONAL_TURN`：硬控（暈眩／催眠／變樹）與變身持續回合，於目標正常個人回合計數扣除。
- **通用互斥群組（`mutexGroupId`）**：例如 `group:non_eq_vuln_10` 涵蓋 `sage_exposed` 與 `dissociate`（覆蓋／並行策略由 `Q-P0-07` 注入）。
- **淨化與轉化白名單（`DEC-54`）**：每個狀態明標 `category`（`GENERAL_BUFF` / `GENERAL_DEBUFF` / `DOT` / `HOT` / `HARD_CC` / `ROLE_SPECIAL`）與 `cleansable: boolean`；煉金 `alc_fate` 嚴格僅操作 `cleansable === true` 之負面狀態與 `GENERAL_BUFF` 6 類增益，絕不誤清職業資源、護盾或裝備被動。

#### C.5 事件、反應佇列與四層防循環（`DEC-67`）
- **四層概念不混用**：
  - `Action`：玩家／AI 發出之頂層意圖（具 `rootActionId`）。
  - `Effect`：技能或反應產生的原子狀態／數值請求（傷害、治療、上盾、上狀態、改 CD、拉條）。
  - `AuthoritativeEvent`：不可變權威事實紀錄（持久化與重演基準），並映射產生唯讀 `PresentationCue` 供前端演出。
  - `Reaction`：由事件觸發之衍生效果，進入引擎內部 `ReactionQueue`（與演出完全無關）。
- **`ReactionChainContext` 結構**：
  ```jsonc
  {
    "rootActionId": "act_0015",
    "causationId": "evt_btl_0007_0048",
    "depth": 2,
    "eventsEmittedInRoot": 14,
    "perEffectTriggerCounts": { "assassin_extra_action": 2 },
    "inheritedMods": [{ "source": "bard_b_buff", "atkBonus": 5, "nonStackableKey": "bard_advance_atk" }],
    "blockedSourceTags": ["reflect"] // 防止反傷或反擊遞迴
  }
  ```
- **四層防循環防護（`DEC-37`）**：
  1. **觸發來源限制**：自傷、友傷、反傷、生命支付預設禁止觸發敵擊反應；反傷 `canTriggerReactions = false`。
  2. **根行動與觸發鏈追蹤**：每個衍生反應必攜帶同一 `rootActionId` 與遞增 `depth`，避免單一事件對同一觸發器重複重入。
  3. **個別效果次數上限**：例如刺客額外行動一般上限 3 次／`s_boots` 硬上限 4 次、法袍每主動技限 1 次、織機每人每全局 15% 上限。
  4. **核心硬性安全上限**：超過 `maxReactionDepth` 或 `maxEventsPerRootAction` 時安全中止並寫入告警事件（具體門檻待 `Q-P0-06` 確認，確保不截斷合法多敵燕返／箭雨）。

#### C.6 中央種子化 RNG 與卜者干涉白名單（`DEC-68`）
- **中央服務**：所有隨機呼叫必經 `RngService.roll(state, rollRequest)`，嚴禁呼叫 `Math.random()`。
- **PRNG 演算法**：採純 JS 32-bit 確定性 PRNG（如 `sfc32` 或 `xoshiro128**`），完整狀態僅 4 個 `uint32` ＋ `callIndex`，可直接 JSON 序列化與重演；禁止玩家藉斷線重連重抽。
- **穩定呼叫順序**：對多目標擲骰（如煉金濺射 DOT、陰陽師符咒老化）強制先依穩定排序（`instanceId` 升序／符咒建立序）再依序抽樣，確保跨環境重現。
- **卜者白名單註冊表（`DEC-61`）**：
  - 每次 `roll()` 必帶 `rngEventId`（例如 `rng:warrior:w_strike_fail`）。
  - 註冊表靜態聲明 19 項白名單之 `allowedAugurMode: "UPRIGHT" | "REVERSED" | "SAGE_TRISTATE" | "NONE"`；未登錄者一律視為 `NONE`。
  - 單一隨機事件最多受干涉 1 次、僅調百分點門檻並執行**單次擲骰**（禁止重抽）；逆位先檢查命債剩餘空間（`60 - totalDebt >= cost`），不足則不得攔截。

#### C.7 依賴與待確認
- **自主確認**：`DEC-67`、`DEC-68`（六大行動型別、CTB 可序列化格式、四層狀態標籤、PRNG 與白名單架構）。
- **待使用者確認**：`Q-P0-04`（Tie-break、多開場排序、道具／換裝 AP、額外行動邊界）、`Q-P0-05`（全局結算點同時事件排序與 `sg_cloak` 邊界）、`Q-P0-06`（反應佇列序、死亡存續、安全上限）、`Q-P0-07`（互斥與探索衰減）、`Q-P1-03`（智者三態逆位區間與多卜者選取）。
- **待模擬驗證**：`Q-P2-01`（`SPD` 上下限）。

---

### 批次 D：實體、目標、仇恨、敵人 AI 與召喚物（`TDD-004` ～ `TDD-006`, `TDD-011`, `TDD-015`）

#### D.1 既有已定案規則
- 敵人與召喚物皆具唯一 `instanceId`（`DEC-11`, `DEC-38`）；死亡清空狀態與該敵殘心／符咒／破綻，主人死亡或戰後清除召喚物。
- 聖騎士基礎選標權重 `130%`、`pal_grace` 最終權重 `×3`（非強制嘲諷，僅限一般選標，`DEC-10`, `DEC-57`）；德魯伊樹精 `150%`／狼 `50%`（`DEC-55`）；角鬥士邀戰 `+50%`（`DEC-49`）。
- 敵人共用 CTB/AP，普怪權重決策、菁英固定獨立設計、Boss 多條件階段且非全免控；入戰依隊伍人數以威脅預算鎖定難度（`DEC-39`）。
- 敵正常個人回合初依序觸發弓箭手全戰場陷阱（致死取消行動，`DEC-59`）與陰陽師 6 步符咒老化（`DEC-62`）。

#### D.2 實體註冊與目標選取契約
- **EntityRegistry**：統一管理 `PLAYER` / `SUMMON` / `ENEMY`；查詢介面 `getAliveUnits(faction, scope)` 自動過濾死亡、`!targetable` 與角鬥場作用域隔離（場內只見對手，場外單位對場內不可見）。
- **目標模式（`TargetSpec`）**：
  - `SINGLE_ENEMY` / `SINGLE_ALLY` / `SINGLE_DEAD_ALLY` / `SINGLE_ANY_UNIT`（如 `dw_butterfly`）
  - `ALL_ENEMIES` / `ALL_ALLIES` / `OTHER_ALLIES_NO_SUMMON`（如 `b_buff`）
  - `PRIMARY_PLUS_SECONDARY`（如 `m_blast`、`alc_flask`、`sa_cut`）
  - `ROUND_ROBIN_ALIVE_ENEMIES`（如 `a_rain` 10 箭輪流分配，遇死亡跳過）
- **提前死亡與多段重選標**：由 `TargetSpec.onTargetDiedMidAction` 宣告（`STOP_REMAINING` 如重弩齊射、`RETARGET_NEXT_ALIVE` 如箭雨輪流、`SKIP_FOLLOWUP` 如 `m_robe` 主目標死亡不追擊）；通用預設重選標行為待 `Q-P0-08` 定案。

#### D.3 仇恨與敵方 AI 決策介面
- **AggroTable（每敵實例獨立）**：
  - 記錄對每個合法敵對目標（含可受擊召喚物）之仇恨值，於每個全局回合結算點依 `aggroDecayRate` 衰減（公式待 `Q-P0-08` 定案）。
  - **目標權重分離**：僅 `GENERAL_WEIGHTED` 選標套用仇恨值 × 職業基礎權重（聖騎 `1.3`、樹精 `1.5`、狼 `0.5`）× 嘲諷／邀戰倍率（`pal_grace ×3`、`g_sacrifice +50%`）；`AOE`、`FIXED_TARGET`、`LOWEST_HP`、`HIGHEST_HP`、`LOCKED_MULTIHIT` 均不套用嘲諷倍率（`DEC-57`）。
- **EnemyAI 介面與公開預告**：
  ```text
  EnemyAIStrategy.decideIntent(state, enemyUnit, rng) -> {
    skillId, targetMode, lockedTargetIds?, publicPreview: { intentCategory, targetHint, warningLevel }
  }
  ```
  - 普怪採加權隨機技能表；菁英／Boss 採事件驅動階段腳本（監聽 HP 閾值、全局回合數或特定狀態事件切換階段）。
  - 公開預告（`publicPreview`）寫入 Public Projection，不含隱藏傷害隨機數或私有權重。
- **召喚物框架（`SummonManager`）**：
  - 召喚時建立獨立 `UnitInstance`（`faction: "SUMMON"`, `ownerUnitId`），快照召喚瞬間之屬性與裝備加成（如 `dru_resonance`），排入 CTB；輪到時呼叫輕量自動攻擊 AI。
  - 監聽 `UNIT_DIED`（若為主體死亡立即移除所屬召喚物並移出 CTB）與 `BATTLE_END`（全面清除）。
- **難度與人數鎖定契約**：進入戰鬥時由 `EncounterDifficultyAdapter` 計算並鎖定 `partySizeAtEnter`、`threatBudget`、`enemySpawnList` 與基礎縮放倍率（供 `dw_false_dream` 查詢，`DC-27`）；戰鬥中減員不重算。

#### D.4 依賴與待確認
- **自主確認**：`DEC-64`、`DEC-65`（統一實體表、作用域過濾、公開預告結構）。
- **待使用者確認**：`Q-P0-08`（提前死亡重選標、仇恨生成／衰減與倍率合成公式、吸血邊界、角鬥場跨場 Boss 階段與召喚物互動）。
- **待模擬驗證**：`Q-P2-03`（`BAL-40`～`BAL-42` 敵人屬性與 1～4 人威脅預算曲線）。

---

### 批次 E：裝備、職業資源、雙軌背包與地下城冒險（`TDD-010`, `TDD-013`; `DC-04`, `DC-18`, `DC-24` ～ `DC-27`）

#### E.1 既有已定案規則
- 固定裝備部位，47 件專屬裝與通用裝共用欄位（`DEC-30`）；重鑄系統維持 `REMOVED`（`TDD-012`、`DEC-27`）；移除腐蝕（`DEC-12`）、隊長技（`DEC-09`）、通用雙爆（`DEC-44`）、超量轉盾（`DEC-47`）。
- 已確認裝備直接互斥：`sa_murasame` vs `sa_haori`、`b_harp` vs `b_violin`、`w_greatsword` vs 副手（含 `w_thorn_shield`）、`a_crossbow` 與其他弓共武器位。
- 戰中換裝安全規則：限換 1 部位、主動技替換採**技能欄位繼承 CD**、卸重弩清彈、換裝不重觸開場優先／不取消狂亂反噬／增加 `maxHp` 不免費回復當前 HP（下降時截斷 `hp = min(hp, maxHp)`）。
- 雙軌背包：隊伍背包固定 20 格＋個人背包，自由領取不擲骰（`DEC-29`）；金幣個人持有可互轉，戰鬥金幣／EXP 僅存活角色取得（`DEC-27`, `DEC-31`）。
- 混合生成洞穴探索：入層預規劃、岔路 2～4 條、選擇前鎖定遭遇禁重抽、僅揭露視覺線索與目前樓層、每層保底 1 營地＋1 商店、隱藏深度後必經 Boss、樓層間固定安全休整區（`DEC-24`～`DEC-26`）。

#### E.2 裝備引擎契約（`DEC-69`）
- **裝備定義資料結構**：
  ```jsonc
  {
    "id": "equip:w_greatsword",
    "nameKey": "equip.w_greatsword.name",
    "roleRestriction": "role:warrior", // null 表示通用裝備
    "rarity": "SPECIAL",               // COMMON | UNCOMMON | RARE | EPIC | LEGENDARY | SPECIAL
    "slotType": "TWO_HAND_WEAPON",     // 最終槽位表待 Q-P1-01 確認
    "occupiesSlots": ["mainHand", "offHand"],
    "unique": true,
    "mutexEquipIds": [],               // 明確互斥清單（如 sa_murasame <-> sa_haori）
    "statMods": [],
    "skillSlotOverrides": [{ "slotIndex": 2, "replaceWithSkillId": "skill:w_cleave" }],
    "hookModuleId": "equip_hook:w_greatsword"
  }
  ```
- **技能欄位 CD 繼承契約**：冷卻值（`cooldown`）與同回合使用次數追蹤儲存於 `UnitInstance.skillSlots[slotIndex]` 而非技能 ID 上；穿脫替換技能型裝備（`w_greatsword`、`b_violin`、`a_crossbow`）時僅替換 `skillId` 指標，完整保留既有 `cooldown` 與本回合已使用標記。
- **換裝原子結算流程**：1. 驗證 AP、職業限制、唯一性、`mutexEquipIds` 與目標槽位相容性 → 2. 觸發舊裝備 `onUnequip`（例：清重弩彈藥、清大魔導護符臨時魔攻、清刺客皮甲計數）→ 3. 寫入新裝備並觸發 `onEquip` → 4. 重算衍生屬性（`SPD` 變動套用相對進度保留；`maxHp` 變動僅在下降時截斷 `hp`，絕不免費治療）。
- **待決職業裝備衝突追蹤**：47 件裝備清單已於 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) §六核對完成；尚待確認之槽位數與舊重複裝疊加（`sge_lens`、`sge_rule`、`aug_amethyst`）及未讀欄位（`LI-07`）統一歸入 `Q-P1-01`。

#### E.3 雙軌背包與原子交易契約
- **資料模型**：`AdventureState.teamBag`（上限 20 格，每格含 `itemInstanceId`、`templateId`、`stackCount`、`lockedByOpId`）與各角色 `personalBag`（上限待 `Q-P1-05` / `BAL-36`）。
- **原子指令**：
  - `CLAIM_TEAM_ITEM(actorId, itemInstanceId)`：於房間單寫者佇列內檢查物品仍存在於 `teamBag` 且個人背包有空間，單步原子轉移；第二名並行領取者立即收到 `ERR_ITEM_ALREADY_CLAIMED`。
  - `BUY_SHOP_ITEM(actorId, shopOfferId)`：檢查共享庫存 `> 0` 且個人金幣足夠，單步原子扣款減庫存並入包。
  - `TRANSFER_GOLD(fromActorId, toActorId, amount)`：檢查餘額且 `amount > 0` 整數，單步原子轉帳。

#### E.4 地下城混合生成與事件狀態機契約（`TDD-013`）
- **FloorPlan（伺服器私有）**：進入樓層時以中央 RNG 生成，記錄 `floorIndex`、`hiddenDepthTarget`、`bossTemplateId`、保底配額（`guaranteedCampRemaining >= 1`、`guaranteedShopRemaining >= 1`）、歷史遭遇紀錄與權重修正器。
- **ForkLock（選擇前鎖定）**：每次遭遇完成時立即以中央 RNG 生成 2～4 個 `ForkOption`（包含私有 `lockedEncounterSpec` 與公開 `clueVisualTags`），寫入 `AdventureState.pendingForks` 並持久化；玩家刷新或斷線只會讀回同一份鎖定岔路，杜絕重抽。
- **EventStateMachine**：多階段事件以 `{ eventId, currentStageId, flags, pendingChoices, pendingPersonalConfirmations }` 表示；共同選項走多數決（平票由存活決策代表決定，待 `Q-P1-05` 確認），涉及個人金幣／HP／物品消耗之選項進入 `AWAITING_PERSONAL_CONFIRM`，必須由本人送出確認指令始可扣減。

#### E.5 依賴與待確認
- **自主確認**：`DEC-69`（技能欄位 CD 繼承、換裝安全重算、原子背包交易、岔路選擇前鎖定模型）。
- **待使用者確認**：`Q-P1-01`（裝備槽數、47 件映射、重複疊加與 `LI-07`）、`Q-P1-02`（`DC-18` 燕返公式與第一批五職邊界）、`Q-P1-03`（`DC-24`, `DC-25` 智／卜邊界）、`Q-P1-04`（`DC-26`, `DC-27` 陰陽師／織夢／弓／戰／德邊界）、`Q-P1-05`（背包滿格、營地替換與探索陷阱 `LI-10`）。

---

### 批次 F：多人同步、持久化恢復與雲端版本化（`TDD-016` ～ `TDD-018`; `DC-09` ～ `DC-13`）

#### F.1 既有已定案規則
- 無玩家帳號，以隨機 6 位英數房號識別獨立冒險實例（避開有效房間與既有存檔），未開局全員離線 10 分鐘自動解散；開局後保存 7 天自動到期刪除（`DEC-21`, `DEC-43`）。
- 刷新恢復角色控制權；離線 120 秒或主動放棄開放其他玩家接管（死亡角色須復活後始可接管）；離線戰鬥逾時自動普攻（`DEC-22`）。
- 房主為純房間管理者；死亡房主保留管理權、遊戲決策權交由存活玩家（`DEC-21`, `DEC-40`）。
- Snapshot（戰後完整）＋ Event Log（戰中必要事件與 RNG 狀態）恢復架構（`DEC-43`）。
- 雲端內容即時版本化：管理員修改成功即自動建立新版並對新冒險生效，已進行冒險鎖定起始版本並保留舊版素材引用；獨立管理控制台需獨立驗證且禁執行任意程式碼（`DEC-42`）。

#### F.2 匿名控制權憑證與防重放（`DEC-70`）
- **憑證發行**：玩家創建或加入房間認領角色時，伺服器簽發高熵隨機 `controlToken`（存於瀏覽器 `localStorage`／`sessionStorage` 依房號索引；伺服器僅存 `SHA-256(controlToken)` 雜湊與單調遞增 `controlVersion`）。
- **角色接管與防多控**：當原玩家離線滿 120 秒或主動放棄，新玩家執行 `TAKEOVER_HERO` 後，伺服器遞增該角色 `controlVersion`、替換 `controlTokenHash` 並廣播控制權變更；舊連線攜帶過期 Token 或舊 `controlVersion` 發出的任何指令一律拒絕（`ERR_CONTROL_REVOKED`）。
- **觀測者權限**：未持有任何角色控制權之連線標記為 `OBSERVER`，僅可接收公開投影與演出事件，禁止送出任何修改遊戲狀態的指令。

#### F.3 HTTP 與 Socket.IO 責任分工與訊息信封（`DEC-70`）

| 通道 | 適用操作 | 理由 |
|---|---|---|
| **HTTP REST**（Express） | 建立房間、查詢公開房間摘要、加入／驗證房號、領取重連快照、角色一覽靜態資料、健康檢查、Studio 管理員 API | 利於標準狀態碼、認證標頭、快取與冪等重試。 |
| **Socket.IO** | 房間即時連線、選角／準備、戰鬥意圖、岔路／事件投票、背包領取／交易、商店購買、同步點回報、權威事件與狀態差分廣播 | 低延遲雙向即時同步與斷線偵測。 |

- **統一上行訊息信封（`ClientCommandEnvelope`）**：
  ```jsonc
  {
    "protocolVersion": "2.0",
    "roomCode": "A7K9P2",
    "opId": "op_client_019283",   // 冪等鍵（重試沿用同一 opId）
    "clientSeq": 14,
    "expectedStateVersion": 48,   // 樂觀版本保護（防過期畫面誤送指令）
    "controlToken": "...",        // 僅傳於認證連線／握手或指令標頭，嚴禁寫入 log
    "commandType": "BATTLE_ACTION",
    "payload": {}
  }
  ```
- **下行同步與重連追補**：
  - 每次成功提交後，伺服器遞增 `room.stateVersion` 並廣播 `{ stateVersion, authoritativeSeq, deltaOrProjection, presentationCues }`。
  - 斷線重連攜帶 `lastSeenSeq`：若仍在當場戰鬥事件窗內且版本吻合，推送增量事件追補；否則直接下發最新公開快照（`FULL_SYNC_SNAPSHOT`），並將客戶端對齊至最近同步點（`DEC-41`）。
- **同步點等待邊界**：僅於「選角開局、岔路行走抵達遭遇、重要共同事件決策、樓層切換」設多人同步點；個別玩家的演出加速或對話速度不影響邏輯狀態，離線玩家自動視為已抵達同步點不卡死隊伍。

#### F.4 房間單寫者佇列與 DB 交易邊界（`DEC-70`）
- **房間鎖（In-Memory Per-Room Command Queue）**：負責同房間內所有指令的嚴格串行化執行、冪等表查重（近 N 筆 `opId`）與純引擎計算，防止同時行動、同件戰利品重複領取或商店超賣。
- **資料庫交易（DB Transaction）**：僅承載單次已驗證狀態變更的原子落地（寫入 `battle_events` 或更新 `adventure_snapshots` 並以 `WHERE room_code = $1 AND state_version = $2` 做樂觀鎖驗證），不將長計算留在 DB Transaction 內，避免連線池鎖死。

#### F.5 Supabase PostgreSQL V2 概念資料模型（`DEC-71`，僅概念規格，無 SQL）

| 概念資料表 | 主鍵／唯一約束 | 核心欄位與索引需求 | 用途與生命週期 |
|---|---|---|---|
| `content_versions` | PK `content_version` (text) | `schema_version`, `engine_min_version`, `bundle_jsonb`, `asset_manifest_jsonb`, `created_by_admin_id`, `created_at`, `checksum_sha256`；Index `(created_at DESC)` | 每次 Studio 修改成功自動建立不可變新版；舊冒險永保引用。 |
| `adventures` | PK `room_code` (char(6)) | `status` (`LOBBY`/`ACTIVE`/`ENDED`/`EXPIRED`), `content_version` (FK), `engine_version`, `host_seat_id`, `state_version` (bigint), `last_active_at`, `expires_at` (`last_active_at + 7d`)；Index `(expires_at)`、`status` | 冒險主索引與 7 天 TTL 清理依據。 |
| `adventure_seats` | PK `(room_code, seat_index)` | `role_id`, `control_token_hash`, `control_version` (int), `connection_status`, `disconnected_at`, `is_alive` | 管理匿名控制權、120 秒移交與死亡不可接管檢查。 |
| `adventure_snapshots` | PK `(room_code, snapshot_seq)` | `state_version`, `phase`, `public_state_jsonb`, `private_state_jsonb`, `rng_state_jsonb`, `state_hash`, `created_at`；Unique `(room_code, state_version)` | 戰後完整快照與戰前起始快照（重演基準）。 |
| `battle_events` | PK `(room_code, battle_id, event_seq)` | `op_id` (Unique per room), `state_version`, `intent_jsonb`, `rng_call_count`, `post_state_hash`, `created_at` | 戰中事件紀錄，供崩潰恢復重演與防重複提交。 |
| `studio_admins` & `studio_audit_logs` | PK `admin_id` / `audit_id` | 獨立管理者憑證雜湊、操作時間、變更前後 `content_version` 差異 | Studio 獨立權限與完整稽核軌跡。 |

- **7 天 TTL 清理與恢復策略**：排程清理任務定期刪除 `expires_at < now()` 且無活躍連線之房間紀錄（並設查詢期軟拒絕，到期即不再恢復）。
- **重演無副作用原則**：崩潰恢復時讀取最新 `adventure_snapshots`（戰前起點）並依序將 `battle_events` 中的 `intent_jsonb` 送入純函式 `stepBattle()` 重演；重演過程純計算重建記憶體狀態，**嚴禁**重新寫入 DB、重新發放獎勵、重新廣播通知或觸發任何外部副作用。

#### F.6 雲端內容版本化、動態文案與 Studio 安全（`DEC-71`）
- **版本鎖定**：建立冒險開局瞬間查詢最新 `content_versions` 並寫入 `adventures.content_version`，整場冒險（最長 7 天）全程唯讀鎖定該版本資料與舊素材路徑引用。
- **動態文案插值**：文本僅含安全佔位符（如 `造成 {{base}} + {{atkCoeff}}×P 物理傷害`），渲染時從當場鎖定的 `ContentBundle` 正式欄位純字串替換，**禁止**在文案中執行 JS 表達式或公式計算。
- **Studio 安全與資料／程式分離**：
  - Studio 僅可編輯白名單宣告式欄位（文案、數值參數、敵人表、事件圖節點、素材引用），發布前必經 JSON Schema、公式變數白名單與素材存在性驗證，驗證失敗原子拒絕不建新版。
  - **憑證安全**：Supabase Service Role Key、Studio Admin Secret 與 Session Signing Key 僅存於伺服器執行環境變數，嚴禁出現在 `public/`、`shared/`、Git Repo、前端 bundle 或系統日誌中。

#### F.7 依賴與待確認
- **自主確認**：`DEC-70`、`DEC-71`（憑證雜湊與控制版本、雙通道分工、單寫者佇列 vs DB 交易邊界、概念表結構、無副作用重演與 Studio 安全沙箱）。
- **待使用者確認**：`Q-P1-05`（死亡房主代理與離線自動普攻逾時產品語義）、`Q-P1-06`（引擎升級對 7 天舊冒險相容策略、戰中寫入同步 vs 非同步取捨、並發領取產品回饋）。

---

## 4. 跨機制驗收矩陣索引

為避免重複抄寫 15 職業完整設計，各批次契約與 15 職業規格之對應以引用維護：
- **15 職業總表與 47 件裝備清單**：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) §一、§六
- **15×11 傷害來源反應與資源生命週期矩陣**：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) §二～§四
- **12 項時間與行動交互稽核**：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) §五
- **全 15 職業 Golden Test 與標準模擬矩陣**：[TEST_PLAN.md](TEST_PLAN.md) 與 `docs/roles/{role-id}/verification-cases.md`
- **待使用者拍板決策包**：[PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)

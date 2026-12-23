# Dungeon Abyss 2.0 — Phase 2 及後續實作階段規劃草案 (`PHASE_2_IMPLEMENTATION_PLAN.md`)

> **文件狀態**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（**本文件為建議規劃草案，非已獲准之實作任務**；在 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) 對應前置問題獲使用者明確拍板並下達開工授權前，嚴禁啟動任何階段之正式程式碼實作或安裝 npm 依賴）。

---

## 1. 實作依賴總圖與雙關卡治理建議

為解決 [PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md) §2.3 存在的循環依賴（`Q-P0-09`），建議將驗收劃分為 **Gate 1（設計與契約授權）** 與 **Gate 2（實作後平衡模擬驗收）**：

```mermaid
flowchart LR
    P1G["Phase 1G\n架構規劃與決策包"] -->|"拍板 Q-P0-01~09 (Gate 1A)"| P2A["Phase 2A\n基礎資料契約/實體/RNG/測試"]
    P2A --> P2B["Phase 2B\nCTB/AP/傷害/護盾/狀態/反應核心"]
    P2B -->|"拍板 Q-P1-01~04 (Gate 1B)"| P2C["Phase 2C\n15職業/47專屬裝備/召喚/角鬥場"]
    P2C --> P2D["Phase 2D\n跨職整合與15職平衡模擬"]
    P2D -->|"審閱模擬報告並拍板 Q-P2 (Gate 2)"| P3A["Phase 3A\n服務層/多人控制/Transport/持久化"]
    P3A -->|"拍板 Q-P1-05~06"| P3B["Phase 3B\n冒險探索/雙軌背包/商店/敵人AI"]
    P3B --> P4["Phase 4\n雲端內容版本化與 Studio"]
    P4 --> P5["Phase 5\n原生前端 GUI 與獨立演出播放器"]
```

---

## 2. Phase 2 核心引擎與 15 職業實作階段草案

### Phase 2A：基礎資料契約、ID、實體、事件、RNG 與測試基礎
- **前置必決問題**：`Q-P0-09`（放行授權）；`DEC-63`～`DEC-68`、`DEC-72` 作為工程契約。
- **規劃實作內容**：
  - 建立 `shared/identifiers/`（命名空間常數、錯誤碼）、`shared/schemas/`（JSON Schema 正式檔）、`shared/protocol/`（Envelope 定義）。
  - 建立 `server/engine/entities/`（統一 `UnitInstance` 註冊表與 `instanceId` 分配）、`server/engine/events/`（權威事件與演出訊號隔離）、`server/engine/random/`（可序列化確定性 PRNG 與 19 項白名單註冊表骨架）、`server/engine/stats/`（持久 vs 衍生屬性重算管線）。
  - 建立 `ModuleRegistry` 生命週期鉤子註冊介面與 `tests/` 確定性測試資料工廠（使用 Node.js 原生 `node:test` + JSDoc 靜態型別檢查）。
- **核心驗收門檻**：
  1. 完全脫離 Express、Socket.IO、Supabase、瀏覽器與真實時鐘，即可建立完整 `BattleState`、執行序列化／反序列化並驗證 `stateHash` 一致。
  2. 相同種子與輸入序列跑 100 次產出位元級完全一致結果；零 `Math.random()`、零 `Date.now()`、零 `archive/v1/` 匯入。
  3. 靜態型別檢查（JSDoc `checkJs`）與既有結構邊界檢查 100% 通過。

---

### Phase 2B：通用戰鬥核心管線（CTB、AP/CD、傷害、生命、護盾、狀態、選標、反應）
- **前置必決問題**：**全部 P0 必須拍板**（`Q-P0-01` ～ `Q-P0-09`）。
- **規劃實作內容**：
  - `server/engine/actions/`：可序列化 CTB Scheduler（`T=10000/SPD`、`Delay=(10000/SPD)*(AP/3)`、變速保留相對進度、同刻 Tie-break、全局結算優先、行動提前 `ActionAdvance`、獨立 `SubBattleScope`）、基礎 AP 3、技能欄位 CD 繼承、六大行動型別驗證。
  - `server/engine/combat/`：統一傷害管線（`phys`/`mag`/`true`、部分扣防乘算、抗性穿透、減傷／易傷乘區、夢境與招架插槽）、獨立 `LifePayment` 通道、具名護盾池帳本（含角鬥場暫停與破盾事件）、統一治療與吸血（確認無超量轉盾 `DEC-47`）、致死保護優先序。
  - `server/engine/statuses/`：四層生命週期標籤、三計時軌（`GLOBAL_VT` / `GLOBAL_TICK` / `PERSONAL_TURN`）、通用互斥群組（`DEC-17`）、多實例獨立快照 DOT、淨化白名單。
  - `server/engine/combat/targeting` & `aggro`：目標合法性、仇恨表與全局衰減、一般權重倍率 vs 特殊選標分離。
  - `server/engine/events/reactions`：FIFO 反應佇列、`ReactionChainContext` 與四層防循環硬性安全上限。
- **核心驗收門檻**：
  1. 以「通用測試角色（Mock Roles）」完成可重現的多單位完整戰鬥（涵蓋多段、AOE、護盾、DOT/HOT、硬控、召喚、子戰鬥、反傷、拉條與防死循環壓力測試）。
  2. `server/engine/` 程式碼靜態掃描確認 **0 處以 15 職業 ID 為條件的硬編碼分支**。
  3. 通過 [TEST_PLAN.md](TEST_PLAN.md) `T-01`、`T-02`、`T-03`、`T-06`、`T-07`、`T-08`、`T-09`、`T-14` 核心測試群組。

---

### Phase 2C：15 職業模組、47 件專屬裝備、召喚物與 Golden Tests
- **前置必決問題**：**`Q-P1-01` ～ `Q-P1-04` 必須拍板**（裝備槽數、47 件映射與 15 職細部邏輯邊界）。
- **建議分批接入順序**（依引擎機制依賴由簡入繁，每批完成立即鎖定該批 Golden Test）：
  - **Batch 2C-1（基礎數值／護盾／反擊／統一吸血）**：`warrior`、`paladin`、`mage`、`archer`（驗證部分扣防乘算、全戰場陷阱、破盾反傷、具名四盾、重弩欄位 CD 繼承）。
  - **Batch 2C-2（多實例 DOT／召喚 CTB／匿蹤連擊／獨立招架）**：`alchemist`、`druid`、`assassin`、`samurai`（驗證無上限快照 DOT、6 類通用增益、3 隻召喚物獨立 CTB、4 連額外行動、獨立招架與燕返多敵段數）。
  - **Batch 2C-3（拉條／CD 操控／角鬥場子戰鬥）**：`bard`、`stargazer`、`gladiator`（驗證開場優先、觸發鏈 `+5` 繼承、過載均分精度、斗篷引擎實測段數、角鬥場場外凍結與 `bloodsong`）。
  - **Batch 2C-4（夢境轉換／雙階段最小間隔／19 項中央 RNG 干涉／敵初 6 步老化）**：`dreamweaver`、`sage`、`augur`、`onmyoji`（驗證蝴蝶夢境、虛假夢境比例縮放、智者 `DEF/N` 與 `max(AP Delay, 1T)`、卜者 19 項白名單與 FIFO 命債、陰陽師 6 步老化）。
- **核心驗收門檻**：
  1. 15 個職業模組完全位於 `server/modules/roles/{role-id}/`，接入過程不新增任何 `server/engine/` 職業 ID 硬編碼分支。
  2. 47 件專屬裝備全部完成註冊、槽位映射、互斥阻擋與戰中換裝防刷血／欄位繼承 CD 驗證。
  3. 全部 15 份 `docs/roles/{role-id}/verification-cases.md` Golden Test 100% 自動化通過（對應 `T-04`）。

---

### Phase 2D：跨職整合測試、壓力測試與 15 職業平衡模擬驗證（`Gate 2`）
- **前置條件**：Phase 2C 全部 Golden Tests 通過；本階段無須新建網路或 UI，直接以純引擎批次跑無頭模擬（Headless Simulation）。
- **規劃實作內容**：
  - 建立 `tests/integration/` 跨職業交互整合測試（`T-05`）：`b_buff`+`sg_clock` 連環拉條、`b_buff`+刺客 4 連、角鬥場與其餘 14 職同步、卜者 19 項全白名單干涉、四層防循環極端場。
  - 建立 `tests/gameplay/simulation/` 執行 [TEST_PLAN.md](TEST_PLAN.md) §4 標準化數值矩陣（1～4 人、3/5/10/20 全局回合、1～12 敵、DEF 0～20、抗性 0%～50%、SPD 70～130、白板／單裝／完整構築、平均／極端幸運／極端不幸）。
  - 針對 [BALANCE_PENDING.md](BALANCE_PENDING.md) §十一全部 15 職業高風險點產出結構化模擬報告（含 13 項共通評估指標）。
- **核心驗收門檻**：
  1. 產出客觀可重現的模擬數據與失衡清單（對應 `Q-P2-01`、`Q-P2-02`、`Q-P2-03`），**嚴禁未經使用者確認即擅自修改任何已確立的 15 職業數值**。
  2. 提交模擬報告交使用者審閱並確認 `SPD` 上下限、敵人曲線與必要數值微調後，始得正式通過 `Gate 2` 進入 Phase 3。

---

## 3. 後續服務層、冒險系統、Studio 與前端接入藍圖（Phase 3 ～ 5 僅規劃）

| 後續階段 | 前置依賴與必決問題 | 規劃實作範圍 | 核心驗收門檻 |
|---|---|---|---|
| **Phase 3A：多人房間、控制權、Transport 與持久化** | 通過 Phase 2D；拍板 `Q-P1-05`、`Q-P1-06` | `server/services/{identity,multiplayer,persistence}/`、`server/transport/`（Express + Socket.IO）、`supabase/migrations/` 全新 V2 Schema、單寫者 `RoomCommandQueue`、6 位房號、7 天 TTL、Snapshot＋Event Log 無副作用重演 | 通過 `T-10`、`T-11`、`T-12`（斷線 120 秒移交、控制權防多控、崩潰重演零重複結算、並發領取不複製） |
| **Phase 3B：冒險循環、雙軌背包、商店與敵人內容框架** | 完成 Phase 3A；拍板 `Q-P2-03`、`Q-P3-02`（首篇參數） | `server/engine/{adventure,inventory,economy}/`、`server/modules/{dungeon,events,enemies,consumables,equipment}/`（洞穴岔路混合生成與選擇前鎖定、營地／安全區、共享商店、金幣互轉、普怪／菁英／Boss 階段 AI） | 完成 1～4 人完整單局冒險無頭端對端跑通，刷新不重抽岔路／商店／獎勵 |
| **Phase 4：雲端內容版本化與獨立 Studio** | 完成 Phase 3B；拍板 `Q-P1-06`（`TDD-018`） | `server/services/content/`、`server/studio/`（獨立管理員驗證、Schema 與引用驗證、修改即建新版、進行中冒險版本鎖定與舊素材保留、動態文案插值） | 通過 `T-13`；安全稽核確認零任意程式碼執行且零憑證外洩 |
| **Phase 5：原生前端 GUI、獨立演出與素材完善** | 完成 Phase 3B／4；拍板 `Q-P3-01`、`Q-P3-03` | `public/pages/`、`public/js/{core,network,stores,scenes,gui,presentation,audio,studio}/`、`public/css/*`（六角蜂巢選角、手機橫向獨立版面、事件驅動演出播放器與音效、補齊 2 件缺圖與大檔壓縮） | 驗證 GUI 零傷害計算、Presentation 零狀態修改、無 GUI DOM ID 硬耦合、1～4 人實機多視窗端對端通關 |

---

## 4. 階段紀律聲明
- **目前所在位置**：`Phase 1G`（純規劃）。
- **未獲授權禁止事項**：禁止安裝任何 npm 套件、修改 `package.json`、建立正式 `.js`/`.mjs`/`.sql`/`.json` Schema 檔、連線 Supabase 或提前開工 Phase 2A。

# Dungeon Abyss 2.0 — Technical Design Document (TDD)

> **文件狀態**：Phase 0 架構規範（僅定義責任邊界、模組化契約、擴充介面規劃與隔離原則；尚未決定具體執行期框架或實作任何功能）。

---

## 1. 總體架構原則

Dungeon Abyss 2.0 採「**檔案類型分類 × 功能領域模組化**」並行結構：
- **後端 (`server/`)**：區分為通用核心引擎（`engine/`）、遊戲內容模組（`modules/`）、基礎設施服務（`services/`）與內容管理（`studio/`）。
- **共用契約 (`shared/`)**：集中管理網路協定（`protocol/`）、資料結構（`schemas/`）與穩定語意識別碼（`identifiers/`）。
- **前端 (`public/`)**：嚴格依檔案類型劃分 `js/`、`css/`、`assets/`、`pages/`，並在 `js/` 與 `css/` 內部依系統職責切分（`core/`、`network/`、`stores/`、`scenes/`、`gui/`、`presentation/`、`audio/`、`studio/`、`dev/`）。
- **封存參考 (`archive/v1/`)**：與正式執行環境完全隔離，禁止匯入或公開存取。

---

## 2. 核心引擎與職業模組責任邊界

### 2.1 核心引擎 (`server/engine/`)
核心引擎只提供**與特定職業無關的通用能力**：
- 數值計算框架（`stats/`）：分離 `ATK_base`、`PAtk_gear`、`MAtk_gear`、`DEF` 與裝備倍率（支援單件免減半旗標）。
- 傷害與生命帳本（`combat/`、`entities/`）：統一的直接／間接傷害管線、防禦與抗性減傷、有序護盾帳本（`bloodsong` → `shieldHp` FIFO → `temporaryOverheal` → `HP`）、角色死亡與復活。
- 行動與回合流程（`actions/`、`combat/`）：優先級佇列、預結算（Pre-Resolution）、行動執行、冷卻階段、敵方行動、回合結束清理。
- 狀態效果生命週期（`statuses/`）：資料驅動的狀態屬性（`isNegative`、`isDot`、`unavoidable`、`cleansable`、`stackable`）。
- 隨機數與機率攔截（`random/`）：可被訂閱攔截的中央擲骰服務（支援卜者命運干涉、織夢術士隊長技與確定性測試）。
- 裝備、經濟、事件與冒險流程（`inventory/`、`economy/`、`events/`、`adventure/`）。

**硬性規範**：禁止在 `server/engine/` 內出現以職業 ID 為條件的分支邏輯（如 `if (actor.role === 'gladiator')`）。

### 2.2 職業模組 (`server/modules/roles/{role-id}/`)
每個職業在 `server/modules/roles/{role-id}/` 擁有獨立封裝，依實際複雜度規劃拆分（不強制固定檔案數），典型結構例如：

```text
server/modules/roles/samurai/
├── index.js          # 模組匯出與鉤子註冊清單（Phase 1+ 實作）
├── definition.js     # 基礎數值、傷害類型、技能表
├── passive.js        # 殘心、武魂與被動規則
├── resources.js      # 專屬資源與狀態生命週期
├── leader-skill.js   # 隊長技（名刀鑑賞）
├── equipment.js      # 專屬裝備修正（村雨、虎徹、陣羽織）
├── skills/           # 主動技能與反擊結算
└── tests/            # 對應 docs/roles/samurai/verification-cases.md 之單元測試
```

> Phase 0 僅建立目錄與責任 `README.md`，**不實作可執行技能邏輯與註冊器**。

---

## 3. 職業擴充生命週期介面規劃

### 3.1 基礎生命週期鉤子
規劃以下標準鉤子作為未來職業模組與核心引擎之間的契約草案：
- 冒險與戰鬥層級：`onInitialize`、`onAdventureStart`、`onFloorEnter`、`onBattleStart`、`onBattleEnd`
- 回合與行動層級：`onRoundStart`、`validateAction`、`beforeAction`、`executeSkill`、`afterAction`、`onRoundEnd`
- 傷害與事件層級：`onDamageDealt`、`onDamageTaken`、`onHealReceived`、`onUnitDeath`

### 3.2 經 15 職業盤點後確認需補充之特殊鉤子
依 V1 全部 15 個職業的實際機制分析（詳見 [DEPENDENCIES.md](DEPENDENCIES.md)），上述 15 個基礎鉤子僅能覆蓋約 65% 的職業行為，未來引擎必須額外提供以下鉤子才能完全避免在核心引擎硬編碼職業判斷：

| 補充鉤子 | 需求職業與機制 |
|---|---|
| `onGetAvailableSkills` | 戰士（雙手劍替換）、弓箭手（連弩替換）、詩人（小提琴替換）、角鬥士（角鬥場換技）、智者（解題禁重複）、德魯伊（變身／複製）、主動隊長技 |
| `onGetActionPriority` | 陰陽師（`onm_detonate` 優先級 `-1`，搶在延遲符咒前） |
| `onPreResolveTurn` | 鍊金（`alc_acid` 靜默裝備減半、`alc_flask` 預擲骰）、弓箭手（蹲伏減傷）、詩人（團隊增傷乘區） |
| `onModifyStats` | 戰士（疊層）、法師（隨機魔攻）、角鬥士（鼓舞加物攻）、觀星者（星系加攻）、織夢（鏡像互換抗性） |
| `onModifyRoll` | 卜者（命運正／負干涉與魔典反饋）、織夢隊長（強制正面） |
| `onModifyOutgoingDamage` | 卜者（命運加護）、詩人（戰歌）、聖騎士（榮耀增傷）、戰士／角鬥士隊長、弓箭手披風 |
| `onInterceptDamage` | 德魯伊（夥伴與樹人 50% 分攤）、聖騎士（100% 轉移）、武士（鏡刀招架）、織夢（夢蝶轉補／真傷）、刺客（隱身閃避）、觀星（邊界鎖血） |
| `onBeforeShieldGain` / `onBeforeHeal` | 角鬥士（治療／護盾轉鼓舞）、卜者（命債吸治療）、法師隊長（70% 治療共鳴）、詩人隊長（+10%） |
| `onBeforeStatusApply` | 角鬥士（負面與 DOT 免疫）、聖騎士（`pal_grace` 轉移負面狀態） |
| `onSelectionStart` | 智者（僅在可行動回合支付 `sage_debt`） |
| `onAllyAction` / `onEnemyAction` | 刺客追擊、聖騎士榮耀累積、觀星者星系追擊；弓箭手箭刺陷阱、陰陽師符咒 |
| `onCooldownPhase` | 觀星者（`sg_clock` 延後操作冷卻）、智者（質數重置）、刺客（背刺暴擊重置）、戰士（破盾 +1 CD） |
| `onEquipChange` | 弓箭手（卸下連弩清除彈藥與蹲伏）、裝備狀態同步 |
| `onMapReveal` / `onShopPrice` / `onGoldGain` / `onTrapHit` | 觀星／弓箭／卜者／武士／角鬥士隊長技與刺客陷阱 100% 閃避 |

### 3.3 執行順序、重入控制與防無限迴圈原則
1. **`onInterceptDamage` 固定管線順序**：
   `隔離戰場 (Arena)` → `隱身／閃避` → `傷害型態轉換 (夢蝶)` → `招架 (武士)` → `減傷與防禦` → `傷害轉移 (聖騎士 → 樹人分攤)` → `護盾與暫存生命` → `瀕死鎖血 (邊界屏障 → 樹人變樹 → 邊界 1HP)`。
2. **優先級 `0` 屏障**：延遲符咒結算須固定於優先級 `-1`（`onm_detonate`）之後、優先級 `>= 1` 行動之前執行。
3. **重入與遞迴防護**：
   - 次級傷害（反擊、反傷、轉移、混亂自傷）必須帶 `isSecondary: true`，不得再觸發護衛、反傷或鬥志。
   - 治療擴散（法師隊長共鳴）必須帶 `isResonance: true`，防止 N 向無限循環。
   - 追擊／回響事件使用 `eventId` 去重與排除自身 `actionId`，避免連鎖自觸發。
   - 敵人死亡掃描採單次鎖定旗標（`deathProcessed`），避免多段攻擊重複觸發亡語或殘心轉移。
   - 行動鎖定後若目標已陣亡，執行當下必須重新驗證目標合法性。

---

## 4. Presentation System 與 GUI 獨立性

### 4.1 Presentation System (`public/js/presentation/`, `public/css/presentation/`, `public/assets/combat-fx/`)
- **單向資料流**：核心引擎輸出結構化的權威戰鬥結果事件（含子步驟前後 HP、護盾、狀態與資源快照）→ Presentation Queue 依事件播放動畫與音效。
- **嚴格隔離**：
  - 動畫不計算傷害、不修改遊戲狀態。
  - 不依賴 GUI 的固定 DOM ID；透過抽象的 `Actor Anchor` 與 `Target Anchor` 定位，支援任意螢幕尺寸與戰場佈局。
  - Combat Lab 與正式遊戲共用同一套 Presentation System。
  - 依演出需求自由選用 CSS、SVG、Canvas 或 WebGL，不強制將既有 SVG／DOM 動畫全部重寫為 Canvas。
  - 規劃 `Battle Stage`、`Animation Timeline`、`Effect Registry`、`Particle System`、`Audio Manager`、`Cancellation & Cleanup`、`Performance Budget` 與 `Reduced Motion` 能力。

### 4.2 GUI System (`public/js/gui/`, `public/css/gui/`, `public/css/foundation/`, `public/css/layouts/`)
- 獨立於戰鬥引擎與演出系統，負責視覺基礎（Design Tokens、Typography、Icons）、通用元件、遊戲 HUD、桌面與手機橫向版型。
- Phase 0 僅建立目錄與責任說明，**不實作任何介面、不複製舊版樣式、不決定美術風格、不提前引入前端框架**。

---

## 5. Network、Persistence 與 Studio 責任邊界

- **`server/services/`**：封裝玩家身分（`identity/`）、多人同步（`multiplayer/`）、進度存檔（`persistence/`）、生涯統計（`career/`）與已發布內容快取（`content/`）。
- **`server/studio/`**：保留未來 Text Studio、Asset Studio、Combat Lab 與權限管理空間；延續語意 ID、本地預設與雲端發布分離、草稿／版本還原與失敗回退概念。
- **Phase 0 邊界**：不建立或修改 Supabase 專案、不移植舊版 Database Schema、不實作 API 或管理頁。

---

## 6. 未來測試策略

1. **核心引擎單元測試 (`tests/engine/`)**：針對數值管線、護盾帳本、優先級佇列、狀態生命週期與防重入機制撰寫確定性測試。
2. **職業 Golden Tests (`tests/roles/`)**：依據 `docs/roles/{role-id}/verification-cases.md` 建立可重現的輸入／亂數種子／預期狀態基準測試，驗證重新實作與 V1 規格一致。
3. **跨系統與整合測試 (`tests/gameplay/`, `tests/multiplayer/`, `tests/persistence/`, `tests/integration/`)**：驗證多人同步、存檔恢復與跨職業交互作用。
4. **Phase 0 靜態完整性驗證 (`scripts/verify-phase0-archive.mjs`)**：驗證 15 職業規格齊全、素材雜湊一致、無 `archive/` 正式匯入、無私密憑證洩漏、原專案未被修改。

---

## 7. Archive 隔離規則

- `archive/v1/` 內的所有檔案僅供開發人員與 AI Agent 查閱參考。
- 靜態伺服器配置不得暴露 `archive/` 目錄。
- 自動化檢查與程式碼審查須確保 `server/`、`shared/`、`public/` 內不存在指向 `archive/` 的 `import`、`require` 或路徑引用。

---

## 8. 目前尚未決定的技術選擇（Phase 1+ 討論）

- 後端執行期細節（Node.js / TypeScript vs JSDoc ESM、通訊協定 WebSocket / Socket.IO）。
- 前端框架與狀態管理（原生 ESM / 輕量框架 / 建置工具）。
- 資料庫與雲端儲存方案（Supabase 新專案規劃與 Schema 重新設計）。
- 測試框架（Node 內建 `node:test` 或其他測試執行器）。
- 視覺設計風格與手機橫向 HUD 規範。

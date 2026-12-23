# 織夢術士 (`dreamweaver` / Dreamweaver) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-11`、`DEC-17`、`DEC-45`、`DEC-46`、`DEC-47`、`DEC-53`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`dreamweaver`
- **中文名稱**：織夢術士
- **英文名稱**：Dreamweaver
- **主要傷害類型**：`mag`（魔法）
- **職業定位**：低速、長時間控場與規則干擾型輔助
- **職業頭像**：`public/assets/characters/portraits/Dreamweaver.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `75` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `10` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `3` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `80` | 低速型；基礎行動週期 `T = 125` 虛擬時間（`DEC-53`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **保留吟遊詩人式開場行動提前**：每場戰鬥開始時優先取得正常行動（正常消耗 AP，無免費 AP，不可因復活／換裝／冷卻重置重觸），後續行動回歸正常 `SPD 80` CTB 時間軸；多個開場優先並存之排序維持 `PENDING_DESIGN`（`TDD-014`）。
- **全面統一夢境與混淆持續時間**：所有夢境（蝴蝶夢境、虛假夢境）與四種混淆均改為持續 **完整 `2` 個全局回合（`200` 虛擬時間，自施加起算）**；同名不疊加、重施刷新，不同效果獨立計時。
- **敵人實例隔離（`DEC-11`）**：全面以敵人唯一 `instanceId` 綁定夢境與混淆，取代 V1 `target === currentMonster`。
- **互斥與轉盾收斂（`DEC-17`、`DEC-47`）**：解離（`dissociate`）與智者奇數方程易傷（`sage_exposed`）互斥不得疊加；莫比烏斯的織機（`dw_loom`）惡夢治療設每名受治療者每全局回合上限 `15%`，且全面移除超量轉盾、全隊 `maxHp +20` 不可疊加且換裝不免費回血。
- **完整保留 V1 核心公式**：一技（`dw_butterfly`）完整保留 60% 美夢 / 40% 惡夢轉換；二技（`dw_false_dream`）完整保留每 5 層區間起點／終點與存活人數 `±3`（最低 1）之比例縮放公式（詳見 [skills.md](skills.md)）。

## 4. 與共通引擎之依賴關係
- **CTB 開場優先與完整全局計時（`TDD-014`, `TDD-007`）**：無免費 AP 之開場優先排序、`200` 虛擬時間自施加起算與偽史古卷 `+100` 虛擬時間加成。
- **統一傷害與夢境轉換攔截點（`TDD-001`, `TDD-002`, `TDD-003`）**：命中／閃避／匿蹤免傷先判定，再進入夢境轉換與護盾／生命保護；排除反傷、環境與獨立生命支付；武士招架等優先序待跨職稽核定案（`DC-20`）。
- **獨立比例 HP 調整介面（`TDD-003`）**：惡夢衰弱與虛假夢境獨立倍率調整 `maxHp` 並保持比例 `hp`，不視為治療或傷害。
- **互斥狀態群組（`TDD-007`）**：`dissociate` 與 `sage_exposed` 共享易傷互斥判定（`DEC-17`）。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Dreamweaver.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及夢境演出資源（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 普攻、蝴蝶夢境與虛假夢境完整公式、AP/CD 與轉換邊界
- [passives.md](passives.md) — 開場行動提前與四種混淆被動規格
- [resources.md](resources.md) — 夢境／混淆計時、比例縮放快照與織機每全局回合治療上限
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與換裝 `maxHp` 規則
- [interactions.md](interactions.md) — 跨職業相容性、傷害來源轉換邊界與待確認事項
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格（無正式測試程式）

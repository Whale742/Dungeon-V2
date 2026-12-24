# 智者 (`sage` / Sage) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-15`、`DEC-16`、`DEC-17`、`DEC-45`、`DEC-46`、`DEC-60`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`LI-04`（解題範本 `sge_template` 初始運算元 `10～35` 補齊定案）、`DC-02`（智者每正常回合限 1 次演算與專屬 CTB 完整間隔例外）、`DC-03`（方程均分每敵僅扣 `DEF / N`）。

## 1. 基本識別與定位
- **Module ID**：`sage`
- **中文名稱**：智者
- **英文名稱**：Sage
- **主要傷害類型**：`phys`（物理；質數與混亂附加為 `true`）
- **職業定位**：雙階段（假設 → 求解 → 方程）演算、跨戰鬥持久成長變量 `X`、全體均分獨立方程爆發與四大數學特性輔助
- **職業頭像**：`public/assets/characters/portraits/Sgae.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `14` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `0` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `90` | 中低速；具專屬 CTB 完整間隔例外，無開場優先（`DEC-60`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **演算週期與智者專屬 CTB 例外（解決 `DC-02` 智者部分）**：每個正常個人回合最多執行 1 次演算、不可同回合跨階、求解不得重複使用假設技能；額外行動／CD 重置／額外完整回合皆不推進階段；硬控保留原階段；剩餘 AP 可用於不推進演算的其他合法操作；**完成演算之正常個人回合至少消耗一完整基礎間隔：`Delay = max(一般 AP 延遲, 10000 / 有效 SPD)`**（智者專屬例外，不套用其他職業）。
- **方程均分防禦分攤（解決 `DC-03` 智者部分）**：總傷害平均分給 `N` 名存活可攻擊敵實例（保留 V1 整數餘數分配與中間精度），**每名敵人僅扣除自身 `DEF / N`**。
- **奇數／完全平方數特性即時生效**：`ODD`（非方程易傷 `+10%`，與解離互斥 `DEC-17`）與 `SQUARE`（敵直傷 `-25%`）改為**立即生效並持續 1 個完整全局回合（100 虛擬時間）**；`EVEN` 護盾持續 2 全局回合、同來源取高不累加、單人上限智者最大 HP `20%`。
- **解題範本（`sge_template`）補齊定案（解決 `LI-04`）**：初始運算元由 `1～30` 提升至 `10～35`。

## 4. 與共通引擎之依賴關係
- **專屬 CTB 延遲覆寫與階段鎖（`TDD-014`）**：`Delay = max(AP Delay, 10000 / effSPD)` 鉤子，確保普攻（1 AP）演算不破壞雙回合節奏。
- **獨立方程傷害標籤與均分扣防（`TDD-001`, `TDD-002`）**：隔離 `Pe` 計算、排除一般增傷／凶兆（`DEC-16`）、每敵扣 `DEF / N`、混亂自傷可被盾吸收且非敵擊（`DEC-15`）。
- **跨戰持久資源序列化（`TDD-017`）**：`X` 與未支付 `X` 負債跨戰、跨樓層、死亡復活皆保留。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Sgae.webp` 與三件專屬裝備圖示（見 [equipment.md](equipment.md)）。

## 文件導覽
- [skills.md](skills.md) — 三大演算技、方程公式、X 成長順序與四大數學特性完整規格
- [passives.md](passives.md) — 雙階段演算週期與專屬 CTB 例外規則
- [resources.md](resources.md) — 運算元、跨戰 X、X 負債與階段生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件，含解題範本定案）
- [interactions.md](interactions.md) — 跨職業相容性與 3 項待確認邊界
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

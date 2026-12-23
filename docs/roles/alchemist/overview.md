# 煉金術士 (`alchemist` / Alchemist) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-12`、`DEC-19`、`DEC-45`、`DEC-46`、`DEC-47`、`DEC-54`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`LI-01`（普攻移除腐蝕與附加 DOT，定案為純魔法傷害）、`ALC-04`（`alc_fate` 全面重製為負面效果轉化通用增益，移除原治療與隨機成敗）。

## 1. 基本識別與定位
- **Module ID**：`alchemist`
- **中文名稱**：煉金術士（亦稱鍊金術士）
- **英文名稱**：Alchemist
- **主要傷害類型**：`mag`（魔法）
- **職業定位**：無上限獨立 DOT 魔法輸出、風險自控與負面轉增益輔助、免費補血藥產出
- **職業頭像**：`public/assets/characters/portraits/Alchemist.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `10` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `3` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `95` | 中速；無開場行動提前（`DEC-54`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **普攻定案（解決 `LI-01`）**：`round(5 + 0.5M)` 純魔法傷害，全面移除附加 DOT 與舊版裝備腐蝕（`DEC-12`），保留每次普攻或一技各 `15%` 機率產出一瓶補血藥（單次行動最多一瓶）。
- **一技 (`alc_flask`) 獨立快照無上限 DOT**：主目標 `round(5 + M)`、其他存活敵人受主目標基礎傷害 `50%` 且各具獨立 `50%` 機率附加本次同類 DOT（主／次目標各自判定效果抗性）；保留 `40%` 機率全隊反噬（含自身、固定傷害 `8/10/5/6` `DEC-19`、角鬥士免疫、跨戰保留剩餘次數）；各次施加獨立快照與計時、無層數上限、不刷新舊 DOT、固定全局結算點統一觸發。
- **二技 (`alc_fate`) 全面重製為負面效果轉化**：移除直接治療與成敗擲骰；對每名存活隊友（含自身）分別清除全部可清除負面並依「清除之不同負面種類數」賦予隨機一種通用增益（6 類等機率、每類上限 5 層、完整 2 全局回合）；若無可清除負面，改為隨機移除目標目前 1 種通用增益 1 層。
- **三件專屬裝備效果對齊新版機制**：保留正式 ID 與名稱（`alc_flask` 賢者燒瓶、`alc_robe` 防護生化袍、`alc_burette` 精密滴管），對齊敵方 DOT 強化、友軍 DOT 減半與轉化額外 +1 層。

## 4. 與共通引擎之依賴關係
- **獨立多實例 DOT 管線（`TDD-007`）**：支援同種 DOT 無上限獨立快照、獨立剩餘次數、不刷新舊實例、固定全局結算點敵我統一觸發與跨戰保留（探索最低保留 1 HP）。
- **通用增益系統與清除白名單（`TDD-007`）**：明確區分「可清除負面效果」、「6 種可疊層通用增益」與「排除項（職業專屬資源／BUFF、不可清除狀態、護盾、裝備被動）」。
- **命名空間分離（`TDD-010`）**：技能 ID `alc_flask` 與裝備 ID `alc_flask` 須於引擎層以命名空間隔離（`skill:alc_flask` vs `equip:alc_flask`）。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Alchemist.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）與投擲／淨化演出音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 普攻、藥劑投擲與命運轉化完整規格
- [passives.md](passives.md) — 15% 補血藥萃取與 DOT 獨立快照規則
- [resources.md](resources.md) — DOT 實例、6 種通用增益與跨戰生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與正式 ID／名稱對照
- [interactions.md](interactions.md) — 跨職業相容性與待確認事項
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

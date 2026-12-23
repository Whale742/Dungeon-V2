# 刺客 (`assassin` / Assassin) — 職業總覽

> **規格階段**：`Phase 1F.1`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-44`、`DEC-45`、`DEC-46`、`DEC-48`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`assassin`
- **中文名稱**：刺客
- **英文名稱**：Assassin
- **主要傷害類型**：`phys`（物理）
- **職業定位**：單次傷害較低、高頻行動、機率連擊、匿蹤資源爆發
- **職業頭像**：`public/assets/characters/portraits/Assassin.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `50` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `16` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `0` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `115～125` | 初步模擬建議值 `120`（暫定模擬值，非最終正式速度，`PENDING_VALIDATION`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **正式移除舊版通用雙爆連動（`DEC-44`）**：不再沿用 50% 暴擊、暴擊取得匿蹤、暴擊重置冷卻，以及依靠隊友攻擊觸發 `follow_up` 追擊的舊機制。
- **新版匿蹤與額外行動連擊（`DEC-48`）**：匿蹤上限 `5` 層；普攻 25%／一技 50% 取得匿蹤；受適用攻擊時消耗 1 層匿蹤免除此次傷害；持有匿蹤時具 25% 基礎機率觸發不耗匿蹤之額外行動（逐次遞減 10%，一般連鎖上限 3 次；赫米斯之靴可於第 3 次後獨立提供 5% 第 4 次機會）。
- **專屬裝備重構**：`s_blade` 改為累進中毒、`s_armor` 改為每兩次正常主動攻擊必得匿蹤（移除 HP 懲罰與暴擊）、`s_boots` 正式補齊規格（`SPD +5` 與第 4 次獨立 5% 額外行動，解決 `LI-03`）。

## 4. 與共通引擎之依賴關係
- **CTB 與額外行動系統（`TDD-014`, `TDD-009`）**：支援高頻 CTB 排程、額外行動遞減機率表、正常行動刷新與觸發鏈上下文（繼承狂熱協奏 `+5` 攻擊加成）。
- **統一傷害與免傷層（`TDD-001`, `TDD-002`, `TDD-003`）**：匿蹤免傷對多段攻擊、真傷、DOT、自傷與反傷之適用邊界。
- **狀態與裝備系統（`TDD-007`, `TDD-010`）**：`s_blade` 不可疊加中毒（3 全局回合、固定 5 傷）、`s_armor` 跨個人回合但不可跨戰鬥之攻擊計數、固定部位裝備與換裝規則。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Assassin.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及封存演出／音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 新版技能公式、AP/CD 與理論試算基準
- [passives.md](passives.md) — 匿蹤核心機制與額外行動遞減機率表
- [resources.md](resources.md) — 匿蹤、額外行動與裝備計數生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與換裝限制
- [interactions.md](interactions.md) — 跨職業相容性與待確認機制
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — 待驗收測試與模擬清單

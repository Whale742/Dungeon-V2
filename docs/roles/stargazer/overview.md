# 觀星者 (`stargazer` / Stargazer) — 職業總覽

> **規格階段**：`Phase 1F.1`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-15`、`DEC-45`、`DEC-46`、`DEC-52`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`stargazer`
- **中文名稱**：觀星者
- **英文名稱**：Stargazer
- **主要傷害類型**：`mag`（魔法）
- **職業定位**：隨機天體觀測、全隊冷卻操控、特殊生命保護
- **職業頭像**：`public/assets/characters/portraits/Stargazer.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `11` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `2` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `90` | 偏慢輔助速度，**無開場優先機制**（`DEC-52`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **天體觀測 (`sg_observe`) 數值與邊界更新**：星系改為全隊 `ATK_base + min(10, round(0.5A))`（天眼 `+ min(15, round(0.75A))`）持續 1 完整全局回合且防止自我遞迴增幅；黑洞基礎由 `1.0M` 提升至 `1.5M` 真傷（天眼 `2.5M` 且不傷隊友）；宇宙邊界明確為**單次致死保護**（保留 `1 HP`、不可疊加、戰後清除，不跨戰鬥保留）。
- **時計重塑 (`sg_clock`) 改為施放即時結算並防自刷**：可干涉自身 1 技、**不可干涉自身 2 技**；允許完整干涉吟遊詩人 `b_buff` 等普通技能；冷卻變動不得刷新 AP／同回合次數／CTB／場次上限／職業資源／生命代價／智者階段。過載躍遷（`round(1 + 0.35M)`）明確採**每次主動攻擊技能僅獲一次總加成，多段與群傷均分並保留中間精度**。
- **流浪占星師的斗篷 (`sg_cloak`) 架構與公式重製**：改為每個全局回合結算一次（不要求敵人當回合已行動），對有效傷害段數最高之菁英／Boss 造成 `10 + 25N / (N + 10)` 魔法傷害（理論上限趨近 `35`），段數必須由核心引擎直接統計，嚴禁從演出或 UI 推算。

## 4. 與共通引擎之依賴關係
- **冷卻操控契約（`DEC-46`, `TDD-014`）**：即時修改適用冷卻並嚴格執行 7 項禁止副作用邊界。
- **統一傷害與均分精度（`TDD-001`, `TDD-002`）**：過載躍遷多段／群傷均分與中間精度；黑洞統一真傷管線；核心引擎實測有效傷害段數統計器（`sg_cloak`）。
- **特殊生命保護層（`TDD-003`）**：宇宙邊界單次致死保留 `1 HP` 與匿蹤、招架、特殊血池、獨立生命消耗之優先順序。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Stargazer.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及天體／時計演出音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 新版技能公式、AP/CD 與理論試算基準
- [passives.md](passives.md) — 職業特性與無普攻被動說明
- [resources.md](resources.md) — 星系、過載躍遷、宇宙邊界與斗篷段數生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與換裝限制
- [interactions.md](interactions.md) — 跨職業相容性與待確認機制
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — 待驗收測試與模擬清單

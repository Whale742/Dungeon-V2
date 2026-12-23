# 弓箭手 (`archer` / Archer) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-18`、`DEC-45`、`DEC-46`、`DEC-59`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`DC-03`（箭雨每箭扣 25% DEF 並與破甲獵弓乘算）、`ARC-02`（架弩蹲伏持續至下個正常個人回合且齊射不提前解除）、`ARC-03`（重弩換裝清彈與欄位共享 CD）。

## 1. 基本識別與定位
- **Module ID**：`archer`
- **中文名稱**：弓箭手
- **英文名稱**：Archer
- **主要傷害類型**：`phys`（物理；破綻射擊與元素箭為 `mag`，爆裂箭為 `true`）
- **職業定位**：高速高閃避物理輸出、多段箭雨與全戰場陷阱控場、重弩彈匣切換爆發手
- **職業頭像**：`public/assets/characters/portraits/Archer.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `80` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `14` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `2` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `110` | 高速輸出；無開場優先（`DEC-59`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |
| 基礎閃避率 | `40%` | 保留原版適用場景；已全面移除弓類閃避懲罰（`DEC-18`） |

## 3. 核心機制變更摘要（對照 V1）
- **箭雨（`a_rain`）部分扣防定案（解決 `DC-03` 弓箭手部分）**：`3 AP / CD 1`，10 箭各自判定命中、絕不合併多段，**每箭扣除 `25% DEF`**（與 `a_bow` 忽略 25% DEF 乘算為 `DEF × 0.25 × 0.75`）；至少 1 箭未命中即建立 1 個全戰場陷阱（2 全局回合、最多 1 個、重建刷新替換、全命中不移除舊陷阱，敵正常個人回合初觸發、致死取消後續行動）。
- **破綻印記（`flawMarks`）數值重平衡**：`a_shot` (`2 AP / CD 2`, `round(6+max(P,M))`) 依 V1 無條件附加 1 層（上限 5，不自然衰減，敵亡／戰後清除）；每層效果調整為非方程易傷 `+5%`、箭雨命中 `+10pp`、效果抗性 `-5pp`、敵攻未命中 `+5pp`。
- **重弩（`a_crossbow`）AP 分級與蹲伏規則**：彈匣上限 3，無彈普攻 1 AP、1～2 發齊射 2 AP、3 發齊射 3 AP、單發裝填 2 AP、快速裝填至滿 3 AP/CD 3；裝填蹲伏持續至下個正常個人回合（承傷 `-20%`、閃避 `0%`，齊射不提前解除）；彈藥跨戰／樓層／死亡／復活保留，卸重弩清空；換裝繼承欄位 CD。
- **專屬裝備更新**：`a_bow` 新增忽略 25% DEF、`a_archangel_bow` 改 `SPD -10`（無閃避懲罰）、`a_cloak` 改 `HP +10, SPD +5`。

## 4. 與共通引擎之依賴關係
- **部分扣防乘算與不合併多段管線（`TDD-001`）**：支援技能扣防比例（25%）與裝備無視防禦（25%）乘算，以及最大餘數法混合齊射整數分配。
- **戰場陷阱與敵方正常回合初攔截（`TDD-007`, `TDD-011`）**：全戰場單陷阱管理與致死取消後續行動。
- **武器欄位冷卻繼承與資源清理（`TDD-010`）**：切換弓／重弩繼承主動技欄位 CD、卸重弩清空彈匣。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Archer.webp` 與 3 件已封存裝備圖示（`a_archangel_bow` 缺圖示登記於 `MISSING_ASSETS.md`）。

## 文件導覽
- [skills.md](skills.md) — 一般技能、箭雨陷阱、破綻與重弩全部操作完整規格
- [passives.md](passives.md) — 40% 閃避被動與蹲伏／非戰鬥陷阱規則
- [resources.md](resources.md) — 破綻印記、全戰場陷阱、重弩彈藥與蹲伏生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（4 件，含重弩與乘算扣防）
- [interactions.md](interactions.md) — 跨職業相容性與 3 項待確認邊界
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

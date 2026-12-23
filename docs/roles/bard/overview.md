# 吟遊詩人 (`bard` / Bard) — 職業總覽

> **規格階段**：`Phase 1F.1`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-45`、`DEC-46`、`DEC-47`、`DEC-51`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`bard`
- **中文名稱**：吟遊詩人
- **英文名稱**：Bard
- **主要傷害類型**：`mag`（魔法）
- **職業定位**：群體治療、戰鬥復活、隊伍行動順序操控
- **職業頭像**：`public/assets/characters/portraits/Bard.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `9` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `4` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `100` | 標準速度；無提琴時具開場優先被動（`DEC-51`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **新增被動：開場優先**：每場戰鬥開始時優先取得正常行動（正常消耗 AP，行動後恢復正常 CTB），不因復活、換裝及冷卻重置重新觸發；裝備 `b_violin`（妖精木提琴）時移除此開場優先能力。
- **全面移除超量治療轉盾（`DEC-47`）**：`b_heal`、`b_harp`、`b_robe` 均不保留任何超量治療轉盾，超量治療直接捨棄。
- **狂熱協奏 (`b_buff`) 全面重製**：完全移除原版全隊百分比增傷，改為將其他所有存活隊友（不含自身與召喚物）的下一次既有行動提前至 CTB 最前方（依當前有效 SPD 由高至低排序），不刷新 AP 或個人回合，並賦予該次提前行動及其衍生額外行動／追擊物攻或魔攻 `+5`（觸發鏈結束後清除、不可疊加）。
- **甦生之歌 (`b_revive`) 消除目標雙暈（`DC-08`）**：每場戰鬥最多一次；復活至 35% 最大生命，僅吟遊詩人跳過下一個個人回合，復活目標不再承受暈眩且 CTB 從零開始累積，不受一般冷卻重置刷新使用次數。
- **妖精木提琴 (`b_violin`) 與公式確認（解決 `DC-14`/`LI-11`）**：魔攻 `+5`、與 `b_harp` 共用武器欄位互斥（允許戰中切換且主動技 CD 依欄位繼承）；`b_frenzy` 正式確認為 `7 + 2M` 並調整為施放後全隊 `+30%`（1 全局回合）與獨立生命代價 `10%` 狂亂反噬。

## 4. 與共通引擎之依賴關係
- **CTB 開場優先與行動提前（`TDD-014`）**：支援無免費 AP 之開場優先例外、取消既有行動時點並提前至 CTB 最前方、以及不刷新 AP 與個人回合。
- **觸發鏈上下文管理（`TDD-009`）**：承載狂熱協奏 `+5` 攻擊加成隨額外行動與追擊繼承並於鏈結束後清除，不得改寫永久屬性。
- **統一治療管線與獨立生命消耗（`TDD-002`, `TDD-003`）**：超量捨棄（`DEC-47`）；狂亂反噬 10% 最大生命屬獨立資源消耗（穿盾、穿減傷、穿匿蹤、最低 1 HP、不觸發受擊反應、不可被換裝／淨化／重置冷卻取消）。
- **裝備互斥與技能欄位冷卻繼承（`TDD-010`）**：`b_harp` 與 `b_violin` 共武器位互斥，戰中切換依技能欄位繼承 CD 且不可重觸開場優先。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Bard.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及治療／走音／提琴演出音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 一般技能與提琴替換技能公式、AP/CD 與理論試算基準
- [passives.md](passives.md) — 開場優先被動規格
- [resources.md](resources.md) — 行動提前上下文、狂亂反噬獨立記錄與每場復活次數
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）、武器互斥與戰中切換冷卻繼承
- [interactions.md](interactions.md) — 跨職業相容性與待確認機制
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — 待驗收測試與模擬清單

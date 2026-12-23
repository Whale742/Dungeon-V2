# 卜者 (`augur` / Augur) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-11`、`DEC-16`、`DEC-45`、`DEC-46`、`DEC-47`、`DEC-61`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`AUG-01`（繫結 1 完整全局回合與每全局回合 1 次干涉刷新）、`DC-23`（19 項全職業卜者機率干涉白名單正式拍板）。

## 1. 基本識別與定位
- **Module ID**：`augur`
- **中文名稱**：卜者
- **英文名稱**：Augur
- **主要傷害類型**：`mag`（魔法；聖契反震為 `true`）
- **職業定位**：單體觀測輔助、中央 RNG 機率正逆位干涉、命債風險管理與凶兆易傷手
- **職業頭像**：`public/assets/characters/portraits/Augur.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `10` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `3` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `100` | 標準速度；無開場優先、戰初自動觀測（`DEC-61`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **干涉刷新與繫結強化對齊全局時間軸（解決 `AUG-01`）**：每卜者每全局回合最多 1 次正位或逆位干涉，於**固定全局結算點後刷新**（低 AP、額外行動、CD 重置、重新繫結均不刷新）；`aug_bind` 切換目標並立即強化 **1 個完整全局回合（100 虛擬時間）**，觀測不隨強化到期解除。
- **19 項中央 RNG 機率干涉白名單定案（解決 `DC-23` 卜者部分）**：明訂全 15 職業哪些事件允許正位、哪些允許逆位、哪些預設禁止（詳見 [passives.md](passives.md)）；嚴禁反覆擲骰，一律以百分點（pp）調整。
- **命債（`augurFateDebts`）獨立生命支付**：上限 `60`、單次逆位上限 `20`、剩餘空間不足不得攔截、期限 `2` 完整全局回合（聖契 `1` 全局回合）、FIFO、一般治療 1:1 先清債（含滿血抵債，`DEC-47` 保留）、到期走獨立生命支付（穿盾、不受減傷與夢境轉換、非敵擊、可致死）。
- **禁忌厄運聖契（`aug_forbidden_tome`）改用合法敵 `instanceId`（`DEC-11`）**：實際獲得或技能清償命債時造 `round(abs(實際債變動) × 0.5)` 真傷（適用凶兆、不遞迴、普通治療抵債不觸發）。

## 4. 與共通引擎之依賴關係
- **中央 RNG 機率干涉服務（`TDD-019`）**：依事件 ID 白名單套用百分點調整、單次擲骰與確定性重現。
- **獨立生命支付管線（`TDD-002`, `TDD-003`）**：命債到期直接扣 HP 且可致死（與致死保護優先序見 `DC-20`）。
- **治療優先清債鉤子（`TDD-003`）**：一般治療 1:1 優先抵債、`aug_reckon` 額外回復標記 `directHp` 跳過自身抵債且無超量轉盾。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Augur.webp` 與三件專屬裝備圖示（見 [equipment.md](equipment.md)）。

## 文件導覽
- [skills.md](skills.md) — 水晶折光、命運繫結與命運清算完整規格
- [passives.md](passives.md) — 自動觀測順位、19 項中央 RNG 干涉白名單與命債規則
- [resources.md](resources.md) — 觀測狀態、FIFO 命債與每全局回合干涉資格生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業相容性與 4 項待確認邊界
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

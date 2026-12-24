# 武士 (`samurai` / Samurai) — 職業總覽

> **規格階段**：`Phase 1F.1`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-14`、`DEC-15`、`DEC-44`、`DEC-45`、`DEC-46`、`DEC-50`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`samurai`
- **中文名稱**：武士
- **英文名稱**：Samurai
- **主要傷害類型**：`phys`（物理）
- **職業定位**：招架反擊、敵方印記累積、大型多段群體爆發
- **職業頭像**：`public/assets/characters/portraits/Samurai.png`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `80` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `13` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `6` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `100` | 標準速度（`DEC-50`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **狂刀改為每次敵方主動攻擊獨立判定**：一般成功機率 `40%`，無魂一刀兩斷強化下一次判定至 `70%`（一次性消耗）；每個敵方多段主動技能僅判定一次；成功次數無上限；一般成功招架保留完全免傷，每全局回合結束時統一對全體敵人反擊（`2 + 0.5P + 0.25DEF + K`）。
- **殘心與武魂規則明確化**：完整保留 V1（每敵上限 `8`、武魂無上限、不自然衰減、死亡轉移、戰後清除、獨立 `instanceId`）；同個人回合普攻與一技各可得 1 層；每全局回合首次成功招架額外 +1 層。
- **秘劍・燕返扣防適配（`DC-03`）**：每段扣除敵人 `50% DEF` 並保留 V1 物理抗性穿透，不設額外段數上限，施放時建立段數快照；公式嚴格依 V1 `role-mechanics.js:904` 核對（並保留加算 vs 簡寫之核對紀錄）。
- **專屬裝備更新與互斥**：`sa_oboro` 改為主動攻擊傷害 `+15%`（不可疊加、不加成一般被動反擊）；`sa_murasame` 完整保留原版與 `DEC-14`（正常防抗減傷後再 ×0.5），且**與 `sa_haori` 由裝備規則直接互斥阻止同時裝備**。

## 4. 與共通引擎之依賴關係
- **統一傷害與特殊扣防（`TDD-001`, `TDD-002`）**：燕返逐段扣除 `50% DEF` + 100% 物理抗性穿透；村雨架刀先經正常防抗減傷再 `×0.5`（`DEC-14`）；嚴格排除非敵方主動攻擊觸發狂刀（`DEC-15`）。
- **反應與全局回合結算（`TDD-007`, `TDD-009`）**：全局回合結束時統一觸發 0 AP 全體反擊；敵人死亡轉移殘心須早於死亡清除狀態執行。
- **裝備互斥與換裝清理（`TDD-010`）**：規則層阻止 `sa_murasame` 與 `sa_haori` 共裝；戰中換裝須正確清理被動與 `maxHp` 異動。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Samurai.png`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及燕返／狂刀封存演出與音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 新版技能公式、AP/CD 與燕返公式核對紀錄
- [passives.md](passives.md) — 殘心、武魂與獨立判定狂刀規格
- [resources.md](resources.md) — 殘心、武魂與全局回合招架計數生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與村雨／羽織互斥規則
- [interactions.md](interactions.md) — 跨職業相容性與待確認機制
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — 待驗收測試與大型遭遇壓力模擬清單

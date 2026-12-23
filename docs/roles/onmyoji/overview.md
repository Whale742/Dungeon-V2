# 陰陽師 (`onmyoji` / Onmyoji) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-11`、`DEC-12`、`DEC-45`、`DEC-46`、`DEC-62`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`DC-15`（`onm_talisman` 依 V1 定案 `round(2+1.5M)`）、`DC-16`（`onm_detonate` 依 V1 定案 `CD 2`）、`DC-17`/`LI-12`（三件專屬裝名稱、屬性、圖示路徑與唯一性全面修正）、`ONM-04`/`DC-01`（移除 Priority -1 / 0，改於各敵正常個人回合初 6 步老化）。

## 1. 基本識別與定位
- **Module ID**：`onmyoji`
- **中文名稱**：陰陽師
- **英文名稱**：Onmyoji
- **主要傷害類型**：`mag`（魔法；抽髓符為 `true`）
- **職業定位**：高速單敵符咒疊加、減抗／易傷／封勁／惑心／百分比削血控場與百符引爆爆發手
- **職業頭像**：`public/assets/characters/portraits/Onmyoji.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `70` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `12` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `0` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `110` | 高速，有機會先手引爆但不保證；無開場優先（`DEC-62`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **修正三處 Phase 0.5 文件與 V1 程式碼矛盾（解決 `DC-15`～`DC-17` / `LI-12`）**：
  1. `onm_talisman` 傷害正式採 V1 公式 `round(2 + 1.5M)`（非舊檔誤記之 `8 + M`）。
  2. `onm_detonate` 冷卻正式採 V1 `CD 2`（非舊檔誤記之 `CD 1`）。
  3. 三件專屬裝備全面修正為 V1 正式名稱、屬性、圖示與唯一性：`onm_brush`（硃砂引靈筆 `+5 MAtk`）、`onm_kariginu`（退魔水引狩衣 `+20 HP`）、`onm_mirror`（八咫靈犀鏡），三件皆 `unique: true` 不可重複疊加。
- **符咒老化重構（解決 `ONM-04` / `DC-01` 陰陽師部分）**：徹底移除 V1 Priority 0 全場老化屏障與 Priority -1 引爆超越時間軸之特權；改為每名敵人 `instanceId` 獨立持有最多 10 張符，於**該敵正常個人回合開始**依 6 步驟執行掉落判定、成長掉落率（+10pp / 狩衣 +5pp，上限 70%）、不重複抽最多 5 張重觸並更新有效集合後，再由敵人執行行動（額外行動不老化）。
- **抽髓符統一真實傷害**：改走統一真實傷害管線（可被護盾吸收、適用卜者凶兆、非永久降低最大 HP），不設傷害上限（高 HP Boss 平衡列 `PENDING_VALIDATION`）。

## 4. 與共通引擎之依賴關係
- **敵人實例獨立符咒清單與回合初老化鉤子（`TDD-005`, `TDD-007`, `TDD-014`）**：每張符獨立記錄類型、掉落率與必要來源資訊（支援多施術者老化增量來源判定）。
- **統一傷害與引爆適用順序（`TDD-001`）**：`onm_detonate` 先結算當前有效 `corrode` 易傷與 `blind` 降抗，再清除目標全部符咒與衍生效果。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Onmyoji.webp` 與三件專屬裝備圖示（`硃砂引靈筆.webp`、`退魔水引狩衣.webp`、`八咫靈犀鏡.webp`）。

## 文件導覽
- [skills.md](skills.md) — 引符術、五鬼攝魂符、五種符咒效果與百符引爆完整規格
- [passives.md](passives.md) — 單敵 10 符上限與敵正常回合初 6 步老化規則
- [resources.md](resources.md) — 每敵符咒清單、掉落率與有效集合生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 修正後之三件專屬裝備（全唯一不可疊加）
- [interactions.md](interactions.md) — 跨職業相容性與待確認邊界
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

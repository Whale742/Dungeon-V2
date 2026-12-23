# 角鬥士 (`gladiator` / Gladiator) — 職業總覽

> **規格階段**：`Phase 1F.1`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-45`、`DEC-46`、`DEC-47`、`DEC-49`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）

## 1. 基本識別與定位
- **Module ID**：`gladiator`
- **中文名稱**：角鬥士
- **英文名稱**：Gladiator
- **主要傷害類型**：`phys`（物理）
- **職業定位**：拒絕常規庇護、累積鬥志、獨立決鬥、退場團隊增傷
- **職業頭像**：`public/assets/characters/portraits/Gladiator.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `85` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `12` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `5` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `100` | 標準速度（`DEC-49`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **鼓舞上限調整**：保留護盾 `÷2`、治療 `÷4` 與一般負面免疫（含減速與一般行動延遲），總物理攻擊力上限由 `+40` 調整為 **`+20`**；治療轉換鼓舞持續 `2` 個全局回合，護盾轉換鼓舞繼承原護盾適用持續時間，保留獨立來源與到期時間。
- **獨立 CTB 死亡角鬥場**：改採**獨立 CTB 子戰鬥**，場外全體暫停（維持 CTB、AP 與狀態計時）；場內雙方保留原行動進度與剩餘 AP 各完成一次個人回合，**DEF 與抗性正常生效**，一般減傷 BUFF 失效，一般護盾暫停吸收並於退場後恢復；完整保留嗜血戰歌特殊血池（`bloodsong`）。
- **鬥志與凱旋遞減公式**：鬥志無總上限，但血殺重擊與凱旋皆改採遞減公式（凱旋理論上限趨近 `50%`，存活離開角鬥場即可觸發，不要求殺死敵人）。
- **專屬裝備微調**：`g_xiphos` 完整保留、`g_cuirass` 改為 `HP +20`（上限仍 `+20`）、`g_cingulum` 改為 `ATK +4` 與浴血裁決血池倍率提升至 `1.5`。

## 4. 與共通引擎之依賴關係
- **CTB 子戰鬥與時間同步（`TDD-004`, `TDD-014`）**：凍結與恢復場外單位 CTB、AP、狀態計時，處理角鬥場內外全局時間映射、Boss 階段與召喚物跨場事件。
- **統一傷害與護盾暫停層（`TDD-001`, `TDD-003`）**：角鬥場內一般減傷失效與一般護盾暫停吸收／退場恢復；嗜血戰歌特殊血池不走普通治療或一般護盾。
- **仇恨系統（`TDD-006`）**：血戰邀約提供 `+50%` 選中權重至目標敵人完成下一個個人回合。
- **治療管線（`DEC-47`）**：角鬥士治療轉鼓舞不屬於超量治療轉盾，正常保留。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)（封存基準 `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）。
- **保留素材**：`public/assets/characters/portraits/Gladiator.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及角鬥場專屬演出／音效（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 新版場內外技能公式、AP/CD 與角鬥場規則
- [passives.md](passives.md) — 鼓舞、一般負面免疫與鬥志累積規格
- [resources.md](resources.md) — 鬥志、鼓舞、嗜血戰歌血池與凱旋生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）與換裝限制
- [interactions.md](interactions.md) — 跨職業相容性與待確認機制
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — 待驗收測試與模擬清單

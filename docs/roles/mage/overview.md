# 法師 (`mage` / Mage) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-08`、`DEC-13`、`DEC-45`、`DEC-46`、`DEC-47`、`DEC-58`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`MAG-05`（`m_robe` 單次非疊加追加真傷上限、合法目標檢查、法師反噬死亡不觸發與移除超量轉盾）。

## 1. 基本識別與定位
- **Module ID**：`mage`
- **中文名稱**：法師
- **英文名稱**：Mage
- **主要傷害類型**：`mag`（魔法）
- **職業定位**：高爆發單／群體魔法輸出、隨機吸血續航與嗜血法袍真傷群療核心
- **職業頭像**：`public/assets/characters/portraits/Mage.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `80` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `15` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `0` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `90` | 中低速高爆發；無開場優先（`DEC-58`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **統一傷害與走火自傷管線（`DEC-08`、`DEC-58`）**：`m_blast` 正常與失誤之次要目標全面納入統一傷害管線；失誤自身 `10` 真傷可被適用護盾吸收，且標記為自傷不觸發敵擊被動。
- **統一吸血與全面移除超量轉盾（`DEC-13`、`DEC-47`）**：`m_drain` 依主目標實際 HP 損失 `round(0.2 × 實際 HP 損失)` 自療，排除盾吸收與溢出傷害、無超量轉盾、不恢復舊隊長治療擴散。
- **護符與法袍定案**：`m_amulet` 補齊每正常個人回合開始等機率 `1～10` 臨時魔攻（持續至下個正常回合、不疊加、額外行動不重骰）；`m_robe` 改為 `min(floor(0.1×敵方最大HP), round(1.5M))` 可被盾吸收之真傷（限主動技完成後且施術者與主目標存活且合法可攻擊，每主動技最多 1 次、不疊加），並治療每名存活隊友 `floor(0.5×追加實際HP損失)`。

## 4. 與共通引擎之依賴關係
- **統一傷害管線與目標合法性（`TDD-001`, `TDD-002`, `TDD-004`）**：主／次目標標記、自傷分類、不可指定／無效目標檢查。
- **統一治療與吸血（`TDD-003`, `TDD-008`）**：主目標實際 HP 損失讀取、超量捨棄、角鬥士治療轉鼓舞與卜者清償命債相容。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Mage.webp` 與三件專屬裝備圖示（見 [equipment.md](equipment.md)）。

## 文件導覽
- [skills.md](skills.md) — 普攻、爆裂魔法與生命汲取完整規格
- [passives.md](passives.md) — 法師被動與裝備觸發邊界
- [resources.md](resources.md) — 護符臨時魔攻與法袍觸發生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業相容性
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

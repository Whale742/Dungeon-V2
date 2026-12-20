# 法師 (`mage` / Mage) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`mage`
- **中文名稱**：法師
- **英文名稱**：Mage
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 遠程爆發 / 生命汲取
- **職業頭像**：`public/assets/characters/portraits/Mage.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `80` |
| 基礎攻擊力 (ATK) | `15` |
| 防禦力 (DEF) | `0` |

- **雷達圖屬性**（V1 參考）：輸出 `S` (5) / 生存 `C` (2) / 團隊 `D` (1) / 穩定性 `C` (2) / 難度 `B` (3)；標籤：`DPS`、`魔法`、`汲取`

## 職業介紹
遠程高爆發法系輸出。全技能皆為魔法傷害，具備群體奧術爆破（附走火自傷風險）與隨機區間生命汲取。

## 特殊限制與注意事項
- 防禦為 0、生存較低；所有吸血效果遵循 Phase 0.5 統一吸血規則（以主目標實際生命損失為基準）。

## 文件導覽
- [skills.md](skills.md) — 正式技能與確認公式
- [passives.md](passives.md) — 被動技能規格
- [resources.md](resources.md) — 專屬資源與狀態生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 職業專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業與系統交互作用
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Phase 0.5 Golden Test 行為基準案例

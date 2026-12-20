# 法師 (`mage` / Mage) — 職業總覽

## 基本識別與定位
- **Module ID**：`mage`
- **中文名稱**：法師
- **英文名稱**：Mage
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 遠程爆發 / 生命汲取
- **職業頭像**：`public/assets/characters/portraits/Mage.webp`

## 初始基礎屬性（`game/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `80` |
| 基礎攻擊力 (ATK) | `15` |
| 防禦力 (DEF) | `0` |

- **雷達圖屬性**（`public/js/lobby/lobby.js`）：輸出 `S` (5) / 生存 `C` (2) / 團隊 `D` (1) / 穩定性 `C` (2) / 難度 `B` (3)；標籤：`DPS`、`魔法`、`汲取`

## 職業介紹
遠程高爆發法系輸出。全技能皆為魔法傷害，具備群體奧術爆破（附走火自傷風險）與隨機區間生命汲取。

## 特殊限制與注意事項
- 防禦為 0、生存較低；`m_blast` 走火自傷為直接扣血，繞過護盾與減傷。

## 文件導覽
- [skills.md](skills.md) — 全部技能與實際程式碼公式
- [passives.md](passives.md) — 被動技能規格
- [resources.md](resources.md) — 專屬資源與狀態生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能規格
- [equipment.md](equipment.md) — 職業專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業與系統交互作用
- [presentation.md](presentation.md) — 戰鬥演出、時間軸與音效規格
- [sources.md](sources.md) — 原始碼與測試來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 行為基準案例

# 弓箭手 (`archer` / Archer) — 職業總覽

## 基本識別與定位
- **Module ID**：`archer`
- **中文名稱**：弓箭手
- **英文名稱**：Archer
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 遠程 / 閃避與混合傷害
- **職業頭像**：`public/assets/characters/portraits/Archer.webp`

## 初始基礎屬性（`game/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `80` |
| 基礎攻擊力 (ATK) | `14` |
| 防禦力 (DEF) | `2` |

- **雷達圖屬性**（`public/js/lobby/lobby.js`）：輸出 `A` (4) / 生存 `B` (3) / 團隊 `C` (2) / 穩定性 `C` (2) / 難度 `B` (3)；標籤：`DPS`、`物理`、`穿透`

## 職業介紹
常駐 40% 閃避的遠程射手。透過封鎖箭雨佈置箭刺陷阱、標記射擊疊加破綻印記，裝備改良型重弩後可切換彈匣裝填與三色弩箭齊射系統。

## 特殊限制與注意事項
- `a_crossbow` 為唯一裝備（`unique: true`），彈匣上限 3 發，蹲伏回合閃避歸零。

## 文件導覽
- [skills.md](skills.md) — 全部技能與實際程式碼公式
- [passives.md](passives.md) — 被動技能規格
- [resources.md](resources.md) — 專屬資源與狀態生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能規格
- [equipment.md](equipment.md) — 職業專屬裝備（4 件）
- [interactions.md](interactions.md) — 跨職業與系統交互作用
- [presentation.md](presentation.md) — 戰鬥演出、時間軸與音效規格
- [sources.md](sources.md) — 原始碼與測試來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 行為基準案例

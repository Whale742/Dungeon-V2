# 弓箭手 (`archer` / Archer) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`archer`
- **中文名稱**：弓箭手
- **英文名稱**：Archer
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 遠程 / 閃避與混合傷害
- **職業頭像**：`public/assets/characters/portraits/Archer.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `80` |
| 基礎攻擊力 (ATK) | `14` |
| 防禦力 (DEF) | `2` |

- **雷達圖屬性**（V1 參考）：輸出 `A` (4) / 生存 `B` (3) / 團隊 `C` (2) / 穩定性 `C` (2) / 難度 `B` (3)；標籤：`DPS`、`物理`、`穿透`

## 職業介紹
常駐 40% 閃避的遠程射手。透過封鎖箭雨佈置箭刺陷阱、標記射擊疊加破綻印記，裝備改良型重弩後可切換彈匣裝填與三色弩箭齊射系統。

## 特殊限制與注意事項
- `a_crossbow` 為唯一裝備（`unique: true`），彈匣上限 3 發；蹲伏回合閃避歸零。Phase 0.5 已移除 `a_bow` 與 `a_archangel_bow` 的裝備閃避懲罰。

## 文件導覽
- [skills.md](skills.md) — 正式技能與確認公式
- [passives.md](passives.md) — 被動技能規格
- [resources.md](resources.md) — 專屬資源與狀態生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 職業專屬裝備（4 件）
- [interactions.md](interactions.md) — 跨職業與系統交互作用
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Phase 0.5 Golden Test 行為基準案例

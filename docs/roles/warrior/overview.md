# 戰士 (`warrior` / Warrior) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED_WITH_PENDING_ITEMS` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`warrior`
- **中文名稱**：戰士
- **英文名稱**：Warrior
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 前排坦鋒 / 防護與反擊
- **職業頭像**：`public/assets/characters/portraits/Warrior.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `120` |
| 基礎攻擊力 (ATK) | `8` |
| 防禦力 (DEF) | `12` |

- **雷達圖屬性**（V1 參考）：輸出 `B` (3) / 生存 `S` (5) / 團隊 `A` (4) / 穩定性 `A` (4) / 難度 `C` (2)；標籤：`TANK`、`物理`、`防護`

## 職業介紹
前排坦鋒。透過堅定斬擊取得高減傷與回合末反擊，並以壁壘守護提供全隊護盾；受傷累積不屈鬥志疊層提升基礎攻擊力。

## 特殊限制與注意事項
- 裝備上限 3 件；`w_greatsword`（雙手劍）為唯一裝備（`unique: true`），裝備後替換 2 技能為 `w_cleave`。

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

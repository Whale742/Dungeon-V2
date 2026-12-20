# 卜者 (`augur` / Augur) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`augur`
- **中文名稱**：卜者
- **英文名稱**：Augur
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 命運觀測 / 正逆位機率干涉 / 風險型輔助
- **職業頭像**：`public/assets/characters/portraits/Augur.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `10` |
| 防禦力 (DEF) | `3` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
命運觀測與機率干涉輔助。常駐強化被觀測隊友數值（+20%/25%），每回合可透過正位提升正面機率或逆位攔截負面事件並背負「命債」，透過攻擊償還命債避免到期穿盾扣血。

## 特殊限制與注意事項
- 命債上限 60，到期扣血直接穿透護盾（具體生命保護優先級待 `TDD-003`）；`reversedOmen` 不放大智者方程式傷害（DEC-16）。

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

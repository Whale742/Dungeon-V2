# 陰陽師 (`onmyoji` / Onmyoji) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`onmyoji`
- **中文名稱**：陰陽師
- **英文名稱**：Onmyoji
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 負面符咒 / 單體疊符引爆
- **職業頭像**：`public/assets/characters/portraits/Onmyoji.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `12` |
| 防禦力 (DEF) | `0` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
累積五種負面符咒（敵霸、封勁、蝕體、惑心、抽髓，單敵人實例上限 10 張）並隨回合老化脫落的咒術法師；可於全場最優先時機（Priority -1）施展百符引爆一次結算巨額魔法爆發。

## 特殊限制與注意事項
- 單一敵人實例（`instanceId`）符咒上限 10 張；每回合老化重觸發上限 5 張；百符引爆優先級 `-1` 必搶在延遲符咒老化之前執行。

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

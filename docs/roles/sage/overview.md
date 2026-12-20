# 智者 (`sage` / Sage) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED_WITH_PENDING_ITEMS` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`sage`
- **中文名稱**：智者
- **英文名稱**：Sage
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 演算週期 / 運算元與變量累積 / 獨立方程爆發
- **職業頭像**：`public/assets/characters/portraits/智者.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `14` |
| 防禦力 (DEF) | `0` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
以 2 回合「假設 → 求解」週期累積跨戰持久成長變量 X 與回合運算元，求解後立即觸發獨立方程式全體均分爆發，並依運算元數學特性同時觸發護盾、易傷、真傷重置冷卻與減傷。

## 特殊限制與注意事項
- HP 70 / DEF 0；求解階段禁止重複假設技能；Phase 0.5 確認混亂自傷可被護盾吸收、方程式不受卜者逆位凶兆放大、`sage_exposed` 與 `dissociate` 互斥。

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

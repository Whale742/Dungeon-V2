# 武士 (`samurai` / Samurai) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`samurai`
- **中文名稱**：武士
- **英文名稱**：Samurai
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 殘心標記 / 招架反擊 / 全體連斬
- **職業頭像**：`public/assets/characters/portraits/武士.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `80` |
| 基礎攻擊力 (ATK) | `13` |
| 防禦力 (DEF) | `6` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
以「殘心」獨立標記各敵人實例（單敵上限 8 層，敵死轉移），將全場存活敵人之殘心總和化為「武魂」，施放無視 100% 物抗的全體連斬「秘劍・燕返」，並具備狂刀招架與回合末全體反擊。

## 特殊限制與注意事項
- `sa_tsubame` 須全場武魂 `>= 4`；裝備妖刀・村雨會完全停用殘心羽織所有效果（含 +20 HP），且 Phase 0.5 已確認村雨架刀須先完成正常防禦與減傷再乘 0.5。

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

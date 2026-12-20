# 鍊金術士 (`alchemist` / Alchemist) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED_WITH_PENDING_ITEMS` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`alchemist`
- **中文名稱**：鍊金術士
- **英文名稱**：Alchemist
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 調和與異常狀態 / 傷害及治療
- **職業頭像**：`public/assets/characters/portraits/Alchemist.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `10` |
| 防禦力 (DEF) | `3` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
以隨機四種 DOT 異常狀態及高風險高回報的淨化治療為核心的魔法支援與異常職業，並有機率於攻擊後額外提煉免費治療藥水。Phase 0.5 已移除裝備效果減半的腐蝕機制。

## 特殊限制與注意事項
- 部分技能具友軍 DOT 反噬（固定數值 8/10/5/6），須注意與角鬥士及淨化時機搭配；普攻移除腐蝕後之機率中毒參數待確認（`PENDING_DESIGN`）。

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

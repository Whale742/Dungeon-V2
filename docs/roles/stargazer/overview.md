# 觀星者 (`stargazer` / Stargazer) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`stargazer`
- **中文名稱**：觀星者
- **英文名稱**：Stargazer
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 天體隨機爆發 / 冷卻與邊界鎖血輔助
- **職業頭像**：`public/assets/characters/portraits/Stargazer.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `11` |
| 防禦力 (DEF) | `2` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
透過天體觀測觸發五大宇宙現象（星座、星球暈眩、星系全隊加攻、黑洞真傷、宇宙邊界永久鎖血），並能以星軌干涉加速、重置或超載全隊技能冷卻。

## 特殊限制與注意事項
- `sg_eye` 為唯一裝備（`unique: true`）；`sg_clock` 冷卻變更延後至標準冷卻寫入後執行。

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

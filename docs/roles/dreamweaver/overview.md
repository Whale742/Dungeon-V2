# 織夢術士 (`dreamweaver` / Dreamweaver) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`dreamweaver`
- **中文名稱**：織夢術士
- **英文名稱**：Dreamweaver
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 夢境 / 因果與規則扭曲
- **職業頭像**：`public/assets/characters/portraits/Dreamweaver.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `75` |
| 基礎攻擊力 (ATK) | `10` |
| 防禦力 (DEF) | `3` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
扭曲傷害型態與敵人規則的夢境法師。普攻可觸發四種潛意識混淆，薛丁格之蝶將承傷隨機轉化為等量治療或無視防抗的噩夢真傷，偽造殘夢則可改寫敵方模擬樓層與人數倍率。

## 特殊限制與注意事項
- `dw_spindle` 與 `dw_history` 為唯一裝備（`unique: true`）；`dw_butterfly` 可指定任一存活友軍或敵人實例（`instanceId`）。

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

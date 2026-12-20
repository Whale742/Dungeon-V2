# 聖騎士 (`paladin` / Paladin) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED_WITH_PENDING_ITEMS` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`paladin`
- **中文名稱**：聖騎士
- **英文名稱**：Paladin
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 坦鋒 / 嘲諷吸傷與團隊護盾增益
- **職業頭像**：`public/assets/characters/portraits/Paladin.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `90` |
| 基礎攻擊力 (ATK) | `8` |
| 防禦力 (DEF) | `10` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
具備常駐高嘲諷權重的聖光坦鋒。普攻可依實傷獲得永久護盾，榮耀讚歌將全隊輸出轉化為下回合團隊護盾與 +20% 增傷，原指定庇護技能於 Phase 0.5 改版為提高自身嘲諷值／受擊權重。

## 特殊限制與注意事項
- `pal_cuirass` 與 `pal_banner` 為唯一裝備（`unique: true`）；`pal_grace` 改為嘲諷強化（具體數值與公式 `PENDING_DESIGN`）。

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

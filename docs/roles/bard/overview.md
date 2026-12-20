# 吟遊詩人 (`bard` / Bard) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`bard`
- **中文名稱**：吟遊詩人
- **英文名稱**：Bard
- **傷害類型**：`mag`（魔法）
- **職業定位**：魔法 / 全隊治療 / 純增傷與復活
- **職業頭像**：`public/assets/characters/portraits/Bard.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `70` |
| 基礎攻擊力 (ATK) | `9` |
| 防禦力 (DEF) | `4` |

- **雷達圖屬性**（V1 參考）：輸出 `C` (2) / 生存 `B` (3) / 團隊 `S` (5) / 穩定性 `B` (3) / 難度 `B` (3)；標籤：`SUPPORT`、`群療`、`增益`

## 職業介紹
團隊核心輔助。提供高量全隊超量治療、全隊傷害乘區加成與復活技能；裝備妖精木提琴後可切換為催眠控制與狂亂殺戮曲。

## 特殊限制與注意事項
- `b_violin` 為唯一裝備（`unique: true`），替換 1、2 技能；施放復活技後雙方下回合脫力無法行動。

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

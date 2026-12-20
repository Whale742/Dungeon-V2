# 刺客 (`assassin` / Assassin) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED_WITH_PENDING_ITEMS` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`assassin`
- **中文名稱**：刺客
- **英文名稱**：Assassin
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 極限暴擊 / 隱身追擊與匿蹤爆發
- **職業頭像**：`public/assets/characters/portraits/Assassin.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `50` |
| 基礎攻擊力 (ATK) | `16` |
| 防禦力 (DEF) | `0` |

- **雷達圖屬性**（V1 參考）：輸出 `S` (5) / 生存 `C` (2) / 團隊 `D` (1) / 穩定性 `B` (3) / 難度 `A` (4)；標籤：`DPS`、`物理`、`暴擊`、`匿蹤`

## 職業介紹
極低血量但具備 50% 基礎暴擊、隱身免傷與隊友觸發追擊的近戰爆發職業；100% 閃避地圖陷阱，輕甲承傷 +25%。

## 特殊限制與注意事項
- HP 50、DEF 0、輕甲受直接傷害 +25%；施放攻擊類技能會破除當回合隱身。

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

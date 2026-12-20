# 角鬥士 (`gladiator` / Gladiator) — 職業總覽

> **規格階段**：Phase 0.5（狀態：`CONFIRMED` / 實作狀態：`NOT_IMPLEMENTED`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（DEC-09）

## 基本識別與定位
- **Module ID**：`gladiator`
- **中文名稱**：角鬥士
- **英文名稱**：Gladiator
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 鬥志疊加 / 拒絕庇護與 1v1 死亡角鬥場
- **職業頭像**：`public/assets/characters/portraits/Gladiator.webp`

## 初始基礎屬性（`CONFIRMED`，基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `85` |
| 基礎攻擊力 (ATK) | `12` |
| 防禦力 (DEF) | `5` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖。

## 職業介紹
完全免疫一般負面狀態與 DOT，將所有治療與護盾轉化為物理攻擊「鼓舞」（上限 +40），並能開啟 1v1 死亡角鬥場進行無視防抗決鬥，離場時將鬥志化為全隊「凱旋」增傷。

## 特殊限制與注意事項
- 無法透過一般治療與護盾回血／擋傷；角鬥場內隔離其他所有隊友與敵人實例。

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

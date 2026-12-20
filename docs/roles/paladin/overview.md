# 聖騎士 (`paladin` / Paladin) — 職業總覽

## 基本識別與定位
- **Module ID**：`paladin`
- **中文名稱**：聖騎士
- **英文名稱**：Paladin
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 坦鋒 / 守護與護盾增益
- **職業頭像**：`public/assets/characters/portraits/Paladin.webp`

## 初始基礎屬性（`game/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `90` |
| 基礎攻擊力 (ATK) | `8` |
| 防禦力 (DEF) | `10` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖（`game/*.js` 與 `lobby.js` 無對應資料）。

## 職業介紹
具備 1.3 倍嘲諷權重的聖光坦鋒。普攻可依實傷獲得永久護盾，榮耀讚歌將全隊輸出轉化為下回合團隊護盾與 +20% 增傷，代受恩典可完全替隊友承受傷害與負面狀態。

## 特殊限制與注意事項
- `pal_cuirass` 與 `pal_banner` 為唯一裝備（`unique: true`）。

## 文件導覽
- [skills.md](skills.md) — 全部技能與實際程式碼公式
- [passives.md](passives.md) — 被動技能規格
- [resources.md](resources.md) — 專屬資源與狀態生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能規格
- [equipment.md](equipment.md) — 職業專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業與系統交互作用
- [presentation.md](presentation.md) — 戰鬥演出、時間軸與音效規格
- [sources.md](sources.md) — 原始碼與測試來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 行為基準案例

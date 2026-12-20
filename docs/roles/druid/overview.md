# 德魯伊 (`druid` / Druid) — 職業總覽

## 基本識別與定位
- **Module ID**：`druid`
- **中文名稱**：德魯伊
- **英文名稱**：Druid
- **傷害類型**：`phys`（物理）
- **職業定位**：物理 / 多形態變身 / 召喚夥伴與團隊保護
- **職業頭像**：`public/assets/characters/portraits/Druid.webp`

## 初始基礎屬性（`game/stats.js`）
| 屬性 | 初始數值 |
|---|---|
| 生命值 (HP) | `85` |
| 基礎攻擊力 (ATK) | `10` |
| 防禦力 (DEF) | `6` |

- **雷達圖屬性**：V1 原始專案未為此職業定義數值雷達圖（`game/*.js` 與 `lobby.js` 無對應資料）。

## 職業介紹
可隨機變身為狼人（高爆發）、遠古樹精（護盾減傷與分攤保護）或巨熊（高血坦），並能召喚最多 3 隻小樹精／幼狼夥伴協助追擊與攔截敵方傷害。

## 特殊限制與注意事項
- 場上召喚夥伴上限 3 隻；變身期間不可重複變身；樹精瀕死轉化為休眠樹形態下回合無法行動。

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

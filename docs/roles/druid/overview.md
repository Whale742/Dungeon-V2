# 德魯伊 (`druid` / Druid) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-38`、`DEC-45`、`DEC-46`、`DEC-55`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`DC-07`（召喚物全面轉為獨立 CTB、獨立 `instanceId` 與目標權重，移除舊共擊與強制分散攔截）。

## 1. 基本識別與定位
- **Module ID**：`druid`
- **中文名稱**：德魯伊
- **英文名稱**：Druid
- **主要傷害類型**：`phys`（物理）
- **職業定位**：多形態物理變身（高攻速爆發／護盾分攤坦／血量厚坦）＋ 獨立 CTB 自然夥伴召喚師
- **職業頭像**：`public/assets/characters/portraits/Druid.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `85` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `10` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `6` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `100` | 人形基準速度；變身以**相對基礎 SPD 修正**套用，無開場優先（`DEC-55`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **四形態相對 SPD 修正**：狼人 `+10`（110）、巨熊 `-15`（85）、樹人 `-25`（75），以相對修正套用，**不得覆蓋其他速度效果**，變速時依 `DEC-45` 保留相對行動進度。
- **變身計時與規則（`dru_transform`）**：`3 AP / CD 0`、形態中不得再變身；持續 **2 個個人回合**（施放回合及下個正常個人回合，於第 2 個後續正常回合開始前解除；額外行動不縮短）；形態專屬盾於解除形態時清除。保留狼人 `-20% maxHp` + 0 AP 立即爪擊、樹人 `85% maxHp` 護盾 + `30%` 減傷 + `50%` 隊友分攤 + 致死鎖 `1 HP` 強制變樹跳下個個人回合、巨熊 `+round(2×DEF)` 最大與當前 HP（解除扣除最低留 1 HP，無立即攻擊）。
- **召喚物獨立 CTB（解決 `DC-07`）**：樹精與狼各 `2 AP / CD 0`，合計最多 3 隻，具獨立 `instanceId` 與 CTB，**不再隨德魯伊攻擊自動共擊、移除舊強制分散攔截**；首次行動於召喚後一個自身完整基礎間隔（`10000 / SPD`）；死亡移除 CTB，主人死亡或戰鬥結束全數清除。
- **魔狼族長彩蛋與投降規則**：保留 V1 來源紀錄（`Room.js:6595-6608`，僅於對戰 `暗影魔狼族長` 變身狼人時觸發，V1 無召喚物投降），標記為 `PENDING_VALIDATION` / `PENDING_DESIGN`。

## 4. 與共通引擎之依賴關係
- **召喚物獨立 CTB 與仇恨權重（`TDD-015`, `TDD-006`）**：樹精 `SPD 80 / 權重 150%`、狼 `SPD 115 / 權重 50%`，召喚時快照屬性、每次行動一次攻擊、主人死亡即時清除。
- **變身相對速度修正與生命保護（`TDD-014`, `TDD-003`）**：相對 SPD 加減法、樹人 50% 分攤後再套用 30% 減傷、樹人致死鎖 1 HP 接入生命保護優先序（`DC-20`）。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Druid.webp`、三件專屬裝備圖示（見 [equipment.md](equipment.md)）及變身／夥伴演出素材（見 [presentation.md](presentation.md)）。

## 文件導覽
- [skills.md](skills.md) — 四形態普攻、變身與兩種召喚技完整規格
- [passives.md](passives.md) — 形態修正、樹人分攤與致死鎖血被動
- [resources.md](resources.md) — 變身回合、形態護盾與召喚物生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業相容性與魔狼族長事件待驗證紀錄
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

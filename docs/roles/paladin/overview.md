# 聖騎士 (`paladin` / Paladin) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-10`、`DEC-20`、`DEC-45`、`DEC-46`、`DEC-57`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`LI-05`（新版 `pal_grace` 權重 `×3` + 直傷減免 `15%` + 結算 `30%` 轉盾定案）、`PAL-02`/`DC-05`（普攻盾戰後清除）、`PAL-03`（榮耀追蹤 100 虛擬時間窗）。

## 1. 基本識別與定位
- **Module ID**：`paladin`
- **中文名稱**：聖騎士
- **英文名稱**：Paladin
- **主要傷害類型**：`phys`（物理）
- **職業定位**：高嘲諷權重物理護盾坦克、團隊傷害轉護盾與增傷輔助
- **職業頭像**：`public/assets/characters/portraits/Paladin.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `90` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `8` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `10` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `95` | 中速前排；無開場優先（`DEC-57`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |
| 基礎目標權重 | `130%` | 沿用 V1 `1.3x` 基礎被選權重 |

## 3. 核心機制變更摘要（對照 V1）
- **普攻護盾（解決 `PAL-02` / `DC-05` 聖騎士部分）**：`1 AP / CD 0`、`round(1 + 0.5P)`，以敵方**實際 HP 損失的 `200%`** 給自身護盾（排除敵盾吸收）；可累積、無自然到期、**戰後清除**，不新增普攻總盾上限。
- **榮耀讚歌（`pal_glory`）100 虛擬時間追蹤窗（解決 `PAL-03`）**：`3 AP / CD 2`、`round(7 + P)` + 立即 `round(0.5H)` 自盾（2 全局回合，不受減半 `DEC-20`）；自施放起追蹤 `100` 虛擬時間內全隊（含自身、召喚物）對敵方實際 HP 損失；追蹤期間**禁止重施（即使 CD 重置）**；結束時存活則發放累積值 `70%` 團隊盾（每人上限聖騎士最大 HP、2 全局回合、40% / 聖鎧 15% 減半施放快照）；持有效榮耀盾者傷害 `+20%` 不疊加（角鬥士轉鼓舞、**不取得**榮耀增傷）。
- **代受恩典（`pal_grace`）正式重製（解決 `LI-05` & `DEC-10`）**：`2 AP / CD 2`，2 完整全局回合，最終目標選取權重 **`×3`**、自身直傷減免 **`15%`**（非強制嘲諷／非強制攔截）；期間累計敵方直傷及 DOT 實際 HP 損失與自身護盾吸收量，到期 `30%` 轉自身護盾（上限 `0.5H`、2 全局回合）；存在期間不得重施或以 CD 重置刷新。
- **護盾具名來源分離**：普攻、自身榮耀、團隊榮耀、代受護盾分別以具名來源獨立計時與帳本管理，吸收順序留待 `TDD-003` 跨系統確認。

## 4. 與共通引擎之依賴關係
- **護盾池帳本（`TDD-003`）**：具名來源獨立明細（含 `paladin_basic` `clearOnBattleEnd: true`、榮耀盾持有查詢驅動 `+20%` 增傷、軍旗任意護盾查詢驅動 `15%` 減傷）。
- **仇恨／目標選取權重（`TDD-006`）**：支援基礎 `130%` 權重與 `pal_grace` 最終權重 `×3`（僅適用一般選標，不覆蓋全體／固定／最值／已定多段／DOT／環境）。
- **時間窗追蹤與禁重施鎖（`TDD-007`, `TDD-014`）**：100 虛擬時間榮耀傷害追蹤器與 200 虛擬時間代受恩典承傷追蹤器，不受 `sg_clock` 提前重施破壞。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Paladin.webp` 與三件專屬裝備圖示（見 [equipment.md](equipment.md)）。

## 文件導覽
- [skills.md](skills.md) — 普攻、榮耀讚歌與新版代受恩典完整規格
- [passives.md](passives.md) — 130% 基礎被選權重與護盾來源規則
- [resources.md](resources.md) — 四類具名護盾與追蹤視窗生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（3 件）
- [interactions.md](interactions.md) — 跨職業相容性與待確認事項
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

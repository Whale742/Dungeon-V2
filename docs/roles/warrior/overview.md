# 戰士 (`warrior` / Warrior) — 職業總覽

> **規格階段**：`Phase 1F.2`（主要設計狀態：`CONFIRMED` / 平衡與實戰驗證：`PENDING_VALIDATION` / 實作狀態：`NOT_IMPLEMENTED`；決策依據：`DEC-08`、`DEC-45`、`DEC-46`、`DEC-56`）  
> **隊長技能狀態**：`REMOVED — Historical Reference Only`（`DEC-09`）  
> **已解決議題**：`LI-02`（荊棘重盾 `w_thorn_shield` 破盾反傷正式定案）、`WAR-04`～`WAR-06`（反擊選標／護盾時長／巨劍換裝欄位共享 CD）。

## 1. 基本識別與定位
- **Module ID**：`warrior`
- **中文名稱**：戰士
- **英文名稱**：Warrior
- **主要傷害類型**：`phys`（物理）
- **職業定位**：高血高防低速物理前排坦克、全隊護盾、高覆蓋減傷與固定全局結算反擊手
- **職業頭像**：`public/assets/characters/portraits/Warrior.webp`

## 2. 初始基礎屬性（`CONFIRMED`，HP/ATK/DEF 基準來源：`archive/v1/role-logic/stats.js`）
| 屬性 | 初始數值 | 備註 |
|---|---|---|
| 生命值 (`HP`) | `120` | 沿用 V1 正式程式 |
| 基礎攻擊力 (`ATK_base`) | `8` | 沿用 V1 正式程式 |
| 防禦力 (`DEF`) | `12` | 沿用 V1 正式程式 |
| 速度 (`SPD`) | `85` | 低速坦克；基礎行動週期 `T = 117.65` 虛擬時間，無開場優先（`DEC-56`） |
| 行動點數 (`AP`) | `3` | 統一基礎 AP（`DEC-46`） |

## 3. 核心機制變更摘要（對照 V1）
- **受擊疊層（`warriorStacks`）精確來源邊界**：每次符合資格之敵方有效傷害事件 `ATK +1`（上限 15 層），**護盾吸收計入**；計入敵方直傷與敵方 DOT，排除友軍、自傷、反傷、生命支付；死亡復活保留當場層數，戰後清空。
- **一技（`w_strike`）與堅定反擊（`w_counter`）適配 CTB**：`2 AP / CD 2`（由 V1 CD 0 調整），60% 直接減傷持續 **2 個完整全局回合（200 虛擬時間）**；堅定反擊改於**固定全局結算點 `0 AP`** 觸發，返還期間尚未返還之敵方實際 HP 損失與護盾吸收（各量僅返還一次），選取累積貢獻最多的存活可攻擊敵人 `instanceId`（無有效目標則清除該次累積），正常物理傷害且不可遞迴反擊。
- **二技（`w_shield`）**：`3 AP / CD 2`（25% 龜裂時 CD 3），每名存活隊友 `round(0.4 × 戰士最大HP)` 護盾，持續 **1 個完整全局回合（100 虛擬時間）**；角鬥士依新版鼓舞轉化（`DEC-49`）。
- **荊棘重盾（`w_thorn_shield`）正式定案（解決 `LI-02`）**：自身一般護盾被敵攻完全擊破時，以該次攻擊盾吸收量 `50%` 造成物理反傷（單次上限 `25`），被動 CD `3` 個正常個人回合；到期或移除不觸發，無遞迴。
- **雙手劍（`w_greatsword`）**：替換二技為 `w_cleave`（`2 AP / CD 2`、`round(8 + P + 0.75DEF)`、V1 單體目標），技能欄位共享 CD、換裝不得重置，雙手武器與副手互斥依既有規則。

## 4. 與共通引擎之依賴關係
- **傷害來源分類與護盾帳本（`TDD-002`, `TDD-003`）**：精確區分敵方直傷／敵方 DOT vs 友軍／自傷／反傷／生命支付，並暴露單次攻擊 `shieldAbsorbed` 與「是否因該次敵攻完全擊破一般護盾」事件。
- **固定全局結算反擊佇列與循環防護（`TDD-007`, `TDD-009`）**：支援 0 AP 全局結算反擊、按敵 `instanceId` 追蹤累積傷害貢獻與單次返還去重，以及反傷／反擊不可遞迴契約。
- **武器／副手互斥與欄位冷卻繼承（`TDD-010`）**：`w_greatsword` 與副手盾類互斥，戰中換裝二技槽位共享 CD。

## 5. V1 封存來源與保留素材
- **V1 程式碼來源**：詳見 [sources.md](sources.md)。
- **保留素材**：`public/assets/characters/portraits/Warrior.webp`、三件已封存裝備圖示（`w_armor` 缺圖示維持登記於 `MISSING_ASSETS.md`）。

## 文件導覽
- [skills.md](skills.md) — 普攻、奮力一擊、堅定反擊、全隊護盾與巨劍重劈規格
- [passives.md](passives.md) — 受擊疊攻被動規格
- [resources.md](resources.md) — 攻擊層數、減傷與反擊累積／荊棘盾被動 CD 生命週期
- [leader-skill.md](leader-skill.md) — 隊長技能（`REMOVED — Historical Reference Only`）
- [equipment.md](equipment.md) — 新版專屬裝備（4 件，含荊棘重盾定案與巨劍互斥）
- [interactions.md](interactions.md) — 跨職業相容性與待確認事項
- [presentation.md](presentation.md) — 戰鬥演出與音效參考
- [sources.md](sources.md) — V1 原始碼來源對照
- [verification-cases.md](verification-cases.md) — Golden Test 驗收規格

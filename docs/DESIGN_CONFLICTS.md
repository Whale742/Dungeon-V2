# Dungeon Abyss 2.0 — 跨系統與職業規格矛盾清單 (`DESIGN_CONFLICTS.md`)

> **文件狀態**：`Phase 1G — Technical Architecture Planned / Pending User Decisions`（所有未決矛盾已完整映射至 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md) 等待使用者拍板，**未自行裁決任何未確認矛盾**）。  
> **實作狀態**：`NOT_IMPLEMENTED`  
> **Phase 1G 決策包追溯索引**：`DC-03` → `Q-P0-01`/`Q-P1-04`、`DC-04` → `Q-P1-01`、`DC-05`（刺客匿蹤） → `Q-P1-02`、`DC-09`～`10` → `Q-P1-05`、`DC-11`～`13` → `Q-P1-06`、`DC-18` → `Q-P1-02`、`DC-19` → `Q-P2-02`、`DC-20` → `Q-P0-03`、`DC-21` → `Q-P0-05`、`DC-22` → `Q-P0-02`、`DC-24`～`25` → `Q-P1-03`、`DC-26`～`27` → `Q-P1-04`。  
> **分類說明**：本文件集中追蹤 (1) 阻礙核心規格定案之跨系統矛盾、(2) 影響多職業的共通相容矛盾、(3) 稽核發現之 V1 正式碼與 Phase 0.5 文件數值差異。個別職業細部項目詳見 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)。

---

## 一、阻礙核心規格定案的跨系統矛盾（P0 — 優先討論）

### `DC-01`：CTB 獨立回合 vs V1「同回合」與行動優先級（`-1` ～ `8`）假設
- **涉及規則**：`DEC-32`（CTB 獨立行動時間軸 ＋ 全局／個人雙軌回合） vs 15 職業既有技能時序。
- **原始證據**：`Room.js:2530-2859, 5439-5580`、`role-mechanics.js:360, 448-515, 853-858, 1018-1024`。
- **矛盾內容**：
  - V1 採全隊同步選技＋依 Priority（`-1` ～ `8`）排序結算，因此「本回合有效」保證先手輔助／保護技能必定早於隊友與敵人。
  - 改為 CTB 獨立回合後，若直接套用「全局回合結束到期」，慢速角色施放 1 回合增益／護盾／減益／架刀／蹲伏會因該全局回合將結束而直接浪費；且 `onm_detonate`（原 Priority `-1`）與延遲符咒老化（原 Priority `0`）、`aug_bind`（原 Priority `1`）、`sg_clock`（原統一冷卻後延遲結算）失去原有同步屏障。
- **影響職業**：全部 15 個職業（尤其 `warrior`、`archer`、`assassin`、`bard`、`paladin`、`gladiator`、`stargazer`、`dreamweaver`、`samurai`、`sage`、`augur`、`onmyoji`）。
- **推薦處理方向**：確立「狀態計時綁定三原則」— (1) DOT／HOT／仇恨衰減綁定 **Global Round**；(2) 單回合個人狀態（蹲伏、架刀、護盾保護、增益、控場、取樣）綁定 **施法者下次 Personal Turn** 或 **目標下次 Personal Turn**；(3) `sg_clock` 改為即時結算並排除自身重置，`onm` 符咒老化改於目標敵人 Personal Turn 初執行。
- **Phase 1F.2 進度更新**：**全部 15 / 15 職業之 CTB 計時軌、老化時機與雙軌回合已全數定案（`DEC-45`、`DEC-48`～`DEC-62`）**，包含 `onm` 敵正常個人回合初 6 步老化、`aug_bind` 1 全局回合強化、戰士／聖騎士／織夢／智者計時；僅餘少數通用細節（多開場優先排序、固定 Tie-break 序）於 `TDD-014` 確認。
- **狀態**：**`RESOLVED`（15 職業定案）**（通用 Tie-break／多開場優先排序歸屬 `TDD-014`）。

### `DC-02`：AP 單回合多行動 vs 職業原「每回合 1 行動」核心循環
- **涉及規則**：`DEC-33`（普攻 1 AP、主動技獨立 AP、每個人回合同主動技限 1 次） vs 職業原 1 行動／回合設計。
- **原始證據**：`role-mechanics.js:579-586, 936-950`（`sage` 2 回合假設→求解）、`Room.js:5829-5848, 6196-6225`（`archer` 重弩裝填→齊射）、`Room.js:5944-5972`（`warrior` 0 CD `w_strike`）、`Room.js:6348-6422`（`alchemist` 0 CD `alc_flask`）、`role-config.js:49-51`（`onmyoji` 0 CD `onm_talisman`）。
- **矛盾內容**：
  - 若基礎 AP 足以在單一 Personal Turn 同時施放 `basic` ＋ 主動技（或兩招主動技），智者可能在同回合完成「假設＋求解」直接爆方程、重弩弓箭手同回合裝填＋齊射跳過蹲伏風險、陰陽師同回合疊符＋引爆。
- **推薦處理方向**：在第一／三批數值討論時，透過「基礎 AP 與主動技能 AP 成本」搭配明確的職業週期規則（如智者每個 Personal Turn 鎖定為單一階段，不於同回合跨階求解）。
- **Phase 1F.2 進度更新**：**全部 15 / 15 職業之技能 AP 成本與單回合週期保護已定案（`DEC-46`、`DEC-48`～`DEC-62`）**，包含智者每正常回合限 1 演算＋專屬 CTB 至少耗 1T、弓箭手重弩分級 AP（1/2/3 AP）與蹲伏至下個正常回合、戰士／煉金／陰陽師 0 CD 技每回合限 1 次。
- **狀態**：**`RESOLVED`（15 職業定案）**（消耗品／換裝通用 AP 數值歸屬 `TDD-014`）。

### `DC-03`：固定扣除 `DEF` 公式 vs 多段低基傷／全體均分傷害技能
- **涉及規則**：`DEC-34`（防禦採固定扣除 `DEF`，再算抗性） vs V1 百分比防禦 `DEF / (DEF + 50)`（`stats.js:50-55`）。
- **原始證據**：`role-mechanics.js:894-919`（`samurai` `sa_tsubame` 4～8+ 段，每段基礎僅 `2`～`10`）、`Room.js:6119-6178`（`archer` `a_rain` 10 箭 × `0.5P`）、`role-mechanics.js:1081-1088`（`sage` `sge_equation` 先除以存活敵人數再過防禦）。
- **矛盾內容**：若每段或每份均分傷害皆全額固定扣除敵方 `DEF`，面對 `DEF >= 8` 的敵人時，武士燕返、弓箭手箭雨與智者多敵方程將大幅歸零或縮水至最低傷害，實質摧毀這三個職業的核心輸出循環。
- **推薦處理方向**：於 `TDD-001` / `BAL-09` 明訂「多段與均分傷害的 `DEF` 分攤／穿透／保底機制」（例如多段攻擊按段數分攤 `DEF`，或給予 `sa_tsubame` 穿透防禦特性）。
- **Phase 1F.2 進度更新**：三大受影響職業已全部定案——武士燕返逐段扣 `50% DEF`（`DEC-50`）、弓箭手箭雨逐箭扣 `25% DEF` 並與 `a_bow` 乘算（`DEC-59`）、智者方程均分每敵僅扣 `DEF / N`（`DEC-60`）；弓箭手陷阱是否套用特殊扣防及引擎通用多段扣防預設規則維持 `PENDING_DESIGN`（`TDD-001` / `BAL-09`）。
- **狀態**：`PARTIALLY_RESOLVED`（三大職業 `CONFIRMED / PENDING_VALIDATION`，陷阱與通用預設規則 `PENDING_DESIGN`）。

### `DC-04`：專屬裝備與通用裝備共用固定部位 ＋ 戰鬥中 AP 換裝
- **涉及規則**：`DEC-30`（固定武器／防具／飾品部位、共用欄位、戰中 1 AP 換裝） vs V1 3 格 `CLASS_EXCLUSIVE` 可疊裝與無戰中換裝。
- **原始證據**：`constants.js:129-376`、`role-config.js:56-79`、`assassin.js:13-16`、`role-mechanics.js:245-258`。
- **矛盾內容**：
  1. **多件疊加失效**：V1 有 7 件專屬裝依賴「裝備多件相同專屬裝」產生效果（`s_blade` 第 2/3 件提追擊上限、`m_robe`、`b_harp`、`b_robe`、`sa_oboro`、`sge_lens`、`sge_rule`、`aug_amethyst`），改為固定單一武器／防具部位後無法疊裝。
  2. **戰中換裝切技能冷卻漏洞**：戰士 `w_greatsword`、弓箭手 `a_crossbow`、吟遊詩人 `b_violin` 換裝會替換主動技能，若無冷卻共享／保留機制，可透過換裝重置冷卻。
  3. **戰中換裝改 `maxHp` 刷血漏洞**：`dw_loom`（全隊 `+20`）、`sa_haori`（`+20`）、`sa_murasame`（`-15`）、`aug_gilded_box`（`+15`）、`aug_forbidden_tome`（`-10`）等於 V1 `p8RefreshEquipment` 會同步增減 `hp`，戰中反覆拆裝可能刷血或誤傷。
- **推薦處理方向**：(1) 規劃 47 件專屬裝備部位映射並調整原依賴多件疊加之裝備（如 `s_blade`）；(2) 技能替換型裝備採「技能槽位共享冷卻」或「離場保留原冷卻」；(3) 戰中換裝異動 `maxHp` 時不贈送免費當前 HP（僅於上限下降時向下截斷 `hp = min(hp, maxHp)`）。
- **Phase 1F.2 進度更新**：已定案全部 47 件專屬裝備效果、互斥（村雨／羽織、豎琴／提琴、巨劍／副手、弓／重弩）、技能欄位繼承 CD、卸重弩清彈、織夢 `dw_loom` 防刷血與全 3 件陰陽師裝備唯一性（`DEC-48`～`DEC-62`）；**尚餘**：通用裝備確切部位槽數表（`TDD-010`/`BAL-37`）與智者（`sge_lens`/`sge_rule`）／卜者（`aug_amethyst`）舊重複疊加在固定槽位下的去留。
- **狀態**：`PARTIALLY_RESOLVED`（47 件效果與換裝安全規則 `CONFIRMED`，固定槽數與智／卜舊重複裝 `PENDING_DESIGN`）。

---

## 二、影響多職業的共通相容矛盾（P1）

### `DC-05`：跨戰鬥狀態保留 ＋ 死亡清除全部狀態 vs 職業資源與 `Infinity` 戰中效果
- **涉及規則**：`DEC-28`（戰後保留狀態）、`DEC-36`（死亡清除全部狀態、職業資源不得未分類一律視為狀態）。
- **原始證據**：`Room.js:5879`（`paladin_basic` `turns = Infinity`）、`role-mechanics.js:846`（`stargazer` `boundary` `turns = Infinity`）、`Room.js:778-807`（死亡未清除 `warriorStacks`、`stealthStacks`、`ammo`、`sageX`、`sageDebt`）、`Room.js:2013-2034`（`alchemist` 友軍反噬 DOT）。
- **矛盾內容**：
  1. `paladin_basic` 永久護盾與 `stargazer` `boundary` 永久鎖血若隨跨戰鬥保留，將導致跨層無限刷盾與整場不死。
  2. 須明確切割「戰鬥狀態（死亡清、跨戰預設留）」vs「限定戰鬥護盾／保護（`clearOnBattleEnd: true`）」vs「職業專屬資源（`warriorStacks`、`stealthStacks`、`ammo`、`sageX`、`sageDebt`、`rage`、`augurFateDebts` 各自定義死亡／戰後規則）」。
  3. 鍊金友軍反噬 DOT 若跨戰保留，戰後進非戰鬥遭遇會持續扣血（至 1 HP），大幅增加友軍消耗壓力。
- **推薦處理方向**：建立四層生命週期標籤（`combat_only_status` / `persistent_status` / `battle_resource` / `adventure_resource`），強制 `paladin_basic` 與 `boundary` 標記 `clearOnBattleEnd: true`。
- **Phase 1F.2 進度更新**：觀星者 `boundary`（`DEC-52`）與聖騎士 `paladin_basic`（`DEC-57`）均已定案戰後清除；煉金友軍反噬 DOT 定案可跨戰保留剩餘次數（`DEC-54`）；戰士層數、弓箭手彈藥、智者 `X` 與負債、卜者命債等全 15 職資源生命週期已建表（見 `ROLE_COMPATIBILITY.md` §四）；僅餘刺客匿蹤初始／跨戰／衰減細則（`LI-13`）維持 `PENDING_DESIGN`。
- **狀態**：`PARTIALLY_RESOLVED`（除 `LI-13` 刺客匿蹤外皆已定案）。

### `DC-06`：溢出治療預設捨棄 vs 舊版超量治療（Overheal）核心技能（**`RESOLVED` — `DEC-47`**）
- **涉及規則**：`DEC-35`（舊）→ **`DEC-47`（全面移除超量治療轉盾）**。
- **原始證據**：`Room.js:2209-2260, 6265-6297, 6539-6568, 6035-6073, 2738-2753`、`role-mechanics.js:981-1002`。
- **原矛盾內容**：V1 中 `alchemist` `alc_fate`、`bard` `b_heal`/`b_robe`、`mage` `m_robe`、`augur` `aug_reckon` 均將溢出治療轉盾，需決定白名單。
- **正式決議（`DEC-47`）**：V2 **全面移除超量治療自動轉換護盾機制**，治療最多回復至 `maxHp`、溢出直接捨棄，不保留吟遊詩人或專屬裝備例外；保留獨立護盾、角鬥士治療轉鼓舞、卜者清償命債。
- **狀態**：**`RESOLVED`**（`CONFIRMED` / `NOT_IMPLEMENTED`；吟遊詩人續航與後續鍊金／法師／卜者適配於各自階段驗證）。

### `DC-07`：召喚物獨立 CTB 與自有仇恨 vs 德魯伊原「共擊＋攔截散射」機制
- **涉及規則**：`DEC-38`（召喚物獨立 `instanceId`、獨立 CTB、自動行動、自有仇恨、戰後與主人死亡全數消失）。
- **原始證據**：`Room.js:5530-5557, 7379-7419`（德魯伊夥伴於德魯伊行動後共擊，並自動攔截全隊敵方散射傷害）。
- **矛盾內容**：移除全隊散射攔截並改為獨立 CTB 後，攻擊力僅 `1` 的小樹精若無高嘲諷權重將失去坦克意義；且須確認主人死亡即時清除召喚物。
- **推薦處理方向**：全面採用 Phase 1 召喚物模型（獨立 CTB、自有仇恨、主人死亡即清除），並給予小樹精顯著偏高的嘲諷權重（連動 `TDD-006` / `BAL-33`）以保留保護職能。
- **Phase 1F.2 正式決議（`DEC-55`）**：全面採用 Phase 1 召喚物獨立 CTB 模型（樹精 `SPD 80 / 權重 150%`、狼 `SPD 115 / 權重 50%`、合計上限 3、移除舊共擊與分散攔截、主人死亡與戰後全清）。
- **狀態**：**`RESOLVED`**（`CONFIRMED` / `PENDING_VALIDATION` / `NOT_IMPLEMENTED`）。

### `DC-08`：高難度個別職業 CTB 結構性衝突（角鬥場／刺客隱身／復活雙暈）（**`RESOLVED` — `DEC-48`, `DEC-49`, `DEC-51`**）
- **涉及規則**：`DEC-32`（CTB）、`DEC-40`（復活後 CTB 從 0 累積）。
- **原始證據**：`role-mechanics.js:448-511`（`gladiator` `g_arena`）、`Room.js:2530-2540, 5815-5817`（`assassin` `isHiddenThisRound`）、`Room.js:6332-6344`（`bard` `b_revive`）。
- **正式決議**：
  1. **角鬥士 1v1 角鬥場（`DEC-49`）**：採獨立 CTB 子戰鬥，凍結場外所有角色與敵人（保持 CTB/AP/計時），場內雙方保留原進度與剩餘 AP 各完成 1 次個人回合（DEF 與抗性正常生效、一般減傷失效、一般護盾暫停退場恢復）。
  2. **刺客高 SPD 破隱（`DEC-48`）**：移除舊版隊友追擊與回合初破隱結構，改為匿蹤上限 5（受適用攻消耗 1 層免傷）＋持匿蹤 25% 額外行動遞減連擊。
  3. **吟遊詩人 `b_revive` 雙重鎖定（`DEC-51`）**：改為每場最多一次，僅吟遊詩人跳過下一個個人回合，復活目標不再承受暈眩且 CTB 從 0 開始累積。
- **狀態**：**`RESOLVED`**（`CONFIRMED` / `PENDING_VALIDATION` / `NOT_IMPLEMENTED`）。

---

## 三、多人、存檔與雲端運維之跨系統契約缺口（P1 — 連動 `TDD-016` ～ `TDD-018`）

| 編號 | 矛盾／設計缺口 | 相關決策 | 需確認之契約細節 |
|---|---|---|---|
| `DC-09` | **死亡房主權限分離邊界** | `DEC-21`, `DEC-40` | 死亡房主保留房間管理權（踢人／轉交／跳過純敘事？），但遊戲投票與平票決策權交由存活玩家；須明訂「平票由哪一位存活玩家裁決（加入順序首位存活者？）」及「死亡房主是否仍可跳過純敘事劇情」。 |
| `DC-10` | **營地替換死亡角色之資源歸屬與中途加入難度鎖定** | `DEC-22`, `DEC-39` | 被替換死亡角色身上裝備／金幣／個人背包物品如何移交（連動 `LI-08`）；中途於營地新增角色僅影響後續遭遇難度，但若同遭遇觸發額外伏擊戰鬥是否視為新遭遇。 |
| `DC-11` | **即時雲端版本更新 vs 舊冒險版本鎖定與引擎升級相容** | `DEC-42` | 內容資料（文本／參數／素材）可由內容版本號鎖定，但若後端核心引擎程式碼升級修復公式，7 天內未結束的舊冒險如何處理相容性（`TDD-018`）。 |
| `DC-12` | **戰中僅存 Event Log 之崩潰重演與防重複結算** | `DEC-43` | 戰中不持續寫完整快照，崩潰後須以「戰鬥起始快照＋必要 Event Log＋RNG 種子／游標」重演；須明訂每筆行動提交的原子邊界與冪等鍵（`TDD-017`, `TDD-019`）。 |
| `DC-13` | **隊伍背包自由領取之多人並行操作一致性** | `DEC-29`, `DEC-43` | 兩名玩家同時點擊領取隊伍背包同一件戰利品，或同時購買共享商店最後一件商品時，必須以伺服器端單筆原子鎖＋樂觀版本號防複製與超賣（`TDD-016`）。 |

---

## 四、Phase 1F 稽核發現之「V1 正式碼 vs Phase 0.5 文件」數值差異（`UNVERIFIED` — 嚴禁自行裁決）

依 `AGENTS.md` §2 規定，下列 4 項差異由 Phase 1F 直接比對 `archive/v1/role-logic/` 與 `docs/roles/` 發現，**未擅自修改任何數值**，請使用者裁定權威版本：

| 編號 | 職業／項目 | V1 正式程式碼證據 | Phase 0.5 文件記載 | 建議方案 |
|---|---|---|---|---|
| `DC-14` (`BRD-07`) | `bard` / `b_frenzy` 傷害公式 | `archive/v1/role-logic/stats.js:74`：`7 + 2 * M` | `docs/roles/bard/skills.md:28`（舊）：`Math.round(11 + M)` | **`RESOLVED`（`DEC-51` 正式確認採 `7 + 2M`，已同步至 `bard/skills.md`）** |
| `DC-15` (`ONM-01`) | `onmyoji` / `onm_talisman` 傷害公式 | `archive/v1/role-logic/stats.js:78` & `role-config.js:50`：`2 + 1.5 * M` | `docs/roles/onmyoji/skills.md:11`（舊）：`Math.round(8 + M)` | **`RESOLVED`（`DEC-62` 正式確認採 `round(2 + 1.5M)`，已同步至 `onmyoji/skills.md`）** |
| `DC-16` (`ONM-02`) | `onmyoji` / `onm_detonate` 冷卻回合 | `archive/v1/role-logic/role-config.js:51`：CD `2` | `docs/roles/onmyoji/skills.md:19`（舊）：CD `1` | **`RESOLVED`（`DEC-62` 正式確認採 `CD 2`，已同步至 `onmyoji/skills.md` 與 `ROLE_MANIFEST.json`）** |
| `DC-17` (`ONM-03`) | `onmyoji` / 三件專屬裝備屬性與唯一性 | `archive/v1/role-logic/role-config.js:77-79`：`onm_brush` (`+5 ATK, unique: true`)、`onm_kariginu` (`+20 HP, unique: true`)、`onm_mirror` (`unique: true`) | `docs/roles/onmyoji/equipment.md:7-9`（舊）：漏列屬性、誤名與標非唯一 | **`RESOLVED`（`DEC-62` 全面修正名稱、屬性、圖示與 `unique: true`，已同步至 `onmyoji/equipment.md`）** |

---

## 五、Phase 1F.1 新增跨系統相容性與公式核對矛盾（`PENDING_DESIGN`）

| 編號 | 涉及職業／系統 | 矛盾／待確認內容 | 狀態 |
|---|---|---|---|
| `DC-18` | `samurai` / `sa_tsubame` 燕返有殘心段傷害公式核對 | V1 `archive/v1/role-logic/role-mechanics.js:904` 為加算 `B + R`（`round(1+0.08P) + round(4+0.30P)`，初始 `P=13` 時 `2 + 8 = 10`）；先前聊天整理曾將有殘心段傷害簡寫為 `8`（等同以 `R` 取代 `B`）。依規則保留證據待使用者最終確認，不得擅自修改公式。 | `PENDING_DESIGN` |
| `DC-19` | `bard` (`b_buff`) ＋ `stargazer` (`sg_clock`) 連環拉條與冷卻重置 | `DEC-51`/`DEC-52` 完整允許 `sg_clock` 縮短及重置 `b_buff`，在高運氣或 `sg_watch` 構築下可能造成連續行動壓縮敵方正常行動機會，須透過壓力模擬驗證是否需後續調參。 | `PENDING_VALIDATION` |
| `DC-20` | 特殊生命保護與免傷疊加優先順序（`boundary` / 匿蹤 / 招架 / `bloodsong` / 狂亂反噬 / 夢境轉換） | 多種保護機制（觀星者宇宙邊界、刺客匿蹤免傷、武士狂刀招架、角鬥士血池、德魯伊樹人鎖血）與獨立生命消耗（狂亂反噬、卜者命債）同時存在時，尚缺統一的結算先後排序契約（`TDD-003`）。 | `PENDING_DESIGN` |
| `DC-21` | `sg_cloak` 有效傷害段數邊界與多全局結算效果排序 | (1) `sg_cloak` 對零傷害、全盾吸收、`N = 0` 觸發、目標死亡與段數並列之認定規則未定案（建議排除無實際血損事件，待確認）；(2) 全局回合結算點同時觸發 `b_robe`、武士反擊、`sg_cloak`、DOT／HOT 與狂亂反噬時，尚缺統一優先順序（`TDD-007`）。 | `PENDING_DESIGN` |
| `DC-22` | 通用暴擊移除（`DEC-44`）後既有 TDD／敵方暴擊與未重製 10 職殘留條文同步 | `DEC-44` 移除通用雙爆，但既有多段獨立暴擊描述（`TDD-001`）、敵方暴擊定義與其餘 10 職（如弓箭手、法師等）之暴擊相關假設尚未同步重審，不得自行擴大移除範圍或重建新暴擊公式。 | `PENDING_DESIGN` |
| `DC-23` | 卜者機率干涉、織夢術士夢境轉換、智者階段與第 1 批 5 職之跨職邊界 | **Phase 1F.2 正式解決**：(1) 19 項卜者中央 RNG 白名單定案（`DEC-61`）；(2) 織夢夢境轉換排除反傷／環境／獨立生命支付（含狂亂反噬），角鬥士免疫惡夢（`DEC-53`）；(3) 智者方程 `Pe` 排除過載躍遷／凱旋／凶兆，且額外行動／CD 重置不推階段（`DEC-60`）。 | **`RESOLVED`**（`DEC-53`, `DEC-60`, `DEC-61`） |

---

## 六、Phase 1F.2 稽核新增跨職與 V1 差異待確認項目（`PENDING_DESIGN`）

| 編號 | 涉及職業／系統 | 矛盾／待確認內容 | 狀態 |
|---|---|---|---|
| `DC-24` | `sage` + `augur` / 智者三態逆位攔截機率區間分配 | V1 `role-mechanics.js:1055-1065` 採兩段式擲骰（逆位攔截混亂後按原始 `successChance` 分給成功／無事）；V2 `DEC-61` 規定三態保留單次擲骰且單事件最多一次干涉。逆位減少之混亂機率區間確切歸入「無事發生」或按比例分給「成功／無事」待確認。 | `PENDING_DESIGN` |
| `DC-25` | `sage` / `sge_induce` 慣性取樣護盾吸收計入 | V1 `role-mechanics.js:652` 計入護盾吸收（`hpDmg + tempAbsorbed`），而舊文件僅寫「敵方直接攻擊承傷」未明文包含盾吸收；須確認 V2 維持計入或排除。 | `PENDING_DESIGN` |
| `DC-26` | `onmyoji` / 老化後新貼符與 5 張有效集合邊界 | V1 `onmyoji.js:24` 將老化後新貼附的符咒直接追加進 `enemy.activeTalismans`（該回合可超過 5 張）；須確認 V2 保留追加或嚴格將有效集合鎖定於 5 張上限。 | `PENDING_DESIGN` |
| `DC-27` | `dreamweaver` / `dw_false_dream` 命名與 V2 難度曲線掛載 | V1 `role-config.js:10` 名稱「虛構歷史」vs 舊檔「偽造殘夢」vs 設計討論「虛假夢境」（ID 統一維持 `dw_false_dream`）；另須確認 V2 新版樓層／人數難度曲線（`BAL-41`）定案後是否改由引擎標準函數提供倍率。 | `PENDING_DESIGN` |

# Dungeon Abyss 2.0 — 架構與設計決策紀錄 (`DECISIONS.md`)

> **狀態定義**：`CONFIRMED`（已確認設計，不等於已實作）、`PENDING_DESIGN`（待討論）、`REMOVED`（新版明確移除，原碼與素材仍保留於 `archive/v1/`）、`HISTORICAL_REFERENCE`（歷史參考）、`NOT_APPLICABLE`（不再適用）、`NOT_IMPLEMENTED`（規格已確認但尚未實作）。

---

## 一、Phase 0 架構基礎決策（2026-12-20 定案）

| ID | 決策項目 | 狀態 | 定案內容 |
|---|---|---|---|
| DEC-01 | 全新獨立專案 | `CONFIRMED` | 建立獨立專案 `Dungeon-Abyss-V2` 與本地 Git Repository，不修改原始 `Whale742/dungeon`。 |
| DEC-02 | 保留範圍 | `CONFIRMED` | 完整保留 15 職業設計與相關美術／特效／音效資產；其餘系統自 Phase 1 起重新設計。 |
| DEC-03 | 規格來源優先順序 | `CONFIRMED` | 1. 使用者明確確認之新版設計 → 2. V1 正式執行程式邏輯 → 3. 一致之測試 → 4. 有來源設計稿 → 5. 本地舊文案（僅作歷史參考）。 |
| DEC-04 | 檔案類型 × 領域模組並行結構 | `CONFIRMED` | 後端分 `engine/`、`modules/`、`services/`、`studio/`；前端分 `js/`、`css/`、`assets/`、`pages/`。 |
| DEC-05 | 職業與核心引擎解耦 | `CONFIRMED` | 職業規則封裝於 `server/modules/roles/{role-id}/`，禁止核心引擎以職業 ID 硬編碼分支。 |
| DEC-06 | Presentation / GUI / Engine 隔離 | `CONFIRMED` | 引擎負責權威結算、Presentation 依結果播放、GUI 獨立呈現且不計算傷害。 |
| DEC-07 | Archive 嚴格隔離 | `CONFIRMED` | `archive/v1/` 僅為歷史參考，禁止正式執行環境匯入或公開存取。 |

---

## 二、Phase 0.5 職業規格與核心規則決策（2026-12-20 定案）

### DEC-08：統一傷害結算系統
- **決策日期**：2026-12-20
- **涉及職業／系統**：全 15 職業、Damage System、Enemy AI
- **舊版行為**：`m_blast` 正常次要目標繞過 `applyResistanceDamage`；敵人攻擊拆分為 `Room.js` 舊 Boss 迴圈與 `enemy-mechanics.js` 兩套管線。
- **新版規格**：所有傷害（普攻、主動、群體、多段、濺射、反擊、追擊、追加、DOT、召喚物、敵人攻擊、友軍傷害、自身傷害、真實傷害）統一經由同一套核心傷害結算系統處理，依傷害類型與標籤套用對應規則。
- **對應問題 ID**：`KI-MAG-03`、`KI-SYS-01`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/TDD.md`、`docs/DEPENDENCIES.md`、`docs/roles/mage/skills.md`、全職業 `skills.md`
- **尚待 TDD 確認**：`TDD-001`（完整順序、倍率、乘區、防抗、取整）、`TDD-002`（傷害來源分類）、`TDD-011`（敵人 AI 統一）。

### DEC-09：暫時移除全部職業隊長技能
- **決策日期**：2026-12-20
- **涉及職業／系統**：全部 15 個職業、Event System、Economy / Map / Shop
- **舊版行為**：15 個職業皆具主動或被動隊長技（含額外戰鬥效果、地圖偵查、商店折扣、菁英金幣與特殊事件選項）。
- **新版規格**：Dungeon Abyss 2.0 暫時移除全部 15 職業之隊長技能；所有原隊長技標記為 `REMOVED — Historical Reference Only`，原碼與素材仍保留於 `archive/v1/`。**注意**：多人房間房主／隊伍管理權限與職業隊長技不同，尚未定案，不予一併移除。
- **對應問題 ID**：`KI-WAR-06`、`KI-MAG-05`（隊長技部分）、`KI-ARC-05`、`KI-ASN-03`、`KI-ASN-05`、`KI-DRU-04`（隊長技部分）、`KI-GLA-02`、`KI-STG-04`、`KI-ONM-01`、`KI-SYS-04`
- **決策狀態**：`REMOVED`
- **受影響文件**：全部 15 職業 `leader-skill.md` / `overview.md` / `skills.md`、`docs/ROLE_MANIFEST.json`、`docs/DEPENDENCIES.md`、`docs/GDD.md`、`docs/MIGRATION_SCOPE.md`
- **尚待 TDD 確認**：`TDD-013`（移除職業隊長技後特殊事件與職業依賴）。

### DEC-10：聖騎士庇護改為提高嘲諷
- **決策日期**：2026-12-20
- **涉及職業／系統**：`paladin`（聖騎士）、Aggro System、Enemy AI
- **舊版行為**：`pal_grace` 指定一名隊友，強制攔截並 100% 轉移該隊友之傷害與負面狀態至聖騎士（舊路徑附 15% 減傷，新路徑誤攔截全隊）。
- **新版規格**：移除指定隊友庇護、傷害／狀態攔截轉移與綁定之專屬減傷；相關技能改為提高聖騎士的嘲諷值或受擊目標權重，於敵人選擇攻擊目標時生效，且不等同於無條件強制攻擊。
- **對應問題 ID**：`KI-PAL-04`、`KI-SYS-01`（聖騎士庇護部分）
- **決策狀態**：方向 `CONFIRMED` / 數值與公式 `PENDING_DESIGN`
- **受影響文件**：`docs/roles/paladin/*`、`docs/roles/alchemist/interactions.md`、`docs/roles/druid/interactions.md`、`docs/DEPENDENCIES.md`、`docs/TDD.md`
- **尚待 TDD 確認**：`TDD-006`（嘲諷數值、持續期間、目標選擇公式、特殊敵人是否無視嘲諷）。

### DEC-11：敵人使用獨立的戰鬥實例 ID (`instanceId`)
- **決策日期**：2026-12-20
- **涉及職業／系統**：Enemy System、Target System、全 15 職業（特別是 `dreamweaver`、`samurai`、`onmyoji`、`archer`、`augur`、`gladiator`、`stargazer`）
- **舊版行為**：部分職業邏輯以 `currentMonster`、敵人名稱或種類 ID 識別目標（如 `dw_butterfly` 比對 `target === currentMonster`）。
- **新版規格**：所有敵人必須區分 `templateId`（種類）與戰鬥中唯一不可重用之 `instanceId`（獨立實例），各自獨立管理生命、護盾、狀態、冷卻、資源與職業標記（殘心、符咒、夢境、破綻、凶兆等）。
- **對應問題 ID**：`KI-DRM-02`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/TDD.md`、`docs/DEPENDENCIES.md`、全職業 `skills.md` 與 `verification-cases.md`
- **尚待 TDD 確認**：`TDD-004`、`TDD-005`（實例生成、召喚、移除、死亡與快照格式）。

### DEC-12：移除腐蝕（裝備效果減半）
- **決策日期**：2026-12-20
- **涉及職業／系統**：`alchemist` 及全 15 職業裝備與屬性管線
- **舊版行為**：鍊金術士普攻／舊酸液與敵人腐蝕可觸發個人或全隊裝備效果減半（`0.5x`），並伴隨多件武器免減半例外與個人腐蝕遺漏問題。
- **新版規格**：完全移除定義為「裝備效果減半」的腐蝕機制（含個人、全隊、敵方腐蝕裝備減益、腐蝕重算與免減半特例）。鍊金術士普攻移除腐蝕，改為僅保留機率中毒（因 V1 原碼無中毒參數，依規則不自行填造，標記 `PENDING_DESIGN`）。**不移除**降防、降抗、易傷（含陰陽師蝕體符 `corrode`）與中毒等不同機制之效果。
- **對應問題 ID**：`KI-ASN-04`、`KI-AUG-03`、所有裝備減半跨職業依賴
- **決策狀態**：`REMOVED`（鍊金普攻中毒參數為 `PENDING_DESIGN`）
- **受影響文件**：全部 15 職業 `equipment.md` / `skills.md`、`docs/roles/alchemist/*`、`docs/DEPENDENCIES.md`、`docs/TDD.md`
- **尚待 TDD 確認**：`TDD-010`（裝備屬性註冊）；鍊金普攻中毒機率與數值待使用者確認。

### DEC-13：統一吸血規則
- **決策日期**：2026-12-20
- **涉及職業／系統**：`mage`（`m_drain`、`m_robe`）及所有具吸血效果之技能／裝備
- **舊版行為**：`m_robe` 於 `m_drain` 未檢查目標不可指定，且不同技能對實際傷害與溢出處理不一致。
- **新版規格**：未額外說明之吸血效果一律以「**主目標實際損失的生命值 × 吸血比例**」為基礎，預設不計入次要／濺射／非主目標群傷、護盾吸收、免疫、閃避零傷與溢出傷害。
- **對應問題 ID**：`KI-MAG-04`
- **決策狀態**：`CONFIRMED`（細部多段與無效目標規則 `PENDING_DESIGN`）
- **受影響文件**：`docs/roles/mage/*`、`docs/DEPENDENCIES.md`、`docs/TDD.md`
- **尚待 TDD 確認**：`TDD-004`、`TDD-008`（不可指定／免疫／無效目標判定與多段累計方式）。

### DEC-14：武士妖刀・村雨架刀不跳過正常減傷
- **決策日期**：2026-12-20
- **涉及職業／系統**：`samurai`（武士）、Damage System、Reaction System
- **舊版行為**：`role-mechanics.js:668,673` 村雨架刀成功時設 `damage = floor(raw * 0.5)` 並因 `parry = true` 跳過 DEF 與其他減傷。
- **新版規格**：先完成正常傷害計算並套用適用之防禦、抗性與一般減傷，架刀成功後再乘以 `0.5`，最後進入統一護盾與生命結算。
- **對應問題 ID**：`KI-SAM-02`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/samurai/skills.md`、`equipment.md`、`verification-cases.md`
- **尚待 TDD 確認**：`TDD-001`、`TDD-009`（乘區順序與取整方式）。

### DEC-15：智者混亂自傷可被護盾吸收且歸類為非敵方攻擊
- **決策日期**：2026-12-20
- **涉及職業／系統**：`sage`（智者）、`samurai`、`warrior`、`gladiator`、HP System、Damage Source
- **舊版行為**：`kind: 'sage_confusion'` 被判為非 `directHit`，直接繞過 `tempHp` 護盾與 `boundary` 鎖血。
- **新版規格**：混亂自傷可被一般護盾與適用之生命保護效果吸收；同時透過傷害來源分類標記為非敵方攻擊，不得錯誤觸發武士架刀／反擊、戰士受傷疊層、角鬥士受擊鬥志等敵方攻擊專屬反應。
- **對應問題 ID**：`KI-SAG-03`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/sage/*`、`docs/roles/samurai/interactions.md`、`docs/roles/stargazer/interactions.md`、`docs/DEPENDENCIES.md`
- **尚待 TDD 確認**：`TDD-002`、`TDD-003`（傷害來源分類與生命保護優先順序）。

### DEC-16：智者方程式傷害不受卜者逆位凶兆放大
- **決策日期**：2026-12-20
- **涉及職業／系統**：`sage`（智者）、`augur`（卜者）、Damage System
- **舊版行為**：`Room.js:5496` 將 `augmentOmenDamage` 置於 `if (!options.equation)` 之外，導致凶兆放大方程傷害。
- **新版規格**：智者方程式傷害不受到卜者逆位凶兆（`reversedOmen`）放大；其餘方程式設計維持正式程式規則，不任意擴大排除範圍。
- **對應問題 ID**：`KI-SAG-04`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/sage/*`、`docs/roles/augur/*`、`docs/DEPENDENCIES.md`
- **尚待 TDD 確認**：`TDD-001`（統一傷害系統的特殊傷害標籤／修正契約）。

### DEC-17：智者暴露 (`sage_exposed`) 與織夢解離 (`dissociate`) 互斥
- **決策日期**：2026-12-20
- **涉及職業／系統**：`sage`（智者）、`dreamweaver`（織夢術士）、Status System
- **舊版行為**：`Room.js:5488` 以 `||` 合併，僅生效一次 `+10%`。
- **新版規格**：確認兩者不得同時生效、不得重複獲得易傷加成；具體覆蓋／優先／共存停用與計時規則留待 Status System 討論。
- **對應問題 ID**：`KI-SAG-05`
- **決策狀態**：互斥原則 `CONFIRMED` / 實作細節 `PENDING_DESIGN`
- **受影響文件**：`docs/roles/sage/*`、`docs/roles/dreamweaver/*`、`docs/TDD.md`
- **尚待 TDD 確認**：`TDD-007`（互斥狀態覆蓋、優先級與持續時間計算）。

### DEC-18：弓箭手移除專屬弓 (`a_bow` / `a_archangel_bow`) 閃避懲罰
- **決策日期**：2026-12-20
- **涉及職業／系統**：`archer`（弓箭手）
- **舊版行為**：`a_archangel_bow` 具 `-20%` 閃避懲罰，且 `Room.js:7478` 誤將 `a_bow` 一併計入 `-20%` 閃避懲罰。
- **新版規格**：移除 `a_bow` 與 `a_archangel_bow` 的裝備閃避懲罰；保留蹲伏（`isCrouchedThisRound`）等技能明確定義的閃避歸零限制。
- **對應問題 ID**：`KI-ARC-01`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/archer/passives.md`、`equipment.md`、`verification-cases.md`
- **尚待 TDD 確認**：無（屬裝備屬性移除）。

### DEC-19：鍊金術士友軍反噬 DOT 維持固定數值
- **決策日期**：2026-12-20
- **涉及職業／系統**：`alchemist`（鍊金術士）
- **舊版行為**：敵方 DOT 隨魔攻成長，友軍反噬 DOT 採固定數值 `8/10/5/6`（持續 `2/1/3/2` 回合）。
- **新版規格**：確認維持友軍反噬 DOT 固定傷害（中毒 8 / 2t、燃燒 10 / 1t、骨折 5 / 3t、寒冷 6 / 2t），不隨魔攻成長；敵方 DOT 維持成長公式；`alc_burette` 減半效果維持不變。
- **對應問題 ID**：`KI-ALC-02`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/alchemist/skills.md`、`passives.md`、`verification-cases.md`
- **尚待 TDD 確認**：`TDD-007`（DOT 疊加與回合結算通用規則）。

### DEC-20：聖騎士榮耀讚歌護盾減半規則確認
- **決策日期**：2026-12-20
- **涉及職業／系統**：`paladin`（聖騎士）
- **舊版行為**：當回合個人自盾不受減半；下回合團隊護盾具 40%（`pal_cuirass` 為 15%）機率減少 50%。
- **新版規格**：維持目前正式程式規則，不得將負面減半機率擴大至當回合個人護盾。
- **對應問題 ID**：`KI-PAL-03`
- **決策狀態**：`CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`）
- **受影響文件**：`docs/roles/paladin/skills.md`、`equipment.md`、`verification-cases.md`
- **尚待 TDD 確認**：`TDD-003`（護盾帳本生命週期）。

---

## 三、Phase 1A～1E 新版系統設計決策（2026-12-21 整合 — `CONFIRMED` / `NOT_IMPLEMENTED`）

> 以下決策為使用者於 Phase 1A～1E 確認之新版系統規格，已整合至 [GDD.md](GDD.md) 與 [TDD.md](TDD.md)。所有涉及未定案公式、參數、機率或跨系統矛盾之項目，分別追蹤於 [BALANCE_PENDING.md](BALANCE_PENDING.md)、[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) 與 [LOGIC_ISSUES.md](LOGIC_ISSUES.md)。

| ID | 系統領域 | 狀態 | 定案內容摘要 | 權威文件 |
|---|---|---|---|---|
| `DEC-21` | 大廳與房間 (1A) | `CONFIRMED` | 無玩家帳號／註冊／登入；大廳僅保留「創建房間」「加入房間」「角色一覽」及新版招募令，移除公開房間列表；6 位英數混合隨機房號（避開有效房間與既有冒險存檔）；1～4 人皆可開局、每人控 1 角、初期設定固定；未開局全員離線 10 分鐘自動解散；房主為純房間管理者（無職業隊長技），離線逾時依加入順序移交並支援手動移交。 | [GDD.md](GDD.md) |
| `DEC-22` | 離線與中途加入 (1A) | `CONFIRMED` | 刷新可恢復角色控制權與進度；離線 120 秒或主動放棄後可由新玩家接管；離線角色操作逾時自動普攻；死亡角色須復活後始可接管；營地或樓層切換可新增角色、營地可替換死亡角色（總數 <= 4），新角色補足通用成長、裝備由隊伍分配。（原玩家重選與替換角色資源處理為 `PENDING_DESIGN`） | [GDD.md](GDD.md), [LOGIC_ISSUES.md](LOGIC_ISSUES.md) |
| `DEC-23` | 選角與介面需求 (1A) | `CONFIRMED` | 全 15 職業開局全開放、禁止同隊重複、點選即選、準備即鎖定、白板開局無初始裝備與額外資源；非房主準備、房主開局；桌面採左側六角蜂巢職業肖像矩陣＋左下屬性與六角雷達＋中央立繪與技能檢視＋右側隊友狀態與準備／開局鈕；手機採橫向獨立版面。 | [GDD.md](GDD.md), [gui/README.md](gui/README.md) |
| `DEC-24` | 地下城探索 (1B) | `CONFIRMED` | 移除傳統 2D 地圖；每次遭遇後提供隨機 2～4 個洞穴岔路，不公開遭遇類別，僅以環境／光影／物件線索判斷；僅顯示目前樓層、隱藏探索深度與剩餘節點；票數多數決（平票由具遊戲決策權之房主或存活玩家決定）；確認後播放第一人稱行走演出（可個別加速，抵達後多人同步）。 | [GDD.md](GDD.md) |
| `DEC-25` | 冒險篇章與生成 (1B) | `CONFIRMED` | 支援多獨立冒險篇章，樓層數與遭遇長度依篇章／樓層獨立設計；混合生成模式（入層預規劃主題、必要遭遇、Boss、隱藏深度與限制，探索時逐步生成岔路並於選擇前定案，禁止刷新重抽）；達指定隱藏深度進必經 Boss；每層至少 1 次營地與 1 次商店機會；樓層間設固定安全休整區。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-26` | 遭遇、事件與休整 (1B) | `CONFIRMED` | 遭遇涵蓋一般戰、菁英戰、寶藏、隨機事件、商店、營地、特殊設施、Boss；事件支援多階段、條件選項、資源消耗、狀態變化、觸發戰鬥、跨層連鎖與旗標（共同事件多數決，個人資源消耗須本人確認）；營地休整／復活消耗休整資源；樓層間安全區提供更完整休整與免費復活（恢復部分 HP）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-27` | 商店、金幣與經濟簡化 (1B/1C) | `CONFIRMED` | 商店庫存全隊共享、個人金幣購買、購入即時同步、刷新重連不重抽；金幣可互相轉移；戰鬥金幣僅由存活角色均分；不加入飢餓／口渴／探索體力；**重鑄系統暫時移除**（取代 `TDD-012` 待定狀態）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-28` | 跨遭遇狀態與探索結算 (1B/1D.3) | `CONFIRMED` | 戰後延續剩餘 HP 與原則上全部戰鬥狀態（明確限戰鬥結束之職業效果與召喚物依正式生命週期結束）；完成非戰鬥遭遇後結算一次適用 DOT／HOT 並消耗持續時間；探索 DOT 最低保留 1 HP；行走動畫／等待／刷新／純介面操作不消耗狀態時間。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-29` | 雙軌背包與戰利品 (1C) | `CONFIRMED` | 隊伍背包固定 20 格＋個人背包（容量待定）；戰利品進入隊伍背包由玩家自由領取，不採用需求／貪婪擲骰；已歸屬個人物品由個人管理。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-30` | 固定部位裝備系統 (1C) | `CONFIRMED` | 採固定武器／防具／飾品等部位；**專屬裝備與通用裝備共用裝備欄位**（不再預設獨立專屬欄位）；普通裝隨機詞條、特殊裝固定數值與效果；專屬裝備掉落池涵蓋全 15 職業；稀有度分普通／精良／稀有／史詩／傳說；戰鬥中可換裝（消耗相當於標準主動技能之 AP，每次 1 部位）。 | [GDD.md](GDD.md), [TDD.md](TDD.md), [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) |
| `DEC-31` | 局內經驗值與等級成長 (1C/1D.6) | `CONFIRMED` | 採局內 EXP 與等級系統搭配裝備構築，保留職業原專屬資源；戰鬥 EXP 僅存活角色取得；依固定職業成長比例提升屬性，SPD 預設不隨等級成長，升級增加等量最大生命差額；無帳號綁定之跨冒險永久成長。 | [GDD.md](GDD.md), [BALANCE_PENDING.md](BALANCE_PENDING.md) |
| `DEC-32` | 速度制 CTB 與雙軌回合 (1D.1/1D.3) | `CONFIRMED` | 採虛擬獨立行動時間軸（CTB）＋新增 `SPD` 屬性，玩家思考與動畫不消耗虛擬時間，速度變化保留已累積相對進度；採「全局回合 Global Round ＋ 個人回合 Personal Turn」雙軌模型（原未特別說明之回合優先採全局回合再逐技能稽核）；僅當前行動角色須確認指令，在線不限時，其他玩家可預規劃與即時檢視。 | [TDD.md](TDD.md), [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) |
| `DEC-33` | AP 行動點數系統 (1D.1/1D.3) | `CONFIRMED` | 採 AP 系統，不提供通用防禦行動；普攻 1 AP（每個人回合最多 1 次）；主動技能 AP 依技能獨立設定（通常高於普攻，同技預設每個人回合限 1 次）；使用消耗品與戰中換裝消耗相當於標準主動技能之 AP；AP 預設不跨個人回合累積；AP 不取代職業專屬資源。 | [TDD.md](TDD.md), [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) |
| `DEC-34` | 統一傷害分類與結算進階契約 (1D.2) | `CONFIRMED` | 正式傷害類型為物理／魔法／真實，與傷害來源（普攻／主動／追擊／反擊／反傷／DOT／自傷／環境等）分離管理；生命消耗屬獨立資源支付（不受護盾與減傷影響）；防禦採固定扣除 DEF 再算適用抗性；真傷無視防抗但可被適用護盾吸收；多段預設逐段獨立暴擊；基礎命中預設成立並由閃避／修正判定；保留中間精度於明確邊界取整。 | [TDD.md](TDD.md), [BALANCE_PENDING.md](BALANCE_PENDING.md) |
| `DEC-35` | 護盾池帳本、治療管線與生命保護 (1D.2) | `CONFIRMED` | 同類型護盾合併為護盾池並保留各來源獨立明細（剩餘量、持續時間與解除／觸發條件），專用盾優先吸收，其次依到期時間與建立順序；所有治療走統一管線，溢出預設捨棄（明文效果可轉盾），一般治療不可復活；吸血受受治療修正與禁療影響；生命保護獨立於一般護盾。 | [TDD.md](TDD.md) |
| `DEC-36` | 狀態契約、互斥群組與死亡清除 (1D.3) | `CONFIRMED` | DOT／HOT 採全局回合計時；狀態互斥採通用互斥群組（可各自定義覆蓋規則）；死亡時清除死亡角色身上全部狀態；職業專屬資源、永久能力變化與事件資料不得未分類一律視為狀態。 | [TDD.md](TDD.md), [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) |
| `DEC-37` | 戰鬥事件反應架構與循環防護 (1D.4) | `CONFIRMED` | 採 Action / Effect / Event / Reaction 分離架構；追擊預設於主動行動後執行（特殊可逐段），追擊／反擊預設 0 AP；允許有限次追擊／反擊連鎖；反傷不可暴擊／閃避且不觸發反應；實作四層循環防護（來源限制、根行動／鏈追蹤、個別次數上限、核心硬性安全上限）；死亡後依效果分類決定反應存續。 | [TDD.md](TDD.md) |
| `DEC-38` | 召喚物獨立 CTB 與生命週期 (1D.4) | `CONFIRMED` | 召喚物具獨立唯一 `instanceId`、獨立 CTB、全自動行動、自有仇恨、不占玩家名額；是否可受敵擊依自身規格；戰鬥結束或主人死亡時全部消失。 | [TDD.md](TDD.md), [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) |
| `DEC-39` | 敵人 AI、仇恨、預告與難度縮放 (1D.5) | `CONFIRMED` | 敵人獨立實例共用核心結算與 CTB／AP；普怪權重決策、菁英固定獨立設計（無隨機詞綴）、Boss 具獨立機制與多條件階段切換（預設不鎖血、非全免控）；每敵獨立仇恨表（全局回合比例衰減）＋仇恨／嘲諷／戰術加權隨機選標；部分公開行動預告；依隊伍人數以威脅預算＋人工組合調整難度，入戰鎖定（含單人可通關性）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-40` | 死亡、復活、撤退與精簡結算 (1D.6) | `CONFIRMED` | HP 歸零直接死亡（無瀕死階段），清除狀態但不扣裝備等級，死亡不取金幣／EXP；死亡房主保留房間管理權，遊戲決策權移交存活玩家；復活後 CTB 從 0 累積、不任意重置冷卻；全滅或敵我同歸於盡（一般戰）判敗；普戰可逃跑，全隊撤退須投票並正式結束冒險；最終結算僅顯示勝敗與本場獎勵（無 MVP／排行榜）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-41` | 獨立劇情與演出系統 (1E) | `CONFIRMED` | 獨立演出腳本與通用播放器，與核心邏輯完全分離；多人僅於重要決策與階段切換同步；對話僅提供播放速度設定；房主可跳過純敘事但不得略過遊戲決策；斷線恢復至最近有效同步點與已提交結果。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-42` | 雲端即時版本化內容與管理控制台 (1E) | `CONFIRMED` | 區分核心機制、可調內容資料、文本、素材與冒險狀態（技能說明數值動態帶入）；管理員修改成功即自動建立新內容版本並立即對新冒險生效（無手動草稿發布流程），已進行冒險鎖定起始版本並保留舊版引用；獨立管理控制台需管理者驗證且禁止執行任意程式碼或覆寫核心戰鬥規則。 | [TDD.md](TDD.md) |
| `DEC-43` | 房號存檔、事件恢復與一致性 (1E) | `CONFIRMED` | 存檔跟隨房號與冒險實例，最後有效進度後保存 7 天到期自動刪除；採「有效狀態 Snapshot ＋ 戰鬥必要 Event Log」架構（戰中不持續寫完整快照、戰後寫完整進度、崩潰可由起始狀態＋事件紀錄重現）；嚴防重複結算、刷新重抽與多重控制權，匿名控制憑證設計待 TDD 定案。 | [TDD.md](TDD.md) |

---

## 四、尚待討論事項（Phase 1F+ 待決議）

- **個別職業與系統待確認邏輯**（`PENDING_DESIGN`）：詳見 [LOGIC_ISSUES.md](LOGIC_ISSUES.md)（含 `LI-01` ～ `LI-07` 及 Phase 1F 新增項目）。
- **跨系統與 15 職業設計矛盾**（`DESIGN_CONFLICT`）：詳見 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) 與 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)。
- **待定數值、公式與平衡參數**（`BALANCE_PENDING`）：詳見 [BALANCE_PENDING.md](BALANCE_PENDING.md)（共 9 批次依賴討論順序）。
- **核心引擎技術設計與技術棧選型**（`PENDING_DESIGN`）：詳見 [TDD.md](TDD.md)（`TDD-001` ～ `TDD-020`）。
- **素材整理**（`PENDING_DESIGN`）：詳見 [MISSING_ASSETS.md](MISSING_ASSETS.md)。

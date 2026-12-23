# Dungeon Abyss 2.0 — 架構與設計決策紀錄 (`DECISIONS.md`)

> **狀態定義**：`CONFIRMED`（使用者已確認設計，不等於已實作）、`TECHNICAL_CONFIRMED`（不影響可觀察遊戲規則、依既有規格由工程規劃自主確認之技術契約，不等於已實作）、`PENDING_DESIGN`（待討論）、`PENDING_USER_CONFIRMATION`（已整理方案，待使用者拍板）、`REMOVED`（新版明確移除，原碼與素材仍保留於 `archive/v1/`）、`HISTORICAL_REFERENCE`（歷史參考）、`NOT_APPLICABLE`（不再適用）、`NOT_IMPLEMENTED`（規格已確認但尚未實作）。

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
| `DEC-35` | 護盾池帳本、治療管線與生命保護 (1D.2) | `CONFIRMED`（**溢出轉盾條文已被 `DEC-47` 覆寫移除**） | 同類型護盾合併為護盾池並保留各來源獨立明細（剩餘量、持續時間與解除／觸發條件），專用盾優先吸收，其次依到期時間與建立順序；所有治療走統一管線，一般治療不可復活；吸血受受治療修正與禁療影響；生命保護獨立於一般護盾。（註：原「明文效果可將超量治療轉盾」條文已由 `DEC-47` 正式移除） | [TDD.md](TDD.md) |
| `DEC-36` | 狀態契約、互斥群組與死亡清除 (1D.3) | `CONFIRMED` | DOT／HOT 採全局回合計時；狀態互斥採通用互斥群組（可各自定義覆蓋規則）；死亡時清除死亡角色身上全部狀態；職業專屬資源、永久能力變化與事件資料不得未分類一律視為狀態。 | [TDD.md](TDD.md), [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md) |
| `DEC-37` | 戰鬥事件反應架構與循環防護 (1D.4) | `CONFIRMED` | 採 Action / Effect / Event / Reaction 分離架構；追擊預設於主動行動後執行（特殊可逐段），追擊／反擊預設 0 AP；允許有限次追擊／反擊連鎖；反傷不可暴擊／閃避且不觸發反應；實作四層循環防護（來源限制、根行動／鏈追蹤、個別次數上限、核心硬性安全上限）；死亡後依效果分類決定反應存續。 | [TDD.md](TDD.md) |
| `DEC-38` | 召喚物獨立 CTB 與生命週期 (1D.4) | `CONFIRMED` | 召喚物具獨立唯一 `instanceId`、獨立 CTB、全自動行動、自有仇恨、不占玩家名額；是否可受敵擊依自身規格；戰鬥結束或主人死亡時全部消失。 | [TDD.md](TDD.md), [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md) |
| `DEC-39` | 敵人 AI、仇恨、預告與難度縮放 (1D.5) | `CONFIRMED` | 敵人獨立實例共用核心結算與 CTB／AP；普怪權重決策、菁英固定獨立設計（無隨機詞綴）、Boss 具獨立機制與多條件階段切換（預設不鎖血、非全免控）；每敵獨立仇恨表（全局回合比例衰減）＋仇恨／嘲諷／戰術加權隨機選標；部分公開行動預告；依隊伍人數以威脅預算＋人工組合調整難度，入戰鎖定（含單人可通關性）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-40` | 死亡、復活、撤退與精簡結算 (1D.6) | `CONFIRMED` | HP 歸零直接死亡（無瀕死階段），清除狀態但不扣裝備等級，死亡不取金幣／EXP；死亡房主保留房間管理權，遊戲決策權移交存活玩家；復活後 CTB 從 0 累積、不任意重置冷卻；全滅或敵我同歸於盡（一般戰）判敗；普戰可逃跑，全隊撤退須投票並正式結束冒險；最終結算僅顯示勝敗與本場獎勵（無 MVP／排行榜）。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-41` | 獨立劇情與演出系統 (1E) | `CONFIRMED` | 獨立演出腳本與通用播放器，與核心邏輯完全分離；多人僅於重要決策與階段切換同步；對話僅提供播放速度設定；房主可跳過純敘事但不得略過遊戲決策；斷線恢復至最近有效同步點與已提交結果。 | [GDD.md](GDD.md), [TDD.md](TDD.md) |
| `DEC-42` | 雲端即時版本化內容與管理控制台 (1E) | `CONFIRMED` | 區分核心機制、可調內容資料、文本、素材與冒險狀態（技能說明數值動態帶入）；管理員修改成功即自動建立新內容版本並立即對新冒險生效（無手動草稿發布流程），已進行冒險鎖定起始版本並保留舊版引用；獨立管理控制台需管理者驗證且禁止執行任意程式碼或覆寫核心戰鬥規則。 | [TDD.md](TDD.md) |
| `DEC-43` | 房號存檔、事件恢復與一致性 (1E) | `CONFIRMED` | 存檔跟隨房號與冒險實例，最後有效進度後保存 7 天到期自動刪除；採「有效狀態 Snapshot ＋ 戰鬥必要 Event Log」架構（戰中不持續寫完整快照、戰後寫完整進度、崩潰可由起始狀態＋事件紀錄重現）；嚴防重複結算、刷新重抽與多重控制權，匿名控制憑證設計待 TDD 定案。 | [TDD.md](TDD.md) |

---

## 四、Phase 1F.1 核心戰鬥決策與第一批五職業設計封存（2026-12-23 定案 — `CONFIRMED` / `NOT_IMPLEMENTED`）

> 以下決策依序接續 `DEC-43`，記錄 Phase 1F.1 已由使用者確認的核心戰鬥系統規則與第一批五個職業（刺客、角鬥士、武士、吟遊詩人、觀星者）新版設計。所有決策之設計狀態皆為 `CONFIRMED`（實作狀態：`NOT_IMPLEMENTED`），數值平衡與實戰驗證標記為 `PENDING_VALIDATION`，未確認邊界維持 `PENDING_DESIGN`。

### DEC-44：移除舊版通用雙爆系統
- **涉及系統**：Damage System、全 15 職業、刺客 (`assassin`)
- **原規格**：V1 具通用暴擊率／暴擊傷害機制（如刺客 50% 暴擊、`s_blade` +30% 暴擊、暴擊獲得匿蹤、暴擊重置冷卻）；Phase 1D.2 保留多段逐段獨立暴擊描述。
- **新規格**：正式移除舊版雙爆系統作為通用角色數值與原有暴擊連動構築機制；個別職業仍可具備明確定義的機率傷害強化（例如武士一刀兩斷武魂爆發），不等同恢復通用雙爆。既有 TDD 通用暴擊與敵方暴擊定義標記需同步重新確認，不自行擴大移除範圍或重建新暴擊公式。
- **決策原因**：簡化通用數值乘區，避免暴擊與高頻 CTB 行動疊加造成輸出波動過大，並讓各職業機制更具辨識度。
- **設計狀態**：`CONFIRMED`（TDD 殘留暴擊條文同步審查為 `PENDING_DESIGN`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`TDD-001`、`BAL-13`、T-01

### DEC-45：速度制 CTB 虛擬時間軸、AP 延遲公式與雙軌回合規範
- **涉及系統**：CTB / SPD / Dual-Track Round System (`TDD-014`, `TDD-007`)
- **原規格**：V1 採全隊同步選技與 Priority (`-1`～`8`) 排序；Phase 1D.1 確立 CTB 與雙軌回合方向但未定基準單位與公式。
- **新規格**：
  - 新增 `SPD`（不隨等級成長，主要透過裝備／特殊效果少量調整；上下限待模擬確認）。標準 `SPD = 100`，每 `100` 單位虛擬時間為一個全局回合。
  - 完整行動週期 `T = 10000 / SPD`；AP 比例行動延遲 `Delay = (10000 / SPD) × (本次消耗 AP / 3)`。
  - 行動完成後重排 CTB、每次行動機會重新決策、變速保留相對進度；同刻行動先比有效 `SPD`、再採可重現固定順序；全局結算點與行動重合時先結算全局效果；敵人開場完全依 CTB，明文開場優先技能不得附帶免費 AP。
  - 嚴格區分六大概念：一次主動行動、正常個人回合、額外行動、額外完整個人回合、全局回合、被動反應／觸發鏈。一般 BUFF／DEBUFF 以完整全局虛擬時間計算（自施加起算）；DOT／HOT 於固定全局結算點觸發；硬控制消耗目標指定次數個人回合且技能冷卻照常推進。
- **決策原因**：確立可精確計算且不因高／低速產生不公平狀態偷跑或重複刷新資源的時間軸契約。
- **設計狀態**：`CONFIRMED`（SPD 上下限 `PENDING_VALIDATION`；同刻固定序與多開場優先排序 `PENDING_DESIGN`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`BAL-01`～`BAL-04`、`BAL-07`、`DC-01`、T-02

### DEC-46：統一基礎 AP = 3 與個人回合冷卻規則
- **涉及系統**：AP & Cooldown System (`TDD-014`)
- **原規格**：Phase 1D.1 確立 AP 方向但未定基礎 AP 上限與冷卻計時軌。
- **新規格**：全角色基礎 `AP = 3`；普攻 `1 AP`（每個人回合預設限 1 次）、主動技能多為 `2` 或 `3 AP`（同技預設限 1 次）、道具與換裝等同標準主動技能 AP（通用數值待定）；AP 不跨個人回合累積（特殊效果除外）。一般技能冷卻以個人回合為基礎、於個人回合初扣除，額外行動與額外完整個人回合預設不額外推進冷卻；冷卻歸零不等於刷新 AP、提供額外行動、刷新同回合使用次數、重置職業資源或場次限定次數。
- **決策原因**：統一行動資源與冷卻邊界，杜絕高速或冷卻操控（如觀星者 `sg_clock`）引發同回合無限連發。
- **設計狀態**：`CONFIRMED`（道具／換裝通用 AP 數值 `PENDING_DESIGN`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`BAL-05`、`BAL-06`、`BAL-19`、`DC-02`、T-02

### DEC-47：全面移除超量治療轉盾機制（覆寫 `DEC-35` 舊條文）
- **涉及系統**：Heal & Shield System (`TDD-003`)、吟遊詩人 (`bard`)、全體治療技能
- **原規格**：V1 `applyHealWithOverheal` 與 Phase 1D.2（`DEC-35`）允許明文指定之技能／裝備將溢出治療轉為護盾。
- **新規格**：V2 **完全移除超量治療自動轉換護盾機制**；治療最多回復至 `maxHp`，溢出直接捨棄，不保留吟遊詩人或專屬裝備例外。明確定義的獨立護盾技能、角鬥士治療轉鼓舞、卜者治療優先清償命債皆不屬超量治療，正常保留。
- **決策原因**：V1 超量轉盾係補償固定敵我回合制的治療時機限制；V2 採速度制 CTB 後玩家可依戰況選擇治療時機，不再需要此補償。
- **設計狀態**：`CONFIRMED`
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`DC-06`、T-03、吟遊詩人續航模擬（`PENDING_VALIDATION`）

### DEC-48：刺客 (`assassin`) 新版核心機制、技能與專屬裝備定案
- **涉及系統**：`assassin`、CTB / Extra Action / Equipment (`LI-03` 解決)
- **原規格**：V1 50% 暴擊、暴擊獲匿蹤、暴擊重置 `s_stab`、隱身免傷與隊友觸發 `follow_up`；`s_boots` 無實作（`LI-03`）。
- **新規格**：
  - 基礎：`HP 50 / ATK 16 / DEF 0 / SPD 115～125`（模擬建議 `120`）`/ AP 3`。
  - 匿蹤上限 `5` 層；普攻 `25%`／一技 `50%` 獲 1 層；持匿蹤受適用攻消耗 1 層免傷；持匿蹤有 `25%` 機率獲額外行動（不耗匿蹤），每次觸發額外行動後，下次額外行動／普攻匿蹤／一技匿蹤機率各降 `10%`（最低 `0%`），下次正常行動刷新；一般連鎖最多 3 次。移除暴擊獲匿蹤、暴擊重置冷卻與隊友觸發追擊。
  - 技能：普攻 `1 AP / CD 0 / 2+0.5P`；`s_stab` `2 AP / 條件 CD 2（成功獲匿蹤才進 CD）/ 4+P`；`s_smoke` `3 AP / CD 2 / 耗全部匿蹤 / 12+0.5P+N*(8+0.25P)`。
  - 專屬裝：`s_blade`（`ATK -5`，中毒機率 25% 起每適用攻 +25% 達 100% 重計，中毒固定 5/全局回合、3 全局回合、不疊加）；`s_armor`（`ATK +5`，移除 HP 懲罰與暴擊，每兩次正常主動攻第二次必得匿蹤取代機率判定，跨個人回合不跨戰）；`s_boots`（`SPD +5`，完成第 3 次額外行動後獨立 5% 獲第 4 次，上限 4 次，解決 `LI-03`）。
- **決策原因**：配合移除雙爆（`DEC-44`）與 CTB 結構衝突（`DC-08`），重構為高頻連擊與匿蹤資源爆發職業，並補齊 `s_boots` 規格。
- **設計狀態**：`CONFIRMED`（多項邊界如 `s_smoke` 最低層數、輕甲 +25% 去留等維持 `PENDING_DESIGN` / `PENDING_VALIDATION`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`LI-03`（已解決）、`DC-08`（刺客部分已解決）、`docs/roles/assassin/verification-cases.md`

### DEC-49：角鬥士 (`gladiator`) 新版核心機制、獨立 CTB 角鬥場與專屬裝備定案
- **涉及系統**：`gladiator`、CTB Sub-Battle / Aggro / HP-Shield
- **原規格**：鼓舞上限 +40、`g_arena` CD 2 且無視防抗、`g_strike` 線性鬥志倍率、`g_judgment` `15+P+1.5/2.0C`、凱旋 `200N/(N+5.6)%`、`g_cuirass` HP +35。
- **新規格**：
  - 基礎：`HP 85 / ATK 12 / DEF 5 / SPD 100 / AP 3`。
  - 鼓舞保留盾 ÷2、療 ÷4，總物理攻擊上限調為 `+20`（治轉 2 全局回合、盾繼承原時長、獨立來源計時）；維持一般負面全面免疫（含減速與一般行動延遲）。鬥志無總上限但採遞減公式（主動攻 +1、每全局回合首受敵攻 +1、邀戰回擊 +1，多段不重複計）。
  - 技能：普攻 `1 AP / CD 0 / 4+0.5P`；`g_sacrifice` `2 AP / CD 0 / 3+P`（+50% 權重至敵下次個人回合結束）；`g_arena` `3 AP / CD 3`（下個正常個人回合進場，進場前目標失效取消並返還 CD，AP 返還待確認）。
  - 死亡角鬥場：獨立 CTB 子戰鬥，場外全體暫停（保持 CTB/AP/計時）；場內雙方保留原進度與剩餘 AP 各完成 1 個人回合，DEF 與抗性正常生效、一般減傷失效、一般護盾暫停退場恢復；保留 `bloodsong` 特殊血池。血殺重擊 `2 AP / CD 0 / 8+1.25P+(4+0.15P)*12N/(N+6)`；浴血裁決 `3 AP / CD 0 / 12+P+1.25C`；凱旋存活離場即觸發，消耗鬥志賦予隊友 `50N/(N+6)%` 增傷 2 完整全局回合（不疊加取高）。
  - 專屬裝：`g_xiphos` 保留原版；`g_cuirass` `HP +20`、鼓舞倍率 ×1.5（上限仍 +20）；`g_cingulum` `ATK +4`、浴血裁決改 `1.5C`。
- **決策原因**：解決 `DC-08` 角鬥場在 CTB 的隔離與時間同步問題，並以遞減公式控制長戰極端膨脹。
- **設計狀態**：`CONFIRMED`（目標失效 AP 返還、無血池施放裁決等邊界維持 `PENDING_DESIGN` / `PENDING_VALIDATION`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`DC-08`（角鬥場部分已解決）、`docs/roles/gladiator/verification-cases.md`

### DEC-50：武士 (`samurai`) 新版核心機制、獨立招架與專屬裝備定案
- **涉及系統**：`samurai`、Damage System (`DC-03`)、Equipment Mutex (`DC-04`)
- **原規格**：每回合首次受敵攻判定狂刀並整回合免傷、`sa_tsubame` 固定扣 DEF 衝突、`sa_oboro` +10% 可疊加、村雨停用羽織但允許共裝。
- **新規格**：
  - 基礎：`HP 80 / ATK 13 / DEF 6 / SPD 100 / AP 3`。
  - 殘心每敵上限 8、武魂無上限、死亡轉移與 `instanceId` 保留；同個人回合普攻與一技各可得 1 層；每全局回合首次成功招架額外 +1 層。
  - 狂刀改為每次敵方主動攻擊獨立判定（一般 `40%`、無魂 `sa_cut` 強化下次為 `70%`），多段主動技僅判 1 次；成功次數無上限；一般成功完全免傷；每全局回合末統一對全體敵人反擊 `2+0.5P+0.25DEF+K`。
  - 技能：普攻 `1 AP / CD 0 / 3+0.5P`；`sa_cut` `2 AP / CD 1 / 2+P`（主目標完整、其餘 50%，武魂爆發 `min(70%, 30%+5%N)` 雙倍傷）；`sa_tsubame` `3 AP / CD 0`（至少 4 武魂、段數快照無上限、全體存活敵、每段扣敵 50% DEF 並保留 V1 物抗穿透，完成後清殘心；公式嚴格依 V1 `role-mechanics.js:904` 核對並保留加算 vs 簡寫差異紀錄）。
  - 專屬裝：`sa_oboro` 主動傷 `+15%`（不疊加、不加成一般被動反擊）；`sa_haori` `HP +20`、每全局回合首招架額外低殘心 +1、反擊固定 `5`；`sa_murasame` 保留原版與 `DEC-14`（正常防抗減傷後再 ×0.5、反擊 `20+2K`、每失 1% 血主動傷 +0.25%）；**村雨與羽織由裝備規則直接互斥阻止共裝**。
- **決策原因**：適配 CTB 多敵行動頻率、以逐段扣 50% DEF 緩解 `DC-03` 燕返扣防衝擊，並以規則互斥取代停用例外。
- **設計狀態**：`CONFIRMED`（多段共用招架細節與燕返公式核對紀錄為 `PENDING_DESIGN` / `PENDING_VALIDATION`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`DC-03`（武士部分已定方向）、`DC-04`（互斥部分）、`docs/roles/samurai/verification-cases.md`

### DEC-51：吟遊詩人 (`bard`) 新版核心機制、狂熱協奏重製與專屬裝備定案
- **涉及系統**：`bard`、CTB Action Advance、Equipment Slot CD Inheritance (`DC-14`/`LI-11` 解決)
- **原規格**：無開場優先、`b_heal` 超量轉盾、`b_buff` 全隊 1.5x 增傷、`b_revive` 雙方暈眩、`b_violin` 魔攻 +10、`b_frenzy` 公式存在 `DC-14` 文件矛盾。
- **新規格**：
  - 基礎：`HP 70 / ATK 9 / DEF 4 / SPD 100 / AP 3`；被動「開場優先」（每場戰初優先正常行動、正常耗 AP、行動後回正常 CTB，不因復活／換裝／冷卻重置重觸；裝備 `b_violin` 移除）。
  - 技能：普攻 `1 AP / CD 0 / 1+M`；`b_heal` `3 AP / CD 1`（80% 正常群療 `1+0.25H` + 單體 `0.3H`，20% 走音群療 `0.1H` 無額外治療，超量捨棄）；`b_buff` `2 AP / CD 3`（移除全隊百分比增傷，改將其餘存活隊友（不含自身與召喚物）下一次既有行動提前至 CTB 最前方、依當前有效 SPD 由高至低排序，不刷新 AP 與個人回合，取消原定時點，該次提前行動與衍生額外行動／追擊均繼承物／魔攻 `+5`，觸發鏈結束清除、不疊加，允許觀星者縮短／重置其 CD）；`b_revive` `3 AP / 每場最多 1 次`（復活恢復 35% maxHp、僅詩人跳過下個個人回合、目標不再暈眩且 CTB 歸零起跑，不受冷卻重置刷新場次）。
  - 專屬裝：`b_harp`（`b_heal` +10%、走音降至 10%、不疊加、無轉盾）；`b_robe`（`HP +10`、每全局回合結算點治療血量比例最低存活隊友含自身 `5% H`、0 AP、不疊加、無轉盾）；`b_violin`（魔攻 `+5`、移除開場優先、保留 `b_revive`、替換為 `b_nocturne` `2 AP / CD 1 / 6+M / 30% 催眠跳下個個人回合` 與 `b_frenzy` `3 AP / CD 3 / 7+2M` 施放完後全隊增傷 `+30%` 1 全局回合、獨立記錄 10% maxHp 生命代價於增益結束時支付，最低 1 HP，不受護盾減傷匿蹤影響且不可取消）。`b_harp` 與 `b_violin` 共武器位互斥，允許戰中切換且主動技 CD 依欄位繼承。
- **決策原因**：全面配合移除超量轉盾（`DEC-47`）、消除雙暈懲罰（`DC-08`）、解決 `DC-14`/`LI-11` 公式矛盾，並賦予 CTB 獨有的拉條輔助特色。
- **設計狀態**：`CONFIRMED`（重複施放狂亂反噬到期時間邊界維持 `PENDING_DESIGN`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`DC-06`、`DC-08`（詩人復活部分已解決）、`DC-14`/`LI-11`（已解決）、`docs/roles/bard/verification-cases.md`

### DEC-52：觀星者 (`stargazer`) 新版核心機制、時計重塑即時結算與專屬裝備定案
- **涉及系統**：`stargazer`、Cooldown Control、Life Protection、Engine Hit-Count Tracking
- **原規格**：`sg_clock` 延至統一冷卻後結算、`galaxy` +100%/150% ATK_base、`blackhole` 1.0M、`boundary` 永久鎖血未明禁跨戰、`sg_cloak` 掃描演出佇列造成 `10+N`。
- **新規格**：
  - 基礎：`HP 70 / ATK 11 / DEF 2 / SPD 90 / AP 3`（無開場優先）。
  - 技能：普攻 `1 AP / CD 0 / 1+0.8M`；`sg_observe` `2 AP / CD 1`（星座 60% `5+1.5M`；星球 10% `3+2M` + 10% 暈眩跳下個個人回合；星系 10% 全隊 `ATK_base + min(10, round(0.5A))` 1 全局回合不疊加且防自我遞迴；黑洞 10% `1.5M` 真傷 + 全隊 5 真傷；宇宙邊界 10% 選 1 名無邊界最低血存活隊友予單次致死鎖 1 HP、不可疊加、戰後清除）；`sg_clock` `3 AP / CD 2` 施放即結算（70% CD-1 / 10% CD 歸零 / 10% 過載躍遷 `round(1+0.35M)` 均分於多段與群傷並維持中間精度、1 全局回合且冷卻中技能 CD+1 / 10% 無效果；可干涉自身 1 技、**禁干涉自身 2 技**，允許完整干涉 `b_buff`，且冷卻變動不得刷新 AP／同回合次數／CTB／場次上限／資源／生命代價／智者階段）。
  - 專屬裝：`sg_cloak`（星塵回響：每全局回合結算一次，對有效受擊段數最高之菁英／Boss 造成 `10 + 25N/(N+10)` 魔法傷害，引擎直接統計段數排除 DOT／反傷／自身，禁從演出推算）；`sg_watch`（保留 50/25/25/0 機率不加其他屬性）；`sg_eye`（移除星座，其餘四天體各 25% 強化：星球 `2+3M` + 30% 暈；星系 `min(15, round(0.75A))`；黑洞 `2.5M` 真傷不傷隊友；宇宙邊界 2 名無邊界最低血存活隊友、不足不重複）。
- **決策原因**：解決 `DC-01`/`DC-05` 中 `sg_clock` 延遲結算、自重置循環、`boundary` 跨戰鎖血與 `sg_cloak` 依賴演出佇列的架構缺陷，並以遞減上限防止星塵回響與多段技能失控。
- **設計狀態**：`CONFIRMED`（`sg_cloak` 零傷／全盾／N=0／並列與死亡邊界、`boundary` 排序維持 `PENDING_DESIGN` / `PENDING_VALIDATION`）
- **實作狀態**：`NOT_IMPLEMENTED`
- **對應待驗收項目**：`DC-01`/`DC-05`（觀星者部分已解決）、`docs/roles/stargazer/verification-cases.md`

---

## 五、Phase 1F.2 第二批十職業新版設計定案（2026-12-24 整合 — `CONFIRMED` / `NOT_IMPLEMENTED`）

> 以下決策依序接續 `DEC-52`，記錄 Phase 1F.2 由使用者確認的其餘十個職業（織夢術士、煉金術士、德魯伊、戰士、聖騎士、法師、弓箭手、智者、卜者、陰陽師）新版設計；前五職業完整保留 `DEC-48`～`DEC-52`。至此 **15 / 15 職業主要設計全數整合完成**（實作狀態均為 `NOT_IMPLEMENTED`，數值平衡皆為 `PENDING_VALIDATION`，跨職細部邊界維持 `PENDING_DESIGN`）。

### DEC-53：織夢術士 (`dreamweaver`) 新版核心機制、完整全局夢境與專屬裝備定案
- **涉及系統**：`dreamweaver`、CTB Opening Priority / Dream Conversion / Proportional HP Scaling (`DEC-11`, `DEC-17`)
- **新規格**：
  - 基礎：`HP 75 / ATK 10 / DEF 3 / SPD 80 / AP 3`；保留吟遊詩人式開場行動提前（無免費 AP、不可重觸），後續回歸正常 CTB。
  - 普攻 `1 AP / CD 0 / round(4+0.6M)`，`50%` 等機率附加四混淆（鏡像、解離 `+10%` 非方程易傷與智者 `sage_exposed` 互斥、惡夢衰弱 `maxHp`/`hp ×0.9`、狂亂敵 `ATK +10%`）。
  - `dw_butterfly` `2 AP / CD 3`：完整保留 V1 60% 美夢 / 40% 惡夢轉換（單次施放骰一次不逐段重骰、治療依轉換前原傷、惡夢真傷可被盾吸、命中／閃避／匿蹤先判、排除反傷／環境／生命支付）。
  - `dw_false_dream` `2 AP / CD 4`：完整保留 V1 每 5 層區間起點／終點與存活人數 `±3`（最低 1）之比例縮放公式，新虛假覆蓋既有同類；全部夢境與混淆持續完整 `2` 全局回合（`200` 虛擬時間，同名刷新、不同獨立計時）。
  - 專屬裝：`dw_spindle`（魔攻 `+3`、混淆 `75%`）；`dw_loom`（全隊 `maxHp +20` 不疊加、惡夢實損療該受傷存活隊友自身 `5% maxHp` 每人每全局回合上限 `15%`、無超量轉盾、換裝不免費治療）；`dw_history`（夢境／混淆 `+1` 完整全局回合）。
- **設計狀態**：`CONFIRMED`（與武士招架優先序、多開場優先排序維持 `PENDING_DESIGN`）｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-54：煉金術士 (`alchemist`) 新版獨立快照 DOT、負面轉增益與專屬裝備定案
- **涉及系統**：`alchemist`、Multi-Instance DOT / General Buff System (`DEC-12`, `DEC-19`；**解決 `LI-01`, `ALC-04`**)
- **新規格**：
  - 基礎：`HP 70 / ATK 10 / DEF 3 / SPD 95 / AP 3`（無開場提前）。
  - 普攻 `1 AP / CD 0 / round(5+0.5M)` 純魔傷，移除 DOT 與腐蝕（解決 `LI-01`）；普攻與一技各 `15%` 產 1 瓶補血藥（單次行動上限 1 瓶）。
  - `alc_flask` `2 AP / CD 0`：主目標 `round(5+M)`、其他存活敵 `50%` 基礎傷與獨立 `50%` 同類 DOT（各自判效抗）；四種 DOT 等機率（中毒 `round(3+0.5M)`×2/友8、燃燒 `round(5+0.5M)`×1/友10、骨折 `round(2+0.3M)`×3/友5、寒冷 `round(3+0.3M)`×2/友6）；保留 40% 全隊反噬（角鬥士免疫、跨戰保留剩餘次數）；各實例獨立快照、獨立計時、無層數上限、不刷新舊實例、固定全局結算點敵我統一觸發。
  - `alc_fate` `3 AP / CD 2`：全面重製為負面轉化（無治療、無成敗擲骰）；有可清除負面者全清並隨機得 1 種通用增益（6 類：攻+5%、防+3、速+5%、抗+5pp、治+10%、效抗+5pp，每類上限 5 層、2 完整全局回合），層數＝清除之不同負面種類數（同種多實例算 1 種）；無負面者隨機移除 1 層通用增益；排除職業專屬資源／BUFF、不可清除狀態、護盾、裝備被動。
  - 專屬裝：`alc_flask`（賢者燒瓶：魔攻 `+5`、敵 DOT `round(×0.75)` 且次數 `+1`，不影響友軍反噬）；`alc_robe`（防護生化袍：`HP +20`、友軍 DOT `floor(×0.5)`）；`alc_burette`（精密滴管：成功轉化時同種增益 `+1` 層，受 5 層上限）。
- **設計狀態**：`CONFIRMED`｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-55：德魯伊 (`druid`) 新版形態相對速度、獨立 CTB 召喚物與專屬裝備定案
- **涉及系統**：`druid`、Transform / Independent CTB Summons (`DEC-38`；**解決 `DC-07`**)
- **新規格**：
  - 基礎：`HP 85 / ATK 10 / DEF 6 / SPD 100 / AP 3`（無開場提前）；普攻 `1 AP / CD 0`。
  - 形態相對基礎 SPD 修正（不覆蓋其他速度效果）：人形 `100`（`round(5+0.5P)`）、狼人 `+10` (`110`, `round(10+2.5P)`)、巨熊 `-15` (`85`, `round(10+P)`)、樹人 `-25` (`75`, `round(5+0.5P)`)。
  - `dru_transform` `3 AP / CD 0`（形態中不可重施、持續 2 個人回合至第 2 個後續正常回合初解除、額外行動不縮短、解除清形態盾）：狼人（`maxHp -20%`、0 AP 立即爪擊）、樹人（`85% H` 形態盾、30% 減傷、分攤隊友 50% 再套 30% 減傷、致死鎖 1 HP 強制變樹跳下個個人回合）、巨熊（`dru_beast` 解鎖三種各 1/3、`maxHp`/`hp +round(2×DEF)`、解除扣除存活最低留 1 HP、無立即攻擊）。
  - 召喚技 `dru_summon_treant` / `dru_summon_wolf` `2 AP / CD 0`：合計上限 3 隻，獨立 `instanceId` 與 CTB，移除舊共擊與分散攔截（解決 `DC-07`）；首次行動於召喚後 1 自身完整基礎間隔；樹精 `HP floor(10+0.25H) / ATK 1 / DEF 0 / SPD 80 / 權重 150%`、狼 `HP floor(5+0.1H) / ATK max(1,floor(0.8P)) / DEF 0 / SPD 115 / 權重 50%`；召喚快照、每動 1 攻、死移 CTB、主人死或戰後全清。魔狼族長事件保留來源待驗證。
  - 專屬裝：`dru_amulet` `HP +30`、`dru_resonance` 樹精 `HP +5`／狼 `ATK +2`、`dru_beast` 解鎖巨熊三種等機率。
- **設計狀態**：`CONFIRMED`（魔狼族長事件 `PENDING_VALIDATION`）｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-56：戰士 (`warrior`) 新版減傷反擊、受擊疊攻與荊棘重盾定案
- **涉及系統**：`warrior`、Global Settlement Counter / Shield-Break Reflect (**解決 `LI-02`, `WAR-04`～`06`**)
- **新規格**：
  - 基礎：`HP 120 / ATK 8 / DEF 12 / SPD 85 / AP 3`（無開場提前）；普攻 `1 AP / CD 0 / round(1+0.5P)`。
  - 受擊疊攻 `warriorStacks`：每次敵方直傷或敵方 DOT 有效事件（含盾吸收）`ATK +1`，上限 15 層，排除友軍／自傷／反傷／生命支付，死亡復活保留當場層數、戰後清空。
  - `w_strike` `2 AP / CD 2`：80% `round(4+P+0.5DEF)`、20% `round(1+0.5P)` + 下回合 `+20%` 易傷；兩種結果均獲 60% 直接減傷 2 完整全局回合；`w_counter` 於固定全局結算點 0 AP 觸發，基礎傷害為期間尚未返還之敵方實損＋盾吸收（各量僅返還一次），選累積貢獻最高存活可攻擊敵人（無則清累積），正常物傷、無遞迴。
  - `w_shield` `3 AP / CD 2`（25% 龜裂 CD 3）：每名存活隊友 `round(0.4×戰士最大HP)` 護盾 1 完整全局回合（角鬥士轉鼓舞）。
  - 專屬裝：`w_greatsword` 替換二技為單體 `w_cleave`（`2 AP / CD 2 / round(8+P+0.75DEF)`、欄位共享 CD、與副手互斥）；`w_sword` 物攻 `+10`；`w_armor` `HP +30 / ATK -5`；`w_thorn_shield`（解決 `LI-02`）自身一般護盾被敵攻完全擊破時以該次盾吸收 50% 物理反傷（上限 25、被動 CD 3 正常個人回合、到期／移除不觸發、無遞迴）。
- **設計狀態**：`CONFIRMED`｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-57：聖騎士 (`paladin`) 新版榮耀追蹤、代受恩典重製與具名護盾定案
- **涉及系統**：`paladin`、Aggro Weight / Named Shield Ledger (`DEC-10`, `DEC-20`；**解決 `LI-05`, `PAL-02`, `PAL-03`**)
- **新規格**：
  - 基礎：`HP 90 / ATK 8 / DEF 10 / SPD 95 / AP 3`、基礎被選權重 `130%`（無開場提前）。
  - 普攻 `1 AP / CD 0 / round(1+0.5P)`：敵方實際 HP 損失 200% 轉自身護盾（排除敵盾吸收），可累積、無自然到期、不設總盾上限、戰後清除。
  - `pal_glory` `3 AP / CD 2 / round(7+P)`：立即 `round(0.5H)` 自盾（2 全局回合不減半）；自施放起追蹤 100 虛擬時間內全隊（含自身、召喚物）對敵實損（追蹤存在禁重施即使 CD 重置）；結束存活則發每名存活隊友累積值 70% 團隊盾（每人上限 `H`、2 全局回合、40% / `pal_cuirass` 15% 減半施放快照）；持有效榮耀盾者傷害 `+20%` 不疊加（角鬥士轉鼓舞不取得增傷）。
  - `pal_grace` `2 AP / CD 2`（解決 `LI-05`）：2 完整全局回合，最終選標權重 `×3`、自身直傷減免 `15%`（非強制嘲諷／非強制攔截）；累計敵方直傷及 DOT 實損與盾吸收，到期 30% 轉自身護盾（上限 `0.5H`、2 全局回合）；存在期間禁重施或刷 CD。
  - 專屬裝：`pal_hammer` 物攻 `+5 / HP +10`、`pal_cuirass` 減半率 40%→15%（V1 無額外屬性）、`pal_banner` `HP +20` + 持盾 15% 減傷；四類護盾採具名來源獨立計時，吸收順序待 `TDD-003` 確認。
- **設計狀態**：`CONFIRMED`｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-58：法師 (`mage`) 新版統一爆裂、護符臨時魔攻與嗜血法袍定案
- **涉及系統**：`mage`、Unified Damage / Lifesteal (`DEC-08`, `DEC-13`, `DEC-47`；**解決 `MAG-05`**)
- **新規格**：
  - 基礎：`HP 80 / ATK 15 / DEF 0 / SPD 90 / AP 3`（無開場提前）；普攻 `1 AP / CD 0 / round(4+0.4M)`。
  - `m_blast` `3 AP / CD 2` 單次擲骰：75% 成功（主 `round(15+2M)`、其他 `round(6+0.6M)`）、25% 失誤（主 `round(4+0.4M)`、其他 `round(1+0.2M)`、自身 10 真傷可被盾吸不觸發敵擊被動）。
  - `m_drain` `2 AP / CD 2`：`1～round(5+3M)` 等機率整數，依主目標實際 HP 損失 `round(0.2×實際HP損失)` 自療（排除盾吸收與溢出、無超量轉盾）。
  - 專屬裝：`m_wand` 魔攻 `+15`；`m_amulet` `HP +20` + 每正常個人回合初等機率 `1～10` 臨時魔攻（持續至下個正常回合、不疊加、額外行動不重骰）；`m_robe` `HP -20 / MAtk +20`，完成 S1/S2 後施術者與主目標存活且合法可攻擊時追加 `min(floor(0.1×敵最大HP), round(1.5M))` 可被盾吸真傷（每主動技最多 1 次不疊加），並治療每名存活隊友 `floor(0.5×追加實際HP損失)`；法師反噬死亡不觸發。
- **設計狀態**：`CONFIRMED`｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-59：弓箭手 (`archer`) 新版部分扣防箭雨、重平衡破綻與重弩分級 AP 定案
- **涉及系統**：`archer`、Partial DEF Deduction / Battlefield Trap / Crossbow Ammo (`DEC-18`；**解決 `DC-03` 弓箭手部分、`ARC-02`、`ARC-03`**)
- **新規格**：
  - 基礎：`HP 80 / ATK 14 / DEF 2 / SPD 110 / AP 3`，保留 40% 閃避、無弓類閃避懲罰；普攻 `1 AP / CD 0 / round(3+0.5P)`。
  - `a_rain` `3 AP / CD 1`：10 箭各 `max(1, round(0.5P))`，逐箭獨立命中（基礎 50% + 每層破綻 10pp 上限 100%）、不合併多段、**每箭扣 25% DEF**；至少 1 miss 建唯一全戰場陷阱（2 全局回合、重建刷新替換、全命中不移舊陷阱、敵正常個人回合初 `max(1, round(0.25P))` 物傷、致死取消後續行動）。
  - `a_shot` `2 AP / CD 2 / round(6+max(P,M))` 魔傷，依 V1 附加 1 層破綻（每敵上限 5、不自然衰減、敵亡／戰後清）；每層非方程易傷 `+5%`、箭雨命中 `+10pp`、效抗 `-5pp`、敵攻未命中 `+5pp`。
  - 專屬裝：`a_bow` 物攻 `+12` + 忽略 25% DEF（與技能比例乘算，箭雨 `DEF×0.25×0.75`）；`a_archangel_bow` 物攻 `+20 / SPD -10`；`a_cloak` `HP +10 / SPD +5`；`a_crossbow` 彈匣上限 3（0 彈 1 AP、1～2 發齊射 2 AP、3 發齊射 3 AP、單裝 2 AP、快裝 3 AP/CD 3；40% 破甲／40% 元素／20% 爆裂；`17+2A`/`21+3A`/`19+5A` 最大餘數法；爆裂自傷 = 敵實損可被己盾吸；蹲伏至下個正常回合 `-20%` 承傷、0 閃避、齊射不解除；彈藥跨戰／死亡保留，卸重弩清空；換裝繼承欄位 CD）。
- **設計狀態**：`CONFIRMED`（陷阱扣防／額外回合、爆裂途中死、CTB 跳過清彈維持 `PENDING_DESIGN`）｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-60：智者 (`sage`) 新版雙階段演算、專屬 CTB 間隔、`DEF/N` 方程與解題範本定案
- **涉及系統**：`sage`、Sage-Only CTB Exception / Equation Split (`DEC-15`, `DEC-16`, `DEC-17`；**解決 `LI-04`, `DC-02`、`DC-03` 智者部分**)
- **新規格**：
  - 基礎：`HP 70 / ATK 14 / DEF 0 / SPD 90 / AP 3`（無開場提前）；`basic` (`1 AP/CD 0`)、`sge_deduce` (`2 AP/CD 1`, 50% 物穿)、`sge_induce` (`2 AP/CD 1`) 攻擊本體皆 `round(3+0.5P)` 物傷；`sge_equation` `0 AP`。
  - 假設→求解→方程週期：每正常個人回合最多 1 次演算、不可同回合跨階、求解不可同技、額外行動／CD 重置不推階段、硬控保階段；**完成演算之正常個人回合專屬 CTB 例外：`Delay = max(一般 AP 延遲, 10000 / 有效 SPD)`**（僅智者適用）。
  - 運算元初始 `1～30`（`sge_template` `10～35`，解決 `LI-04`）；`X`（初始 30 最低 0）與未付 `X` 負債跨戰／樓層／死亡復活保留；`Pe` 隔離一般增傷與凶兆；均分 `N` 敵保留 V1 餘數分配與中間精度且**每敵僅扣 `DEF / N`**；`EVEN` 40% 穿 + 全隊均分 40% 盾（單人上限智者 `20% H`、2 全局回合取高）、`ODD` 100% 穿 + 立即 1 全局回合 `+10%` 非方程易傷（與解離互斥）、`PRIME` 均分 15 真傷 + 全 CD 歸 0（不刷 AP/CTB/次數/階段）、`SQUARE` 立即 1 全局回合敵直傷 `-25%`。
  - 專屬裝：`sge_lens` 成功率 `+10pp`（僅無事轉成功，不壓縮混亂）、`sge_rule` 方程倍率 `+10%`、`sge_template` 初始運算元 `10～35`。
- **設計狀態**：`CONFIRMED`（`sge_induce` 盾吸收、舊重複裝衝突維持 `PENDING_DESIGN`）｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-61：卜者 (`augur`) 新版全局干涉、19 項中央 RNG 白名單與命債生命支付定案
- **涉及系統**：`augur`、Central RNG Whitelist / Life Payment (`DEC-11`, `DEC-16`, `DEC-47`；**解決 `AUG-01`, `DC-23` 卜者白名單**)
- **新規格**：
  - 基礎：`HP 70 / ATK 10 / DEF 3 / SPD 100 / AP 3`（戰初自動觀測 1/2/3/4 順位、無開場提前）。
  - 技能：`basic` `1 AP / CD 0 / round(5+0.5M)`（有效魔傷 `-15pp` 效抗 2 全局回合、清償最多 8 命債）；`aug_bind` `2 AP / CD 1`（切換觀測並立即強化 1 全局回合：加護 `+20%→+25%`、正位 `+15pp→+20pp`、逆位上限 `20pp→25pp`，不刷新干涉）；`aug_reckon` `2 AP / CD 2 / round(5+M)`（`-15pp` 效抗、凶兆 `+10%` 不放大智者方程 2 全局回合、清償最多 25 債、實清 `>=15` 療己與觀測者 `round(5+0.5M)` 不被自身債吸無轉盾）。
  - 干涉：每卜者每全局回合最多 1 次（固定全局結算後刷新）；確立 **19 項中央 RNG 事件白名單**（未列入預設禁止）；正位失敗仍耗資格、逆位僅成功攔截產債（單上限 20、空間不足不得攔截）；禁反覆擲骰。
  - 命債：上限 60、期限 2 完整全局回合 FIFO、一般治療 1:1 優先清債（含滿血）、死亡與戰後清空；到期走獨立生命支付（穿盾、不受減傷與夢境轉換、非敵擊、可致死）。
  - 專屬裝：`aug_amethyst` 加護 `+5%` / 普攻額外清 4 債；`aug_gilded_box` `HP +15` / 逆位債 `-5`（最低 5） / 正位 `+5pp`；`aug_forbidden_tome` `HP -10` / 期限 1 全局回合 / 凶兆 `18%` / 實獲債或技能清債對合法敵 `instanceId` 造 `round(abs(Δ)×0.5)` 真傷（適用凶兆、不遞迴、普通治療不觸發）。
- **設計狀態**：`CONFIRMED`（多卜者排序、智者三態逆位區間分配、命債致死保護排序、聖契無敵源選標維持 `PENDING_DESIGN`）｜**實作狀態**：`NOT_IMPLEMENTED`

### DEC-62：陰陽師 (`onmyoji`) 新版敵回合初 6 步老化、V1 矛盾修正與專屬裝備定案
- **涉及系統**：`onmyoji`、Enemy-Turn-Start Talisman Aging (**解決 `DC-15`～`DC-17`, `LI-12`, `ONM-04`**)
- **新規格**：
  - 基礎：`HP 70 / ATK 12 / DEF 0 / SPD 110 / AP 3`（無開場提前）；普攻 `1 AP / CD 0 / round(4+0.5M)`。
  - `onm_talisman` `2 AP / CD 0`：依 V1 正式定案 **`round(2 + 1.5M)`** 魔傷（解決 `DC-15`），存活且未滿 10 符時等機率 20% 貼五符之一，繞過一般效抗；`onm_detonate` 單體 **`3 AP / CD 2`**（解決 `DC-16`），`round(0.75MN)`（`onm_mirror` `+2N`），先適用當前有效 `corrode`/`blind` 結算再清目標全部符。
  - 五符：`blind` 雙抗 `-20pp` 不疊加下限 0%；`seal` 對應行動無攻傷；`corrode` 每張非方程承傷 `+25%` 可疊；`confuse` 出手反噬 50%～100%；`drain` 每張 `max(1, floor(0.05×敵最大HP))` 真傷（可被盾吸、適用凶兆、無上限、非永久降上限，貼新抽髓按總抽髓數、老化按抽中數）。
  - 老化：移除 Priority 0 / -1，每敵 `instanceId` 獨立 10 符，於**敵正常個人回合初**執行 6 步老化（判掉落→移除→未掉落 +10pp / 狩衣 +5pp 上限 70%→不重複抽最多 5 張重觸→更新有效集合→敵行動）；額外行動不老化。
  - 專屬裝（解決 `DC-17`/`LI-12`，全唯一不可疊加）：`onm_brush`（硃砂引靈筆：魔攻 `+5`、普攻 25% 貼隨機符）、`onm_kariginu`（退魔水引狩衣：`HP +20`、老化增量 10pp→5pp）、`onm_mirror`（八咫靈犀鏡：引爆 `+2N` 基礎傷）。
- **設計狀態**：`CONFIRMED`（新貼符與 5 張有效集合邊界、高 HP Boss 抽髓平衡維持 `PENDING_DESIGN` / `PENDING_VALIDATION`）｜**實作狀態**：`NOT_IMPLEMENTED`

---

## 六、Phase 1G 技術棧確認與自主定案之工程契約（2026-12-24 規劃 — `NOT_IMPLEMENTED`）

> 以下決策接續 `DEC-62`：`DEC-63` 記錄使用者已明確確認之 V2 技術棧方向；`DEC-64`～`DEC-72` 為在不改變任何可觀察遊戲行為前提下，依既有已定案規格推導之工程契約（標記為 **`TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED`**）。所有未決遊戲機制與重大架構／產品取捨均保留於 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)（`PENDING_USER_CONFIRMATION`），不寫入本節正式決策。

| ID | 系統領域 | 狀態 | 定案內容、依據與影響範圍 | 權威文件 |
|---|---|---|---|---|
| `DEC-63` | V2 技術棧與模組化單體 (`TDD-020`) | `CONFIRMED` / `NOT_IMPLEMENTED` | **使用者已確認選型**：Node.js `>=22` ESM（純 JS）、Express、Socket.IO、原生 HTML/CSS/JS（不使用 React/Vue）、Supabase PostgreSQL（全新 V2 Schema）、`node:test`、JSDoc + 靜態型別檢查、JSON Schema 資料契約、npm；採模組化單體、伺服器權威、獨立戰鬥引擎與明確事件反應管線；不照搬 V1 `Room.js`/事件名/Schema/全域 SPA，不引入 TS 遷移／微服務／外部佇列。**影響範圍**：全專案。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md), [TDD.md](TDD.md) |
| `DEC-64` | ID 命名空間與實例識別契約 (`TDD-004`, `005`, `010`, `015`, `020`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-11`、`DEC-38`、`DEC-54`（煉金 `alc_flask` 技能與裝備同名）。**內容**：全面分離 `templateId` 與單場唯一遞增 `instanceId`（`u_player_*`、`u_summon_*`、`u_enemy_*`），並強制以命名空間前綴分離靜態定義（`role:`、`skill:`、`equip:`、`status:`、`enemy:`、`item:`、`rng:`）。**理由**：杜絕 ID 碰撞與 `currentMonster` 隱式耦合。**影響範圍**：`shared/identifiers/`、`server/engine/`、`server/modules/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 A |
| `DEC-65` | 純確定性引擎介面、五層狀態分離與 JSON 安全序列化 (`TDD-017`, `020`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`AGENTS.md` §3、`DEC-05`、`DEC-06`、`DEC-43`。**內容**：`server/engine/` 採純介面 `stepBattle(state, intent, ctx) -> StepResult`，完全脫離 Express/Socket.IO/Supabase/DOM/真實時鐘；狀態嚴格分五層（持久／衍生／公開投影／伺服器私有／RNG 狀態）；持久化與傳輸禁止 `Infinity`/`NaN`/`Map`/`Set`，無自然到期採 `expiresAtVt: null, clearOnBattleEnd: true`；虛擬時間比較設 `1e-9` epsilon；建立四層狀態／資源生命週期標籤（`combat_only_status`/`persistent_status`/`battle_resource`/`adventure_resource`）。**理由**：確保 100% 確定性重演與防止隱藏資訊洩漏至前端。**影響範圍**：`server/engine/`、`server/services/`、`shared/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §2.4, §3 批次 A/C |
| `DEC-66` | 統一傷害／治療／生命支付帳本欄位與生命週期鉤子註冊 (`TDD-001`～`003`, `008`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-05`、`DEC-08`、`DEC-13`、`DEC-15`、`DEC-34`、`DEC-35`、`DEC-47`、`DEC-56`～`DEC-61`。**內容**：`DamageResult` 強制分離 `rawDamage`、`mitigatedDamage`、`shieldAbsorbed`（附 `shieldBreakdown` 與 `broken` 旗標）、`bloodsongAbsorbed`、`hpDamage`、`overkill`；`LifePaymentRequest` 走完全獨立通道；具名護盾帳本採統一 `ShieldEntry` 結構（支援 `pausedByArena`、`tags`、`stackPolicy`）；引擎透過 `ModuleRegistry` 呼叫職業鉤子，未決優先序由 `RulesetConfig` 插槽注入。**理由**：讓各職精準查詢實損／盾破而不必在引擎寫職業分支。**影響範圍**：`server/engine/combat/`、`server/modules/roles/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 B |
| `DEC-67` | 六大行動概念隔離、`ReactionChainContext` 與事件／演出分流 (`TDD-007`, `009`, `014`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-06`、`DEC-37`、`DEC-41`、`DEC-45`、`DEC-46`、`DEC-51`、`DEC-52`。**內容**：以明確列舉隔離六種行動／回合語意（`ACTIVE_ACTION`、`NORMAL_PERSONAL_TURN`、`EXTRA_ACTION`、`EXTRA_FULL_PERSONAL_TURN`、`GLOBAL_ROUND_TICK`、`REACTION_CHAIN`）；變速保留相對進度採可序列化區間比例重算；`Action`/`Effect`/`AuthoritativeEvent`/`PresentationCue`/`Reaction` 嚴格分層，並以 `ReactionChainContext` 傳遞 `rootActionId`、`causationId`、`depth` 與繼承加成（如 `b_buff +5`）。**理由**：消除誤刷 CD／AP 與演出反向污染邏輯之結構風險。**影響範圍**：`server/engine/{actions,events,statuses}/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 C |
| `DEC-68` | 中央種子化 PRNG、穩定呼叫序與卜者白名單註冊架構 (`TDD-019`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-43`、`DEC-61`。**內容**：引擎全面禁止 `Math.random()`，統一經 `RngService` 使用可 JSON 序列化之 32-bit 確定性 PRNG（如 `sfc32`/`xoshiro128**`）並追蹤 `callIndex`；多目標隨機前必依穩定鍵排序；所有隨機請求必帶 `rngEventId` 查表比對 19 項卜者白名單（未登錄預設 `NONE`），確保單次擲骰與單事件最多一次干涉。**理由**：保證崩潰重演一致、杜絕重連重抽並精準隔離卜者權限。**影響範圍**：`server/engine/random/`、`server/modules/roles/augur/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 C.6 |
| `DEC-69` | 裝備欄位冷卻繼承、安全換裝重算與岔路選擇前鎖定契約 (`TDD-010`, `013`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-25`、`DEC-29`、`DEC-30`、`DEC-51`、`DEC-56`、`DEC-59`。**內容**：技能 CD 與同回合使用次數綁定於 `UnitInstance.skillSlots[slotIndex]`（換裝僅替換 `skillId` 指標）；換裝採原子四步（驗證互斥→`onUnequip`→`onEquip`→重算屬性且 `maxHp` 上升絕不免費治療）；洞穴岔路於遭遇結束即以中央 RNG 生成並鎖定持久化（`pendingForks`）禁止刷新重抽。**理由**：將已確認的防刷 CD／防刷血／防重抽規則落實為不可繞過的資料結構不變量。**影響範圍**：`server/engine/{inventory,adventure}/`、`server/modules/equipment/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 E |
| `DEC-70` | 房間單寫者佇列、控制憑證雜湊、雙通道分工與無副作用重演 (`TDD-016`, `017`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-21`、`DEC-22`、`DEC-41`、`DEC-43`。**內容**：HTTP（建房／查房／快照／Studio）與 Socket.IO（即時互動／廣播）明確分工，新增 `server/transport/` 邊界；上行指令採統一 `ClientCommandEnvelope`（`opId`/`clientSeq`/`expectedStateVersion`）；控制權以 `SHA-256(controlToken)`＋遞增 `controlVersion` 驗證並拒絕過期連線；每房以記憶體單寫者 `RoomCommandQueue` 序列化操作，DB Transaction 僅落單筆結果不包長計算；重演採純引擎計算且禁發外部副作用。**理由**：根除多人競態、重複領取與多重控制權。**影響範圍**：`server/services/`、`server/transport/`、`shared/protocol/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 F |
| `DEC-71` | Supabase V2 概念資料模型、內容版本鎖定與 Studio 資料沙箱 (`TDD-017`, `018`, `020`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：`DEC-42`、`DEC-43`、`AGENTS.md` §5。**內容**：規劃全新 V2 六組概念表（`content_versions`、`adventures`、`adventure_seats`、`adventure_snapshots`、`battle_events`、`studio_admins`/`studio_audit_logs`），配 `state_version` 樂觀鎖、`op_id` 唯一約束與 `expires_at` 7 天 TTL 索引；動態文案僅允許安全純字串佔位符插值；Studio 限宣告式白名單資料編輯並強制 Schema 與素材引用檢查，禁執行任意程式；所有金鑰僅置於伺服器環境變數。**理由**：滿足零 V1 技術債、可追溯審計與安全隔離。**影響範圍**：`supabase/migrations/`（未來）、`server/services/{persistence,content}/`、`server/studio/`。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §3 批次 F.5～F.6 |
| `DEC-72` | 靜態驗證、JSDoc 型別檢查與 `node:test` 確定性測試策略 (`TDD-020`) | `TECHNICAL_CONFIRMED` / `NOT_IMPLEMENTED` | **依據**：使用者技術棧確認、`AGENTS.md` §5、[TEST_PLAN.md](TEST_PLAN.md)。**內容**：未來實作階段以 `node:test` 執行分層測試（unit / golden / integration / simulation），搭配 JSDoc `@typedef` 與 `checkJs` 靜態檢查、JSON Schema 邊界驗證及靜態規則守衛（確認 `server/engine/` 無職業 ID 分支與無 `archive/v1/` 匯入）；本 Phase 1G 不提前安裝任何依賴或建立執行碼。**理由**：兼顧純 JS ESM 簡潔性與大型規則引擎的長期維護安全。**影響範圍**：`tests/`、`scripts/`（未來）。 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) §1, [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) |

---

## 七、Phase 1 最終驗收前尚待決議項目（`PENDING_USER_CONFIRMATION` / `PENDING_VALIDATION`）

- **15 / 15 職業主要設計全數整合完成**，全數標記 `CONFIRMED / PENDING_VALIDATION / NOT_IMPLEMENTED`。
- **Phase 1G 待使用者拍板決策包**：全部未決遊戲機制、跨職優先序、裝備槽位、多人與持久化產品語義以及 Phase 1/2 雙關卡治理已去重彙整至 [PHASE_1G_DECISION_QUEUE.md](PHASE_1G_DECISION_QUEUE.md)（P0：`Q-P0-01`～`Q-P0-09`；P1：`Q-P1-01`～`Q-P1-06`；P2/P3：`Q-P2-01`～`Q-P3-03`）。
- **15 職業統一平衡模擬驗證**（[BALANCE_PENDING.md](BALANCE_PENDING.md)、[TEST_PLAN.md](TEST_PLAN.md)）：規劃於 [PHASE_2_IMPLEMENTATION_PLAN.md](PHASE_2_IMPLEMENTATION_PLAN.md) **Phase 2D** 執行，不於 Phase 1 擅自修改任何已確認數值。
- **素材整理**（`PENDING_DESIGN`）：詳見 [MISSING_ASSETS.md](MISSING_ASSETS.md)（歸屬 `Q-P3-01`）。

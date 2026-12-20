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

## 三、尚待討論事項（Phase 1+ 決議）

- **技術選型**（`PENDING_DESIGN`）：後端語言（Node.js ESM vs TypeScript）、前端架構、通訊協定（WebSocket vs Socket.IO）、新 Supabase 專案規劃。
- **核心引擎技術設計**（`PENDING_DESIGN`）：詳見 [TDD.md](TDD.md) `Pending Technical Design Decisions`（`TDD-001` ～ `TDD-013` 與補充項目）。
- **尚待使用者確認之個別職業項目**（`PENDING_DESIGN`）：詳見 [LOGIC_ISSUES.md](LOGIC_ISSUES.md) 第三節。
- **素材整理**（`PENDING_DESIGN`）：詳見 [MISSING_ASSETS.md](MISSING_ASSETS.md)。

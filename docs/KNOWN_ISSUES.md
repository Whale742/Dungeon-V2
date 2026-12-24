# Dungeon Abyss 2.0 — Phase 0 原始稽核問題追溯表 (`KNOWN_ISSUES.md`)

> **文件定位**：本文件保留 Phase 0 原始專案稽核所發現之全部問題 ID 以維持完整追溯性，並依 Phase 0.5～1F.2 決策（`DEC-01`～`DEC-62`）標註最終處理狀態。  
> **現行新版邏輯待辦**：請一律以 [LOGIC_ISSUES.md](LOGIC_ISSUES.md) 與 [TDD.md](TDD.md) 為準；本表不再作為新版 Bug 修復清單。  
> **狀態定義**：`CONFIRMED`（規格已定案，尚未實作）、`REMOVED`（舊機制已移除）、`HISTORICAL_REFERENCE`（純舊文案／設計稿差異，以 V1 正式程式為準）、`NOT_APPLICABLE`（技術遺留或過時測試，退出新版待辦）、`PENDING_DESIGN`（尚待討論）。

---

## 正式選角介面與大廳 Showcase 的手機版面差異

| 問題 | 狀態 | 待確認事項 |
|---|---|---|
| [GDD §3.3](GDD.md) 與 [DEC-23](DECISIONS.md) 規定正式選角採橫向獨立版面。大廳 Showcase 依本次需求試作共用橫向版面與虛擬畫布。 | `PENDING_DESIGN` | 待確認正式選角是否採用 Showcase 的共用橫向畫布。 |

## 一、原始專案測試與技術遺留（已退出新版開發待辦）

| 原問題 ID | 摘要 | 狀態 | 處理說明 |
|---|---|---|---|
| `TEST-01` | `Room.test.js:260` 缺 `temp/sage_skill_prototype/momentum-v2.js` | `NOT_APPLICABLE` | 屬 V1 暫存原型遺留，不再列入新版待辦（正式版 `sage-momentum-v2.js` 已封存於 `archive/v1/`）。 |
| `TEST-02` | `Room.test.js:793` 舊陰陽師隊長技張數斷言失敗 | `NOT_APPLICABLE` | 隊長技已全面移除（DEC-09），舊測試退出待辦。 |
| `KI-BRD-02` | 吟遊詩人戰後隱藏累加未使用變數 `bardHealGroupBonus` | `NOT_APPLICABLE` | V1 未使用遺留變數，退出新版待辦。 |
| `KI-SYS-04` | `Room.js:5168-5225` 殘留 8 個不可達舊主動隊長技分支 | `REMOVED` | 隊長技已全面移除（DEC-09），不移植死碼。 |

---

## 二、各職業原始稽核問題狀態對照表

| 原問題 ID | 職業 | 原始摘要 | 目前狀態 | 對應決策 / 說明 |
|---|---|---|---|---|
| `KI-WAR-01` | `warrior` | `warriorStacks` 全盾吸收文案與程式差異 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（含護盾吸收皆疊層）。 |
| `KI-WAR-02` | `warrior` | `w_greatsword` 數值文案 25/40 vs 程式 18/25 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`w_cleave` 初始 25）。 |
| `KI-WAR-03` | `warrior` | `w_sword` 無盾條件文案 vs 程式無條件 +10 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（無條件 +10 物攻）。 |
| `KI-WAR-04` | `warrior` | `w_thorn_shield` 程式無任何屬性與被動 | `CONFIRMED` | 已於 `DEC-56`（解決 `LI-02`）定案為破盾物理反傷 50%（上限 25、被動 CD 3）。 |
| `KI-WAR-05` | `warrior` | `w_armor` 缺設計稿與圖示 | `CONFIRMED` | 數值依 V1 程式定案（`+30 HP, -5 ATK`）；缺圖示留於 `MISSING_ASSETS.md`。 |
| `KI-WAR-06` | `warrior` | 隊長技未明文化之祭壇事件 | `REMOVED` | `DEC-09` 移除全部隊長技（事件系統待 `TDD-013`）。 |
| `KI-MAG-01` | `mage` | `m_wand` / `m_amulet` 歷史文案被動未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`+15 魔攻` / `+20 HP`），不恢復舊被動。 |
| `KI-MAG-02` | `mage` | `m_robe` 攻擊 +20 vs 設計稿 +15 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`bonusAtk: 20`）。 |
| `KI-MAG-03` | `mage` | `m_blast` 正常 vs 走火次要目標管線不一致 | `CONFIRMED` | `DEC-08` 統一核心傷害結算系統（細則 `TDD-001`）。 |
| `KI-MAG-04` | `mage` | `m_drain` 嗜血法袍漏檢 `untargetableThisRound` | `CONFIRMED` | `DEC-13` 統一吸血規則（無效目標判定待 `TDD-004` / `TDD-008`）。 |
| `KI-MAG-05` | `mage` | 法師隊長 `REFORGE` 附魔無效 | `REMOVED` | 隊長技部分依 `DEC-09` 移除；重鑄／附魔系統留待 `TDD-012`。 |
| `KI-ARC-01` | `archer` | `a_bow` 誤扣 -20% 閃避懲罰 | `CONFIRMED` | `DEC-18` 移除 `a_bow` 與 `a_archangel_bow` 閃避懲罰。 |
| `KI-ARC-02` | `archer` | `a_cloak` 歷史閃避／追擊文案未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`bonusHp: 20`），不恢復舊被動。 |
| `KI-ARC-03` | `archer` | 穿甲箭文案稱保留物抗 vs 程式 `penetration: 1` | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（無視 100% 物抗，仍算防禦）。 |
| `KI-ARC-04` | `archer` | `a_archangel_bow` 缺設計稿與圖示 | `CONFIRMED` | 依 `DEC-18` 移除閃避懲罰、保留 `+20 物攻`；缺圖示留於 `MISSING_ASSETS.md`。 |
| `KI-ARC-05` | `archer` | 隊長技未明文化偵查與寶箱怪揭露 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-ASN-01` | `assassin` | 基礎暴擊率舊文案 60% vs 程式 50% | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`50%`）。 |
| `KI-ASN-02` | `assassin` | `s_blade` / `s_armor` 數值差與 `s_boots` 未實作 | `CONFIRMED` | `s_blade`/`s_armor`/`s_boots` 均已於 `DEC-48`（解決 `LI-03`）定案。 |
| `KI-ASN-03` | `assassin` | 主動隊長技 `leader_assassin_execute` 雙重加算攻擊 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-ASN-04` | `assassin` | 暴擊率未吃個人腐蝕 | `REMOVED` | `DEC-12` 移除裝備效果減半腐蝕機制。 |
| `KI-ASN-05` | `assassin` | 未明文化之奸商偷竊事件 | `REMOVED` | `DEC-09` 移除全部隊長技（特殊事件待 `TDD-013`）。 |
| `KI-BRD-01` | `bard` | `b_harp` 2 技減傷文案未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（僅提升 `b_heal` +10%/件）。 |
| `KI-ALC-01` | `alchemist` | `alc_flask` 文案單體 vs 程式 50% 濺射 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（含 50% 濺射與 50% 上 DOT）。 |
| `KI-ALC-02` | `alchemist` | 友軍反噬 DOT 固定常數 8/10/5/6 | `CONFIRMED` | `DEC-19` 確認維持固定傷害 `8/10/5/6`（`2/1/3/2` 回合）。 |
| `KI-ALC-03` | `alchemist` | 三件專屬裝備被動錯置／未實作 | `CONFIRMED` | 已於 `DEC-54` 全面重整對齊（`alc_flask` +5 MAtk 與敵 DOT 強化、`alc_robe` +20 HP 與友 DOT 減半、`alc_burette` 轉化 +1 層）。 |
| `KI-DRU-01` | `druid` | `dru_resonance` 程式 +5/+2 vs 舊文案 +15/+7 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（小樹精 HP +5、幼狼 ATK +2）。 |
| `KI-DRU-02` | `druid` | `dru_amulet` 10% 額外召喚未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`bonusHp: 30`）。 |
| `KI-DRU-03` | `druid` | 巨熊變身立即攻擊文案未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（變身巨熊不立即攻擊）。 |
| `KI-DRU-04` | `druid` | 隊長技 `自在化形` 缺巨熊選項與彩蛋 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-PAL-01` | `paladin` | `pal_banner` 持盾 vs 設計稿未持盾相反 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（持有任意護盾時減傷 15%）。 |
| `KI-PAL-02` | `paladin` | `pal_hammer` 設計稿全體盾未實作 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`bonusAtk: 5, bonusHp: 10`）。 |
| `KI-PAL-03` | `paladin` | `pal_glory` 40% 減半僅作用於下回合團隊盾 | `CONFIRMED` | `DEC-20` 確認維持現行程式判定（自盾不減半）。 |
| `KI-PAL-04` | `paladin` | `pal_grace` 於 `enemy-mechanics.js` 誤攔截全隊 | `CONFIRMED` / `REMOVED` | `DEC-10` 移除傷害轉移庇護，`DEC-57`（解決 `LI-05`）定案為最終權重 ×3、直傷減免 15% 與到期 30% 轉自盾。 |
| `KI-GLA-01` | `gladiator` | 角鬥場滿血文案 vs 程式 `bloodsong` 緩衝池 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（維持 `bloodsong` 吸收池）。 |
| `KI-GLA-02` | `gladiator` | 未明文化之隊長菁英金幣 +30% 與賭博事件 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-STG-01` | `stargazer` | `star` 公式程式 `5+1.5M` vs 舊文案 `4+M` | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`round(5 + 1.5 * M)`）。 |
| `KI-STG-02` | `stargazer` | `galaxy` 程式全隊加 `ATK_base` vs 舊追擊文案 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（全隊 `+ATK_base * 1.0/1.5`）。 |
| `KI-STG-03` | `stargazer` | `overload` 程式 `round(1+0.35M)` vs 舊文案 +5 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`round(1 + 0.35 * M)`）。 |
| `KI-STG-04` | `stargazer` | 隊長技雙軌並存 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-DRM-01` | `dreamweaver` | `dw_loom` 程式 +20 HP vs 設計稿 +25 HP | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（全隊 `maxHp +20`）。 |
| `KI-DRM-02` | `dreamweaver` | `dw_butterfly` 以 `currentMonster` 判敵 | `CONFIRMED` | `DEC-11` 全部敵人使用獨立 `instanceId`（細則 `TDD-005`）。 |
| `KI-SAM-01` | `samurai` | `sa_oboro` 設計稿舊效果 vs 程式 +10% 傷 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（每件主動傷害加算 +10%）。 |
| `KI-SAM-02` | `samurai` | 妖刀・村雨架刀跳過 DEF 與一般減傷 | `CONFIRMED` | `DEC-14` 先正常防禦與減傷再乘 `0.5`。 |
| `KI-SAG-01` | `sage` | `sge_template` 解題範本未實作 | `CONFIRMED` | 已於 `DEC-60`（解決 `LI-04`）補齊定案為初始運算元 `10～35`。 |
| `KI-SAG-02` | `sage` | `η(X)` 公式與群體均分文案過時 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`sageEquationAttack * 0.03` 且全體均分）。 |
| `KI-SAG-03` | `sage` | 混亂自傷繞過護盾與邊界 | `CONFIRMED` | `DEC-15` 可被護盾與適用保護吸收，且歸類非敵方攻擊（`TDD-002`/`TDD-003`）。 |
| `KI-SAG-04` | `sage` | `reversedOmen` 放大方程式傷害 | `CONFIRMED` | `DEC-16` 方程式傷害不受卜者逆位凶兆放大。 |
| `KI-SAG-05` | `sage` | `sage_exposed` 與 `dissociate` 不疊加 | `CONFIRMED` / `PENDING_DESIGN` | `DEC-17` 確認不得同時生效；覆蓋與計時規則待 `TDD-007`。 |
| `KI-AUG-01` | `augur` | `aug_gilded_box` 設計稿與程式不同 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`+15 HP`、逆位命債 -5、正位 +5pp）。 |
| `KI-AUG-02` | `augur` | `aug_reckon` 日誌寫死 10 血 vs 程式縮放 | `HISTORICAL_REFERENCE` | 依 V1 正式程式定案（`round(5 + 0.5 * M)`）。 |
| `KI-AUG-03` | `augur` | `aug_*` 裝備 HP 未受腐蝕 | `REMOVED` | `DEC-12` 移除裝備效果減半腐蝕機制。 |
| `KI-ONM-01` | `onmyoji` | 隊長技萬符歸宗張數與舊測試衝突 | `REMOVED` | `DEC-09` 移除全部隊長技。 |
| `KI-SYS-01` | 系統 | 敵人雙攻擊路徑差異 | `CONFIRMED` | `DEC-08` 統一傷害結算系統、`DEC-10` 移除聖騎士庇護轉移（敵人 AI 待 `TDD-011`）。 |
| `KI-SYS-02` | 系統 | `battleStartShield` 到期與 `regenPerRound` 管線分歧 | `PENDING_DESIGN` | 列於 `LOGIC_ISSUES.md` (`LI-06`)，待 `TDD-003` 統一設計。 |
| `KI-SYS-03` | 系統 | 通用裝備 3 個未讀取欄位 | `PENDING_DESIGN` | 列於 `LOGIC_ISSUES.md` (`LI-07`)，待 Phase 1 通用裝備系統決定。 |

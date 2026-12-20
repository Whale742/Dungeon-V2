# Dungeon Abyss 2.0 — Game Design Document (GDD)

> **文件狀態**：Phase 0.5（Role Design Decisions Completed）  
> 15 個職業的核心規格已依使用者決策完成同步定案（部分項目標記 `PENDING_DESIGN`）；其餘遊戲主循環與系統仍維持待討論狀態，預計於 **Phase 1** 展開設計。

---

## 1. 已確立的遊戲設計原則與限制 (`CONFIRMED`)

1. **全新獨立專案**：Dungeon Abyss 2.0（`Dungeon-Abyss-V2`）為全新獨立開發之多人合作回合制地下城 RPG，不相容舊版協定、介面與存檔。
2. **保留 15 個職業核心設計與資產**：以「使用者已確認的新版規格 → V1 正式執行程式」為權威來源，完整保留 15 個職業及其美術／特效／音效資產（詳見 `docs/roles/{role-id}/` 與 [ROLE_MANIFEST.json](ROLE_MANIFEST.json)）。
3. **暫時移除全部職業隊長技能（`DEC-09`）**：全部 15 職業不設主動或被動隊長技能（多人房間管理權限另於 Phase 1 討論）。
4. **移除裝備效果減半之腐蝕機制（`DEC-12`）**：不保留個人／全隊裝備減半腐蝕；保留降防、降抗、易傷、中毒等不同機制效果。
5. **統一戰鬥核心規則**：
   - 統一傷害結算系統（`DEC-08`）。
   - 所有敵人具備獨立戰鬥實例 ID `instanceId`（`DEC-11`）。
   - 統一吸血規則：預設以主目標實際生命損失為基準（`DEC-13`）。
   - 聖騎士庇護改為提高自身嘲諷權重，不再強制攔截與轉移隊友傷害（`DEC-10`）。
   - 武士妖刀・村雨架刀於正常減傷後再乘 `0.5`（`DEC-14`）。
   - 智者混亂自傷可被護盾吸收且歸類非敵方攻擊（`DEC-15`）；方程式不受卜者逆位凶兆放大（`DEC-16`）；`sage_exposed` 與 `dissociate` 互斥（`DEC-17`）。
   - 弓箭手專屬弓移除閃避懲罰（`DEC-18`）；鍊金友軍反噬 DOT 維持固定數值 `8/10/5/6`（`DEC-19`）；聖騎士榮耀讚歌維持當回合自盾不減半、下回合團隊盾 40% 減半（`DEC-20`）。

---

## 2. 15 個職業規格狀態總覽

| # | 職業 | Module ID | 傷害類型 | 規格狀態 | 規格入口 |
|---|---|---|---|---|---|
| 1 | 戰士 | `warrior` | `phys` | `CONFIRMED`（`w_thorn_shield` `PENDING_DESIGN`） | [docs/roles/warrior/](roles/warrior/) |
| 2 | 法師 | `mage` | `mag` | `CONFIRMED` | [docs/roles/mage/](roles/mage/) |
| 3 | 弓箭手 | `archer` | `phys` | `CONFIRMED` | [docs/roles/archer/](roles/archer/) |
| 4 | 刺客 | `assassin` | `phys` | `CONFIRMED`（`s_boots` `PENDING_DESIGN`） | [docs/roles/assassin/](roles/assassin/) |
| 5 | 吟遊詩人 | `bard` | `mag` | `CONFIRMED` | [docs/roles/bard/](roles/bard/) |
| 6 | 鍊金術士 | `alchemist` | `mag` | `CONFIRMED`（`basic` 中毒參數 `PENDING_DESIGN`） | [docs/roles/alchemist/](roles/alchemist/) |
| 7 | 德魯伊 | `druid` | `phys` | `CONFIRMED` | [docs/roles/druid/](roles/druid/) |
| 8 | 聖騎士 | `paladin` | `phys` | `CONFIRMED`（`pal_grace` 嘲諷數值 `PENDING_DESIGN`） | [docs/roles/paladin/](roles/paladin/) |
| 9 | 角鬥士 | `gladiator` | `phys` | `CONFIRMED` | [docs/roles/gladiator/](roles/gladiator/) |
| 10 | 觀星者 | `stargazer` | `mag` | `CONFIRMED` | [docs/roles/stargazer/](roles/stargazer/) |
| 11 | 織夢術士 | `dreamweaver` | `mag` | `CONFIRMED` | [docs/roles/dreamweaver/](roles/dreamweaver/) |
| 12 | 武士 | `samurai` | `phys` | `CONFIRMED` | [docs/roles/samurai/](roles/samurai/) |
| 13 | 智者 | `sage` | `phys` | `CONFIRMED`（`sge_template` `PENDING_DESIGN`） | [docs/roles/sage/](roles/sage/) |
| 14 | 卜者 | `augur` | `mag` | `CONFIRMED` | [docs/roles/augur/](roles/augur/) |
| 15 | 陰陽師 | `onmyoji` | `mag` | `CONFIRMED` | [docs/roles/onmyoji/](roles/onmyoji/) |

---

## 3. 待討論遊戲系統（Phase 1+ 規劃項目 — `PENDING_DESIGN`）

以下系統尚未開始規劃，將於 **Phase 1 — Game Design & Core Gameplay Loop** 逐項討論：

- 大廳、房間與多人管理權限（與已移除之職業隊長技分離）
- 地城地圖、路線節奏、探索與陷阱系統
- 戰鬥通用公式、敵人與 Boss 系統、仇恨嘲諷系統（對齊 [TDD.md](TDD.md)）
- 通用裝備、消耗品、重鑄與商店／經濟系統
- 難度曲線、樓層成長與勝敗結算
- 劇情、敘事與特殊事件系統
- 視覺風格、GUI / UX（桌面與手機橫向）與 Studio 雲端系統

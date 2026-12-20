# Dungeon Abyss 2.0 — Game Design Document (GDD)

> **文件狀態**：Phase 0 初始框架（僅確立職業封存範圍；其餘遊戲系統皆標註為「待討論」，將於 Phase 1 起與使用者逐項規劃）。

---

## 1. 專案定位與已確立原則

- **專案名稱**：Dungeon Abyss 2.0（`Dungeon-Abyss-V2`）
- **專案性質**：全新獨立開發的多人合作回合制地下城 RPG，非舊版 `Whale742/dungeon` 的重構或刪減版。
- **已確立保留內容**：
  1. 完整保留原版 **15 個職業** 的核心設計、基礎數值、技能公式、被動、專屬資源、隊長技能與專屬裝備效果（詳見 `docs/roles/{role-id}/`）。
  2. 完整保留原版 15 個職業相關的美術素材（頭像、變身、召喚物、專屬裝備圖示、狀態圖示、攻擊特效與音效）及技能演出設計參考（詳見 `docs/presentations/` 與 `archive/v1/manifests/ASSET_MANIFEST.json`）。
  3. 原始數值與機制在 Phase 0 保持原貌，**不做任何平衡性調整**；既有文案與實作矛盾均記錄於 [KNOWN_ISSUES.md](KNOWN_ISSUES.md) 待確認。
- **不沿用內容**：不要求相容舊版 Socket.IO 事件名稱、DOM ID、CSS Class、API 路徑、資料庫 Schema 與存檔格式。

---

## 2. 已封存之 15 個職業索引

| # | 職業名稱 | Module ID | 傷害類型 | 規格目錄 |
|---|---|---|---|---|
| 1 | 戰士 | `warrior` | 物理 (`phys`) | [docs/roles/warrior/](roles/warrior/) |
| 2 | 法師 | `mage` | 魔法 (`mag`) | [docs/roles/mage/](roles/mage/) |
| 3 | 弓箭手 | `archer` | 物理 (`phys`) | [docs/roles/archer/](roles/archer/) |
| 4 | 刺客 | `assassin` | 物理 (`phys`) | [docs/roles/assassin/](roles/assassin/) |
| 5 | 吟遊詩人 | `bard` | 魔法 (`mag`) | [docs/roles/bard/](roles/bard/) |
| 6 | 鍊金術士 | `alchemist` | 魔法 (`mag`) | [docs/roles/alchemist/](roles/alchemist/) |
| 7 | 德魯伊 | `druid` | 物理 (`phys`) | [docs/roles/druid/](roles/druid/) |
| 8 | 聖騎士 | `paladin` | 物理 (`phys`) | [docs/roles/paladin/](roles/paladin/) |
| 9 | 角鬥士 | `gladiator` | 物理 (`phys`) | [docs/roles/gladiator/](roles/gladiator/) |
| 10 | 觀星者 | `stargazer` | 魔法 (`mag`) | [docs/roles/stargazer/](roles/stargazer/) |
| 11 | 織夢術士 | `dreamweaver` | 魔法 (`mag`) | [docs/roles/dreamweaver/](roles/dreamweaver/) |
| 12 | 武士 | `samurai` | 物理 (`phys`) | [docs/roles/samurai/](roles/samurai/) |
| 13 | 智者 | `sage` | 物理 (`phys`) | [docs/roles/sage/](roles/sage/) |
| 14 | 卜者 | `augur` | 魔法 (`mag`) | [docs/roles/augur/](roles/augur/) |
| 15 | 陰陽師 | `onmyoji` | 魔法 (`mag`) | [docs/roles/onmyoji/](roles/onmyoji/) |

---

## 3. 待討論遊戲系統（Phase 1+ 規劃項目）

以下系統在 Phase 0 **不制定正式規格、不提前實作**，列為下一階段（Phase 1）待討論議題：

| 系統領域 | 狀態 | 備註 / 與 15 職業之已知介面 |
|---|---|---|
| 大廳與房間流程 | **待討論** | 需支援角色選擇與隊長指派 |
| 多人連線與協作機制 | **待討論** | 需支援多人同步選技、觀戰、斷線保留與隊長交接 |
| 地城地圖、路線與探索循環 | **待討論** | 觀星者、弓箭手、卜者隊長技及刺客陷阱迴避依賴地圖／陷阱／事件能力 |
| 戰鬥通用規則與數值系統 | **待討論** | 需滿足 [DEPENDENCIES.md](DEPENDENCIES.md) 所列之傷害、護盾、DOT、抗性與優先級需求 |
| 敵人與 Boss 設計 | **待討論** | 需提供物理／魔法／效果抗性與防禦模型，以銜接職業技能公式 |
| 裝備系統（通用裝備與合成） | **待討論** | 需支援 47 件職業專屬裝備槽位、唯一限制與腐蝕減半免疫規則 |
| 商店與經濟系統 | **待討論** | 武士隊長技依賴武器商店折扣；角鬥士隊長技依賴菁英金幣加成 |
| 遊戲難度、樓層曲線與勝敗結算 | **待討論** | 需確認樓層復活比例、戰後成長公式與通關條件 |
| 劇情、敘事與事件系統 | **待討論** | 獨立於戰鬥邏輯之敘事與特殊事件系統 |
| 視覺風格與 GUI / UX（含手機橫向） | **待討論** | 將於獨立 UI/UX 階段設計，Phase 0 不決定美術風格 |
| 雲端內容發布與 Studio（Text / Asset / Lab） | **待討論** | 保留語意 ID 與發布版本架構空間，Phase 0 不建立雲端專案 |

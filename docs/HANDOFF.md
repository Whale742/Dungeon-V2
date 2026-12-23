# Dungeon Abyss 2.0 — 專案交接與狀態摘要 (`HANDOFF.md`)

> **目前專案階段**：**`Phase 1F.1 — Core Combat Decisions & First Five Role Designs Consolidated`**  
> **實作狀態**：`NOT_IMPLEMENTED`（僅完成核心戰鬥規則定案與第一批 5 個職業設計封存；**不代表 Phase 1 或 Phase 1F 已全部完成，亦不代表任何遊戲功能已開發或通過實戰／模擬驗收**）。  
> **職業新版設計進度**：**`5 / 15`**（刺客、角鬥士、武士、吟遊詩人、觀星者已確認主要設計並標記 `PENDING_VALIDATION`；**下一個預計討論職業：織夢術士 `dreamweaver`**）。  
> **最後更新**：2026-12-23

---

## 1. 已完成之正式設計里程碑（`CONFIRMED` / `NOT_IMPLEMENTED`）

- **Phase 0 & 0.5（`DEC-01` ～ `DEC-20`）**：獨立新專案初始化、227 項素材（124.22 MB）封存與 SHA-256 驗證、`archive/v1/` 唯讀隔離（基準 Commit `70243eadd5a9265312f4c29d0e08aedb66de6bcd`）、移除全部隊長技與裝備減半腐蝕、統一傷害管線、敵人獨立 `instanceId`、統一吸血等。
- **Phase 1A～1E（`DEC-21` ～ `DEC-43`）**：無帳號大廳與 6 位房號、洞穴岔路探索與混合生成、雙軌背包與固定部位裝備、CTB／AP／統一傷害與護盾池帳本、獨立劇情演出、雲端即時版本鎖定與房號 7 天 Snapshot＋Event Log 恢復。
- **Phase 1F.1 核心戰鬥決策（`DEC-44` ～ `DEC-47`）**：
  - `DEC-44`：正式移除舊版通用雙爆系統（保留個別職業明確機率強化如武士武魂爆發；TDD 既有通用／敵方暴擊條文標記同步重審）。
  - `DEC-45`：速度制 CTB（標準 `SPD = 100`、全局回合 `100` 虛擬時間、`T = 10000 / SPD`、`Delay = (10000 / SPD) × (消耗 AP / 3)`、變速保相對進度、同刻先比有效 SPD 再採固定序、全局結算點優先、區分六大行動／回合概念、一般 BUFF/DEBUFF 採完整全局時間、DOT/HOT 於全局結算點觸發、硬控消耗目標個人回合且 CD 照推）。
  - `DEC-46`：基礎 `AP = 3`（普攻 1 AP、主動技多 2～3 AP、道具與換裝等同標準主動技 AP、AP 不跨回合）；一般冷卻於個人回合初扣除、額外行動不推冷卻、冷卻歸零不等於刷新 AP／額外行動／同回合次數／職業資源／場次上限。
  - `DEC-47`：**全面移除超量治療轉盾**（覆寫 `DEC-35` 舊條文，不保留詩人或專屬裝例外；保留獨立護盾、角鬥士治療轉鼓舞、卜者清償命債）。

---

## 2. 第一批五個職業新版設計封存摘要（`5 / 15` — `CONFIRMED / PENDING_VALIDATION / NOT_IMPLEMENTED`）

1. **刺客 (`assassin`, `DEC-48`)**：`HP 50 / ATK 16 / DEF 0 / SPD 115～125（模擬建議 120）/ AP 3`。移除雙爆與隊友 `follow_up`；匿蹤上限 5（普攻 25%／一技 50%、免傷耗 1 層）＋持匿蹤 25% 額外行動遞減連擊（每次 -10%、一般上限 3 次）；`s_stab`（2 AP / 條件 CD 2 / `4+P`）、`s_smoke`（3 AP / CD 2 / `12+0.5P+N*(8+0.25P)`）；`s_blade` 累進中毒、`s_armor` 每兩次正常主動攻必得匿蹤、`s_boots` `SPD +5` 與第 4 次獨立 5% 額外行動（**解決 `LI-03`**）。
2. **角鬥士 (`gladiator`, `DEC-49`)**：`HP 85 / ATK 12 / DEF 5 / SPD 100 / AP 3`。鼓舞總上限 `+20`（盾 ÷2 繼承時長、療 ÷4 2 全局回合）、一般負面免疫含減速與行動延遲、鬥志無上限遞減；`g_arena`（3 AP / CD 3）改為獨立 CTB 子戰鬥（場外凍結、場內保留進度與剩餘 AP 各 1 個人回合、DEF 與抗性正常生效、一般減傷失效、一般護盾暫停退場恢復、保留 `bloodsong` 血池）；血殺重擊與凱旋（`50N/(N+6)%`，2 全局回合，存活離場即觸發）採遞減公式；`g_cuirass` `HP +20`、`g_cingulum` `1.5C`。
3. **武士 (`samurai`, `DEC-50`)**：`HP 80 / ATK 13 / DEF 6 / SPD 100 / AP 3`。殘心每敵上限 8／武魂無上限；狂刀改為每次敵方主動攻獨立 40%（無魂 `sa_cut` 下次 70% 一次消耗、多段僅判 1 次、無上限 `K`）、全局回合末統一全體反擊（`2+0.5P+0.25DEF+K`）；`sa_tsubame`（3 AP / CD 0 / 至少 4 武魂 / 段數快照無上限 / 每段扣敵 50% DEF + 物抗穿透；保留 `DC-18` `B+R=10` vs `8` 公式核對紀錄）；`sa_oboro` 主動 `+15%` 不疊加、`sa_murasame`（`DEC-14`）與 `sa_haori` 由裝備規則直接互斥。
4. **吟遊詩人 (`bard`, `DEC-51`)**：`HP 70 / ATK 9 / DEF 4 / SPD 100 / AP 3`。無提琴具開場優先（無免費 AP、不可重觸）；全面移除超量轉盾；`b_heal`（3 AP / CD 1 / 80% `1+0.25H`+單體 `0.3H` / 20% 走音 `0.1H`）；`b_buff`（2 AP / CD 3）重製為將其他存活隊友下一次既有行動提前至 CTB 最前（依有效 SPD 降序、不刷新 AP 與個人回合、`+5` 攻擊隨觸發鏈繼承後清除、可受 `sg_clock` 重置）；`b_revive` 每場 1 次、僅詩人跳下個個人回合、目標無暈眩；`b_harp`/`b_violin` 共武器位互斥且戰中切換依欄位繼承 CD；`b_frenzy` 確認 `7+2M`（**解決 `DC-14`/`LI-11`**）＋全隊 `+30%` 1 全局回合＋獨立 10% 生命代價狂亂反噬。
5. **觀星者 (`stargazer`, `DEC-52`)**：`HP 70 / ATK 11 / DEF 2 / SPD 90 / AP 3`（無開場優先）。`sg_observe`（2 AP / CD 1：星系 `+min(10, round(0.5A))` 1 全局回合防自我遞迴、黑洞 `1.5M` 真傷 + 全隊 5 真傷、宇宙邊界單次鎖 1 HP 不可疊加戰後清除）；`sg_clock`（3 AP / CD 2 施放即結算、禁干涉自身 2 技、7 項禁副作用、過載躍遷 `round(1+0.35M)` 均分於多段與群傷並保精度）；`sg_cloak` 改為每全局回合結算一次對最高段數菁英／Boss 造成 `10+25N/(N+10)` 魔法傷害（引擎直接統計段數）；`sg_watch` 保留 50/25/25/0；`sg_eye` 移除星座四天體 25% 強化。

---

## 3. 新對話恢復工作指引（下一步）

1. **下一個預計討論職業**：**織夢術士（`dreamweaver`）**，其後優先銜接**智者（`sage`）**與**卜者（`augur`）**（因與第一批五職業存在多項跨職相容性問題：`DC-23`），再完成其餘 7 個職業（戰士、法師、弓箭手、鍊金術士、德魯伊、聖騎士、陰陽師）。
2. **重要注意**：聊天中關於織夢術士或其他尚未定案職業的初步推薦方案，**一律不得視為正式規格**。
3. **本階段保留之待確認事項**（不可略過）：
   - 公式核對矛盾：`DC-18`（武士燕返 `B+R=10` vs 簡寫 `8`）及 `DC-15`～`DC-17`（陰陽師）。
   - 第一批五職細部邊界：`LI-13` ～ `LI-17`（詳見 [LOGIC_ISSUES.md](LOGIC_ISSUES.md)）。
   - 跨系統未解矛盾：`DC-01`～`05`（其餘 10 職與共通細節）、`DC-07`、`DC-09`～`13`、`DC-19`～`23`。
   - 全部 15 職業定案後，統一依 [TEST_PLAN.md](TEST_PLAN.md) 第 4 節標準化數值矩陣啟動模擬驗證。

---

## 4. 正式文件路徑索引

- 專案入口與規範：[README.md](../README.md)、[AGENTS.md](../AGENTS.md)、[PROJECT_INDEX.md](PROJECT_INDEX.md)
- 核心設計：[GDD.md](GDD.md)、[TDD.md](TDD.md)、[DECISIONS.md](DECISIONS.md)（`DEC-01`～`DEC-52`）、[ROLE_MANIFEST.json](ROLE_MANIFEST.json)
- 稽核與待辦：[ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)、[DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)（`DC-01`～`DC-23`）、[LOGIC_ISSUES.md](LOGIC_ISSUES.md)（`LI-01`～`LI-17`）、[BALANCE_PENDING.md](BALANCE_PENDING.md)（`BAL-01`～`BAL-49`）、[PHASE_1_ACCEPTANCE.md](PHASE_1_ACCEPTANCE.md)、[TEST_PLAN.md](TEST_PLAN.md)
- 第一批五職業規格：`docs/roles/{assassin,gladiator,samurai,bard,stargazer}/`

---

## 5. 目前允許與禁止執行的工作

- **允許**：設計討論、規格定案、更新 `docs/` 設計文件與決策紀錄、靜態稽核與資料比對。
- **嚴格禁止**（未經使用者明確授權前）：
  - 實作任何核心引擎、CTB／AP、職業模組、敵人 AI、地城生成、多人通訊、GUI、前端、正式測試程式或 Supabase Migration。
  - 修改 `archive/v1/` 或原始 V1 專案、修改雲端資料或素材。
  - 擅自拍板未定數值、公式或矛盾，或自動 Commit／Push／宣布 Phase 1 結案／進入 Phase 2。

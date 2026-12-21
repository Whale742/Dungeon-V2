# Dungeon Abyss 2.0 — Game Design Document (GDD)

> **文件狀態**：`Phase 1F — Design Documentation & Role Compatibility Audit Completed, Awaiting User Decisions`  
> **實作狀態**：`NOT_IMPLEMENTED`（本文件為正式設計權威索引，不代表任何系統已開發或驗證完成）。  
> **文件分工**：本文件定義遊戲定位、冒險主循環與 Phase 1A～1E 玩家面向系統規格；詳細決策沿革見 [DECISIONS.md](DECISIONS.md)，共通技術契約見 [TDD.md](TDD.md)，待定數值與公式見 [BALANCE_PENDING.md](BALANCE_PENDING.md)，跨系統矛盾見 [DESIGN_CONFLICTS.md](DESIGN_CONFLICTS.md)，15 職業相容性稽核見 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)。

---

## 1. 遊戲定位與核心原則 (`CONFIRMED`)

1. **全新獨立重製**：Dungeon Abyss 2.0（`Dungeon-Abyss-V2`）為 1～4 人合作回合制地下城 RPG 的全新重製專案，僅保留 V1 全部 15 個職業的設計核心、專屬裝備概念與封存美術／特效／音效素材，其餘所有遊戲系統、戰鬥時間軸、探索方式、GUI 與技術架構皆重新設計。
2. **無帳號即開即玩**：不設玩家註冊、登入或跨冒險帳號綁定永久成長，每場冒險以 6 位英數房號為獨立實例（保存 7 天）。
3. **Phase 0.5 既定職業規則**：完整保留 `DEC-08` ～ `DEC-20`（統一傷害管線、移除全部隊長技、聖騎士庇護改嘲諷、敵人獨立 `instanceId`、移除裝備減半腐蝕、統一吸血基準、村雨架刀先減傷再 ×0.5、智者混亂可被護盾吸收且非敵攻、智者方程排除凶兆、暴露／解離互斥、移除弓箭手專屬弓閃避懲罰、鍊金友軍固定 DOT、聖騎士榮耀僅下回合團隊盾減半）。

---

## 2. 冒險主循環概覽 (`CONFIRMED`)

```mermaid
flowchart LR
    Lobby["大廳 (無帳號)<br/>創建/加入房間/角色一覽"] --> Select["房間與選角<br/>1-4人 / 15職禁重複 / 白板開局"]
    Select --> FloorInit["進入樓層<br/>混合生成預規劃"]
    FloorInit --> Fork["2-4 個洞穴岔路<br/>環境線索觀察 + 投票"]
    Fork --> Walk["第一人稱洞穴行走<br/>可個別加速 + 多人同步"]
    Walk --> Enc["遭遇結算<br/>戰鬥/菁英/寶藏/事件/商店/營地/設施"]
    Enc -->|"非戰鬥: 結算一次 DOT/HOT"| CheckDepth{"抵達隱藏深度?"}
    Enc -->|"戰鬥: CTB+AP 結算 + 戰後存檔"| CheckDepth
    CheckDepth -->|"否"| Fork
    CheckDepth -->|"是"| Boss["必經 Boss 戰"]
    Boss -->|"勝利且有下一層"| SafeZone["樓層間安全休整區<br/>免費復活 + 完整休整 + 可加新角"]
    SafeZone --> FloorInit
    Boss -->|"最終層勝利 / 全滅 / 投票撤退"| End["冒險最終結算<br/>勝敗與本場獎勵"]
```

---

## 3. Phase 1A — 大廳、房間與職業選擇 (`CONFIRMED`)

### 3.1 遊戲大廳（`DEC-21`）
- **無帳號制**：不提供註冊、登入與帳號管理；個人紀錄與跨冒險功能保留未來擴充空間，現階段不開發。
- **選單結構**：僅保留「創建房間」、「加入房間」、「角色一覽」以及重新設計的「招募令」；移除公開「已有房間列表」。

### 3.2 房間規格與權限（`DEC-21`, `DEC-22`）
- **房號**：由伺服器隨機生成 6 位英數混合碼，避開有效房間與資料庫既有冒險房號；開始遊戲後建立正式資料庫存檔。
- **人數與控制**：支援 1～4 人，不須滿四人即可開始；每人僅控 1 名角色；初期冒險設定固定不開放調整。
- **生命週期與房主**：未開局房間全員離線 10 分鐘自動解散；房主為純房間管理者（不含已移除之職業隊長技），離線逾時依加入順序移交並支援手動轉移。
- **離線與接管**：
  - 刷新網頁可恢復有效角色控制權與進度。
  - 離線 120 秒或主動放棄後，角色開放其他玩家接管；已死亡角色須復活後始可接管。
  - 離線角色於戰鬥操作逾時後自動執行普通攻擊。
- **中途加入與替換**：營地或樓層切換時可新增角色，營地可替換死亡角色（隊伍總數不超過 4 名）；新角補足通用成長、裝備由隊伍分配。（原玩家本人重選與被替換死亡角色之資源處理標記 `PENDING_DESIGN`，見 [LOGIC_ISSUES.md](LOGIC_ISSUES.md)）

### 3.3 職業選擇與選角介面需求（`DEC-23`）
- **選角規則**：15 職業開局全開放、禁止同隊重複、點選即選、按下準備鎖定、白板開局（無初始裝備與自選額外資源）；非房主按準備、房主按開始遊戲。
- **GUI 功能分區需求**（僅規格記錄，不實作）：
  - 左側：緊密交錯排列之**六角蜂巢職業肖像矩陣**（廢除 V1 底部橫向列表）。
  - 左下：職業名稱、三圍、六角雷達圖與必要資訊。
  - 中央：未選角顯示「？」剪影，選角後顯示完整立繪；立繪左側設技能按鈕供點擊檢視。
  - 最右側：上方顯示隊友職業、名稱與準備狀態；下方為準備／開始遊戲按鈕。
  - 行動裝置：強制橫向獨立版面設計，不直接縮放桌面畫面。

---

## 4. Phase 1B — 地下城探索、遭遇與休整 (`CONFIRMED`)

### 4.1 洞穴岔路探索（`DEC-24`）
- **移除傳統 2D 地圖**：每次完成遭遇後呈現隨機 2～4 個洞穴岔路，**不公開遭遇類別**，玩家僅能透過環境、光影與場景物件判斷。
- **資訊邊界**：僅顯示目前樓層，不顯示隱藏探索深度與剩餘節點數。
- **路線決策與演出**：採票數多數決（平票由具遊戲決策權之房主或存活玩家決定）；確認後播放第一人稱洞穴行走動畫（可個別加速），抵達同步點後進入遭遇。

### 4.2 冒險篇章與混合生成（`DEC-25`）
- 支援多獨立冒險篇章，樓層數與遭遇長度依篇章與樓層獨立設計（具體數值 `BALANCE_PENDING`）。
- **混合生成**：入層時預規劃樓層主題、必要遭遇、Boss、隱藏深度與限制；探索中逐步生成岔路並於玩家選擇前確定對應遭遇（受基礎權重、歷史遭遇與進度修正），禁止刷新重抽。
- **保底與 Boss**：每層至少提供 1 次營地與 1 次商店選擇機會；達隱藏深度後進入必經 Boss 場景；樓層間設固定安全休整區。

### 4.3 遭遇類型與事件系統（`DEC-26`）
- **八大遭遇**：一般戰鬥、菁英戰鬥、寶藏、隨機事件、商店、營地、特殊設施、Boss。
- **事件能力**：支援多階段劇情、條件式選項、資源消耗、狀態變化、戰鬥觸發、跨樓層連鎖事件、事件旗標與重複出現限制。
- **決策權**：共同事件採多數決；涉及個人資源消耗須經本人確認；特定職業專屬事件選項保留未來擴充，現階段不設計。

### 4.4 營地、安全休整與商店（`DEC-26`, `DEC-27`, `DEC-28`）
- **營地**：消耗休整資源以恢復生命、整理裝備、復活死亡角色（消耗休整資源）、新增玩家或替換死亡角色。
- **樓層間安全區**：比一般營地更完整的休整，並提供**免費復活**（恢復部分生命值）。
- **商店**：全隊共享庫存、個人金幣購買、即時同步、刷新重連不重抽；金幣可互轉；不加入飢餓／口渴／探索體力；**重鑄系統暫時移除**。
- **跨遭遇狀態**：戰後延續剩餘 HP 與原則上全部戰鬥狀態（明確限戰鬥結束之職業效果與召喚物除外）；每次完成非戰鬥遭遇後結算一次適用 DOT／HOT 並消耗持續時間，探索 DOT 最低降至 `1 HP`；動畫／等待／刷新／介面操作不消耗狀態時間。

---

## 5. Phase 1C — 背包、裝備、經濟與成長 (`CONFIRMED`)

- **雙軌背包（`DEC-29`）**：隊伍背包固定 20 格＋個人背包（容量 `BALANCE_PENDING`）；戰利品先入隊伍背包由玩家自由領取（不採用需求／貪婪擲骰），歸屬個人後由個人管理（滿格處理 `PENDING_DESIGN`）。
- **金幣（`DEC-27`）**：個人持有、可互相轉移；戰鬥金幣僅由存活角色均分（餘數規則 `BALANCE_PENDING`）；個人事件可直接給予個人資源。
- **固定部位裝備（`DEC-30`）**：
  - 採固定武器／防具／飾品等部位，**專屬裝備與通用裝備共用裝備欄位**（不再設獨立專屬欄位）。
  - 普通裝隨機詞條、特殊裝固定數值與效果；專屬裝備掉落池涵蓋全部 15 職業（不限當前隊伍）。
  - 稀有度：普通 → 精良 → 稀有 → 史詩 → 傳說。
  - 戰鬥中可更換裝備，消耗相當於一次標準主動技能的 AP，每次限換 1 個部位。
  - 具體部位數、專屬裝備部位對應、同時穿戴限制、詞條池與掉落率皆為 `BALANCE_PENDING`。
- **局內成長（`DEC-31`）**：採經驗值與等級系統搭配裝備構築，保留職業原專屬資源；戰鬥 EXP 僅存活角色取得；依固定職業成長比例提升屬性（`SPD` 預設不隨等級成長，升級增加等量最大生命差額）；中途新增角色補足通用成長、裝備由隊伍分配。

---

## 6. Phase 1D — 新版核心戰鬥系統概覽 (`CONFIRMED` / 細則見 [TDD.md](TDD.md))

1. **CTB 時間軸與雙軌回合（`DEC-32`）**：導入 `SPD` 屬性與虛擬獨立時間軸（CTB），採「全局回合 Global Round ＋ 個人回合 Personal Turn」雙軌制；僅當前行動角色須確認指令（在線不限時，隊友即時可見並可預規劃）；不設通用防禦行動。
2. **AP 行動點數（`DEC-33`）**：普攻 1 AP（每個人回合限 1 次）、主動技能獨立 AP（通常 > 1 AP，同技預設每個人回合限 1 次）、消耗品與戰中換裝等同標準主動技能 AP；AP 預設不跨個人回合累積，亦不取代職業專屬資源。
3. **統一傷害／護盾／治療／生命保護（`DEC-34`, `DEC-35`）**：物理／魔法／真實三類與來源分離；固定扣除 DEF 再算抗性；真傷無視防抗可被護盾吸收；多段預設逐段獨立暴擊；同類型護盾合併為池並保留各來源獨立明細；溢出治療預設捨棄；吸血僅算主目標實際生命損失且受受治療修正／禁療影響；生命保護獨立結算。
4. **狀態、反應與召喚物（`DEC-36`, `DEC-37`, `DEC-38`）**：DOT／HOT 採全局回合計時；通用互斥群組；死亡清除全部狀態；Action / Effect / Event / Reaction 分離並設四層防循環；召喚物具獨立 `instanceId`、獨立 CTB、自動行動、自有仇恨，戰後或主人死亡全數消失。
5. **敵人 AI、仇恨與難度（`DEC-39`）**：每敵獨立 `instanceId`、CTB、AP 與仇恨表（全局回合衰減）；目標依仇恨／嘲諷／戰術加權隨機；部分公開行動預告；菁英為獨立固定設計、Boss 具多條件階段與個別控制抗性；依人數以威脅預算與人工組合調整難度（入戰鎖定，兼顧單人體驗）。
6. **死亡、復活、撤退與結算（`DEC-40`）**：HP 0 直接死亡（無瀕死）；死亡房主保留房間管理權但遊戲決策權交存活玩家；復活後 CTB 從 0 開始且不任意重置冷卻；普通戰可逃跑、全隊撤退須投票並結束冒險；最終結算僅顯示勝敗與本場獎勵（無 MVP／排行榜）。

---

## 7. Phase 1E — 劇情、演出、雲端內容與存檔 (`CONFIRMED`)

- **劇情與演出（`DEC-41`）**：獨立演出腳本與通用播放器，與核心邏輯完全隔離；多人於重要決策與階段切換同步；對話僅設播放速度（無未確認長按／點補規格）；房主可跳過純敘事但不得略過決策；斷線恢復至最近同步點。
- **雲端內容與管理控制台（`DEC-42`）**：技能數值由正式資料動態帶入文案；管理員修改成功即自動建立新版本並對新冒險生效，已開始冒險鎖定原版本；獨立管理控制台需管理者驗證且禁執行任意程式碼或覆寫核心規則。
- **存檔與恢復（`DEC-43`）**：跟隨房號，最後有效進度後保存 7 天自動刪除；採 Snapshot（戰後完整）＋ Event Log（戰中必要事件）恢復架構，嚴防重複結算與多重控制權。

---

## 8. 15 個職業規格與相容性狀態索引

全部 15 個職業之完整相容性稽核詳見 [ROLE_COMPATIBILITY.md](ROLE_COMPATIBILITY.md)；Phase 0.5 基礎規格位於 `docs/roles/{role-id}/` 與 [ROLE_MANIFEST.json](ROLE_MANIFEST.json)。

| # | 職業 | Module ID | 傷害類型 | Phase 0.5 狀態 | Phase 1F 稽核入口 |
|---|---|---|---|---|---|
| 1 | 戰士 | `warrior` | `phys` | `CONFIRMED`（`LI-02` `PENDING_DESIGN`） | [ROLE_COMPATIBILITY.md#warrior](ROLE_COMPATIBILITY.md) |
| 2 | 法師 | `mage` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#mage](ROLE_COMPATIBILITY.md) |
| 3 | 弓箭手 | `archer` | `phys` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#archer](ROLE_COMPATIBILITY.md) |
| 4 | 刺客 | `assassin` | `phys` | `CONFIRMED`（`LI-03` `PENDING_DESIGN`） | [ROLE_COMPATIBILITY.md#assassin](ROLE_COMPATIBILITY.md) |
| 5 | 吟遊詩人 | `bard` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#bard](ROLE_COMPATIBILITY.md) |
| 6 | 鍊金術士 | `alchemist` | `mag` | `CONFIRMED`（`LI-01` `PENDING_DESIGN`） | [ROLE_COMPATIBILITY.md#alchemist](ROLE_COMPATIBILITY.md) |
| 7 | 德魯伊 | `druid` | `phys` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#druid](ROLE_COMPATIBILITY.md) |
| 8 | 聖騎士 | `paladin` | `phys` | `CONFIRMED`（`LI-05` `PENDING_DESIGN`） | [ROLE_COMPATIBILITY.md#paladin](ROLE_COMPATIBILITY.md) |
| 9 | 角鬥士 | `gladiator` | `phys` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#gladiator](ROLE_COMPATIBILITY.md) |
| 10 | 觀星者 | `stargazer` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#stargazer](ROLE_COMPATIBILITY.md) |
| 11 | 織夢術士 | `dreamweaver` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#dreamweaver](ROLE_COMPATIBILITY.md) |
| 12 | 武士 | `samurai` | `phys` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#samurai](ROLE_COMPATIBILITY.md) |
| 13 | 智者 | `sage` | `phys` | `CONFIRMED`（`LI-04` `PENDING_DESIGN`） | [ROLE_COMPATIBILITY.md#sage](ROLE_COMPATIBILITY.md) |
| 14 | 卜者 | `augur` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#augur](ROLE_COMPATIBILITY.md) |
| 15 | 陰陽師 | `onmyoji` | `mag` | `CONFIRMED` | [ROLE_COMPATIBILITY.md#onmyoji](ROLE_COMPATIBILITY.md) |

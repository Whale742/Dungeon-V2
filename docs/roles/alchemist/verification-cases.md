# 煉金術士 (`alchemist`) — Golden Test 驗收規格（Phase 1F.2）

> **測試狀態**：`PENDING_VALIDATION` / `NOT_IMPLEMENTED`（僅為未來測試規格，**Phase 1 嚴禁撰寫正式測試程式碼**）。

| 案例 ID | 測試項目 | 初始狀態與固定隨機輸入 | 行動／事件 | 期望結果（傷害／治療／資源／時間／連動） | 決策 ID / 狀態 |
|---|---|---|---|---|---|
| `GT-ALC-01` | 普攻純魔傷與補血藥上限 | `M = 10`, RNG 命中 `15%` 補血藥 | 施放 `basic` (`1 AP / CD 0`) | 造成 `round(5+5)=10` 魔傷，**不附加任何 DOT 或腐蝕**；獲得 1 瓶補血藥（單次行動最多 1 瓶） | `DEC-12`, `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-02` | `alc_flask` 濺射、獨立抗性與無上限獨立 DOT | `M = 10`, 敵 `E1`/`E2`；RNG 抽中中毒、E2 命中 50% 附加且雙敵效抗未阻擋、反噬 40% 未觸發；連續 2 個個人回合施放 | 連兩回合施放 `alc_flask` (`2 AP / CD 0`) | `E1` 受 `round(5+10)=15`、`E2` 受 50% 基礎傷；兩次施放建立 2 筆獨立中毒實例（各 `round(3+5)=8`、2 次），**不刷新舊實例、無上限**，固定全局結算點統一各跳 1 次 | `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-03` | 全隊反噬、角鬥士免疫與跨戰保留 | 隊伍含煉金、角鬥士、法師；RNG 觸發 40% 反噬（燃燒 10/1 次，另測骨折 5/3 次） | 施放 `alc_flask` 後立即結束戰鬥進非戰鬥遭遇 | 煉金與法師獲固定反噬 DOT（不隨 `M` 縮放），角鬥士免疫；戰後骨折剩餘次數保留，非戰鬥遭遇結算扣血且最低留 `1 HP` | `DEC-19`, `DEC-28`, `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-04` | `alc_fate` 負面種類去重轉增益與 5 層上限 | 隊友 `P1` 帶 3 實例中毒 + 1 實例燃燒 + 1 層職業專屬資源；`P2` 無負面但有 2 層攻擊增益；RNG 抽中速度增益 | 施放 `alc_fate` (`3 AP / CD 2`) | `P1` 清除全部中毒與燃燒（職業資源不動），不同負面種類數 = `2`（3 筆中毒只算 1 種），獲 2 層速度增益（+10% SPD、200 虛擬時間，保留 CTB 相對進度）；`P2` 隨機移除 1 層攻擊增益（剩 1 層）；無直接治療 | `DEC-45`, `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-05` | 同名通用增益疊層刷新與上限截斷 | `P1` 已有 4 層防禦增益（剩 50 虛擬時間）與 2 種可清除負面；RNG 再次抽中防禦 | 施放 `alc_fate` | 防禦增益層數 `min(5, 4+2) = 5`（+15 DEF），持續時間刷新為 `200` 虛擬時間 | `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-06` | 三件專屬裝備效果與防回溯快照 | 裝備 `alc_flask`（+5 MAtk、敵 DOT `×0.75` round、次數 +1）、`alc_robe`（+20 HP、友 DOT `floor(×0.5)`）、`alc_burette`（轉化 +1 層） | 施放 `alc_flask`（含反噬骨折）與 `alc_fate`，隨後戰中卸裝 | `M=15` 敵方骨折 `round(round(2+4.5)*0.75)=round(7*0.75)=5`、次數 `3+1=4`；友軍反噬骨折 `floor(5/2)=2`、次數仍 `3`；`alc_fate` 轉化成功額外 +1 層（受 5 層上限）；卸裝不影響已掛上之 DOT 快照 | `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-07` | AP / CD / 同回合限制與卜者干涉 | `alc_fate` 在 CD 中；同回合已施放 `alc_flask` | 試圖同回合重施 `alc_flask` 或施放 CD 中 `alc_fate`；卜者觀測煉金觸發 40% 反噬 | 拒絕同回合重施與 CD 未完；卜者逆位可合法攔截 40% 反噬，但不可干涉 15% 藥水或 DOT 種類；`sg_clock` 重置 `alc_fate` CD 不刷新同回合次數 | `DEC-46`, `DEC-54`, `DEC-61` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ALC-08` | 死亡、復活、角鬥場與敵死隔離 | 敵 `E1` 死亡、`P1` 死亡後復活 | 驗證狀態清理與角鬥場暫停 | `E1` 死亡清除其 DOT；`P1` 死亡清除其身上 DOT 與通用增益；角鬥場外角色之 DOT 與通用增益暫停計時，退場恢復 | `DEC-36`, `DEC-49`, `DEC-54` / `CONFIRMED` / `NOT_IMPLEMENTED` |

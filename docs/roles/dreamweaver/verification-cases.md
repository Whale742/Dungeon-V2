# 織夢術士 (`dreamweaver`) — Golden Test 驗收規格（Phase 1F.2）

> **測試狀態**：`PENDING_VALIDATION` / `NOT_IMPLEMENTED`（本文件為未來自動化測試之規格基準，**Phase 1 嚴禁撰寫正式測試程式碼**）。

| 案例 ID | 測試項目 | 初始狀態與固定隨機輸入 | 行動／事件 | 期望結果（傷害／治療／資源／時間／連動） | 決策 ID / 狀態 |
|---|---|---|---|---|---|
| `GT-DRM-01` | 開場行動提前與低速 CTB | `SPD 80`, `AP 3`, 敵 `SPD 110` | 戰初進場；施放 `dw_butterfly` (`2 AP`) 結束回合 | 織夢術士優先行動（無免費 AP）；結束後 `Delay = (10000/80)*(2/3) = 83.33` 虛擬時間回歸正常 CTB；復活／換裝／`sg_clock` 均不重觸開場優先 | `DEC-45`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-02` | 普攻公式與四混淆機率／刷新 | `M = 10`（無紡錘），固定 RNG 命中 `50%` 並抽中 `dissociate`；再抽 `nightmare_weak` | 普攻兩次（不同個人回合） | 每次造成 `round(4+6)=10` 魔傷；`dissociate` 持續 `200` 虛擬時間；`nightmare_weak` 使敵 `maxHp` 與 `hp` ×0.9（不視為傷害），重施僅刷新不重複 ×0.9，兩混淆獨立計時 | `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-03` | 解離與智者暴露互斥 | 敵 `E1` 同時帶 `dissociate`（剩 150）與 `sage_exposed`（剩 80） | 隊友以非方程攻擊 `E1` | 僅套用一份 `+10%` 易傷，不得疊加為 `+20%` 或 `×1.21`；`sage_exposed` 先到期後 `dissociate` 仍維持至滿 200 | `DEC-17`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-04` | 蝴蝶夢境美夢／惡夢與多敵隔離 | 敵 `E1`、`E2` 存活；RNG 固定 `0.30`（美夢）於 `E1`；另組 RNG `0.80`（惡夢）於友軍 `P2`（有 15 護盾） | 施放 `dw_butterfly` (`2 AP / CD 3`)；敵攻 `P2` 原始傷 20；隊友攻 `E1` 原始傷 20 | 單次施放只骰一次不逐段重骰；`E1` 轉治療 20 且不影響 `E2`（`instanceId` 隔離）；`P2` 受 20 真傷，先扣 15 護盾、實際扣 5 HP | `DEC-11`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-05` | 夢境轉換來源排除與閃避先判 | 友軍弓箭手具 `nightmare`（40% 閃避）；另有狂亂反噬 10% 生命支付、荊棘盾反傷 | 敵攻（RNG 觸發閃避）；狂亂反噬到期；反傷觸發 | 閃避成功不觸發惡夢轉換；狂亂反噬與反傷皆排除轉換；DOT 與多段傷害正常轉換 | `DEC-51`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-06` | 虛假夢境比例公式與覆蓋 | 樓層 7（5 層區間 6~10），4 人存活；RNG 固定 `shallow`（樓層 6）後重施抽 `lone`（1 人） | 施放 `dw_false_dream` (`2 AP / CD 4`) 兩次 | 依 V1 `getFloorDifficultyMultiplier` 精確計算 `hpScale`/`atkScale`，保持 HP 比例不改 DEF，不視為治療／傷害；新虛假覆蓋舊虛假，到期依比例還原 | `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-07` | 莫比烏斯的織機換裝與每全局回合 15% 上限 | 裝備 `dw_loom`；友軍 `P2`（`maxHp 100`, `hp 60`）身上有 `nightmare` | 戰中裝上／卸下 `dw_loom`；單全局回合內 `P2` 連續受 4 次惡夢實際 HP 損失 | 裝上全隊 `maxHp +20` 不免費加 `hp`、不可疊加，卸除僅截斷超上限；前 3 次各療 `5%`（達 `15%` 上限），第 4 次不治療；無超量轉盾；全盾吸收無實損時不觸發 | `DEC-47`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-08` | 命運的紡錘、偽史古卷與 AP/CD/同回合限制 | 裝備 `dw_spindle`（+3 MAtk, 75%）與 `dw_history`（+100 虛擬時間） | 1 個人回合內試圖連施兩次 `dw_butterfly` 或 AP 不足施放 `dw_false_dream` | 拒絕同回合重施與 AP 不足；成功施加之夢境持續 `300` 虛擬時間；`sg_clock` 重置 CD 後仍不可於同個人回合重施 | `DEC-46`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-DRM-09` | 死亡、復活、角鬥場與戰後清理 | 敵 `E1` 帶夢境；織夢死亡後復活；角鬥士拉 `E2` 進場 | 測試死亡／復活／進出角鬥場／戰後結束 | `E1` 夢境不因織夢死亡提前中止；角鬥場外計時暫停退場恢復；戰後全數夢境與虛假倍率清除還原 | `DEC-49`, `DEC-53` / `CONFIRMED` / `NOT_IMPLEMENTED` |

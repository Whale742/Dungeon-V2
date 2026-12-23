# 戰士 (`warrior`) — Golden Test 驗收規格（Phase 1F.2）

> **測試狀態**：`PENDING_VALIDATION` / `NOT_IMPLEMENTED`（僅為未來測試規格，**Phase 1 嚴禁撰寫正式測試程式碼**）。

| 案例 ID | 測試項目 | 初始狀態與固定隨機輸入 | 行動／事件 | 期望結果（傷害／治療／資源／時間／連動） | 決策 ID / 狀態 |
|---|---|---|---|---|---|
| `GT-WAR-01` | 基礎公式與受擊疊層資格／上限 | `HP 120, ATK 8, DEF 12`, `warriorStacks = 14`, 持 30 護盾 | 受敵直傷（全盾吸收）、敵 DOT、智者混亂自傷、煉金友軍反噬、死亡再復活、戰鬥結束 | 敵直傷（含全盾吸收）使層數升至上限 `15`；後續敵 DOT 不超過 15；智者混亂與煉金友軍反噬不疊層；死亡復活保留 `15` 層；戰後清零 | `DEC-15`, `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-02` | `w_strike` 80%/20% 分支與 2 全局回合減傷 | `P = 8, DEF = 12`；分別固定 RNG 命中 80% 成功與 20% 失敗 | 施放 `w_strike` (`2 AP / CD 2`) | 成功造 `round(4+8+6)=18`；失敗造 `round(1+4)=5` 並附下回合 `+20%` 易傷；兩種結果皆獲 `60%` 直接減傷持續 `200` 虛擬時間 | `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-03` | `w_counter` 單次返還、最高貢獻敵選標與防遞迴 | `warrior_resolve` 有效；敵 `E1` 造 10 實損 + 15 盾吸收（共 25），敵 `E2` 造 12 實損；第 1 全局結算點後 `E1` 死亡 | 經過第 1、第 2 固定全局結算點 | 第 1 結算點 0 AP 對 `E1` 造成基礎 `25` 物傷，**不可形成遞迴反擊**，已返還量清空；第 2 結算點若無新傷害則不觸發（若無存活敵則清累積） | `DEC-11`, `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-04` | `w_shield` 龜裂、1 全局回合與角鬥士轉鼓舞 | `H = 120`，隊友含角鬥士；RNG 觸發 25% 龜裂 | 施放 `w_shield` (`3 AP / CD 2`) | 全隊獲 `round(0.4×120)=48` 護盾持續 `100` 虛擬時間；龜裂使 CD 變 `3`；角鬥士轉為鼓舞（`min(20, floor(48/2))` 繼承 100 虛擬時間）；卜者逆位可攔截龜裂 | `DEC-49`, `DEC-56`, `DEC-61` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-05` | `w_greatsword` 單體重劈、共享欄位 CD 與副手互斥 | 剛施放 `w_shield`（CD 剩 2）；嘗試戰中換裝 `w_greatsword` 或同時裝 `w_thorn_shield` | 換裝並檢視二技 CD 與互斥 | 拒絕同時裝備雙手劍與副手 `w_thorn_shield`；換裝後 `w_cleave` 繼承剩餘 CD `2`（不得重置）；可用時 `2 AP / CD 2` 單體造 `round(8+P+0.75DEF)` | `DEC-30`, `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-06` | `w_thorn_shield` 破盾反傷上限 25 與被動 CD 3 | 裝備 `w_thorn_shield`、持 60 一般護盾；敵單次攻造成 80 傷擊破護盾（盾吸收 60） | 敵攻破盾；後續測試護盾自然到期與額外行動 | 觸發 `min(25, 60×50%) = 25` 物理反傷，無遞迴，不觸發夢境轉換；進入被動 CD `3` 正常個人回合（額外行動不減 CD）；護盾自然到期或被移除不觸發 | `DEC-53`, `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-WAR-07` | AP / CD / 同回合限制與 `sg_clock` 邊界 | `w_strike` 處於 CD 2；`sg_clock` 重置 CD | 同個人回合試圖重施 `w_strike` | CD 歸零不刷新同個人回合限施 1 次與 AP | `DEC-46`, `DEC-52`, `DEC-56` / `CONFIRMED` / `NOT_IMPLEMENTED` |

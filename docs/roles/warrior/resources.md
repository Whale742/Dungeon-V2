# 戰士 (`warrior`) — 專屬資源與狀態生命週期

| 資源 / 狀態 | 初始值 | 增加條件 | 消耗 / 清除條件 | 上下限 | 跨回合 / 戰鬥 / 樓層 / 死亡 | 可否淨化 | HUD 需求 |
|---|---|---|---|---|---|---|---|
| `warriorStacks`（受傷攻擊） | `0` | 受非 `sage_confusion` 傷害事件（含護盾吸收）`+1`（或 `hpEvents`） | 戰鬥重置／勝利／結束清零 | `0..15` | 回合間保留；戰中死亡復活不清除；戰後清零 | 否 | 顯示 `受傷攻擊 +N/15` |
| `warrior_resolve`（堅定） | 無 | 施放 `w_strike` | 持續 `3` 回合（`until = battleRound + 2`）或戰後清零 | 單層刷新 | 跨回合保留至到期 | 否 | 顯示減傷 60% 狀態圖示 |
| `warriorRoundDamage` | `0` | 持有 `warrior_resolve` 承傷累計 `hpDmg + tempAbsorbed` | 回合初與 `w_counter` 結算後歸零 | `>= 0` | 不跨回合 | 否 | 內部累計值 |
| `warriorVulnerableTurns` | `0` | `w_strike` 20% 失衡於回合末轉入 | 持續 `1` 回合（+20% 承傷）；`alc_fate` 與死亡可清除；`antidote` 未清除 | `0..1` | 僅維持 1 回合 | `alc_fate` 可清 | 易傷狀態圖示 |
| `p8Shields[kind='warrior']` | 無 | 施放 `w_shield` | 下回合 `p8RoundStart` 到期、被擊破或死亡 | `>= 0` | 僅當回合有效 | 否 | 分層血條護盾段 |

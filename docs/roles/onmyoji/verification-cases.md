# 陰陽師 (`onmyoji`) — Golden Test 驗收規格（Phase 1F.2）

> **測試狀態**：`PENDING_VALIDATION` / `NOT_IMPLEMENTED`（僅為未來測試規格，**Phase 1 嚴禁撰寫正式測試程式碼**）。

| 案例 ID | 測試項目 | 初始狀態與固定隨機輸入 | 行動／事件 | 期望結果（傷害／治療／資源／時間／連動） | 決策 ID / 狀態 |
|---|---|---|---|---|---|
| `GT-ONM-01` | `onm_talisman` V1 公式、繞過效抗與 10 符上限 | `M = 12`, 敵 `E1` 具 `90%` 效果抗性且已有 9 張符、敵 `E2` 0 張符 | 施放 2 次 `onm_talisman` (`2 AP / CD 0`) 於 `E1` | 每次基礎傷 `round(2+18)=20`（非舊檔 `8+M`）；第 1 次繞過效抗貼上第 10 張符；第 2 次因已滿 10 張不貼符；`E2` 符數仍 0（`instanceId` 隔離） | `DEC-11`, `DEC-62` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ONM-02` | 五鬼符咒效果（敵霸／封勁／蝕體／惑心／抽髓） | 敵 `E1`（`maxHp 200`, 雙抗 `10%`, 持 15 護盾）帶 `blind`, `corrode×2`, `drain×2`, `confuse`, `seal`；卜者施凶兆 +10% | 貼第 3 張 `drain` → 敵出手 → 隊友攻敵 | `blind` 降雙抗至下限 `0%`（非負）；貼新 `drain` 觸發 3 張合計 `floor(10)×3×1.1=33` 真傷（敵盾先吸 15、實扣 18，不降 `maxHp`）；`corrode×2` 非方程易傷 `+50%`；`confuse` 反噬 `50%～100%`；`seal` 攻擊傷歸 0 | `DEC-62` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ONM-03` | 敵正常個人回合初 6 步老化、掉落率上限 70% 與額外行動不老化 | `E1` 帶 7 張符（初始 0%）；測無狩衣（+10pp）與裝備 `onm_kariginu`（+5pp）；敵獲額外行動 | 敵進入正常個人回合初 → 敵獲額外行動 | 依 6 步驟：判掉落 → 移除 → 存留漲掉落率（上限 70%） → 不重複抽最多 5 張重觸 → 更新有效集合 → 敵行動；額外行動不觸發老化；卜者不可干涉老化 | `DEC-61`, `DEC-62` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ONM-04` | `onm_detonate` CD 2、八咫鏡 +2N 與先算易傷再清全符 | `M = 17`（含 `onm_brush` +5）、裝備 `onm_mirror`；`E1` 共 8 張符（其中有效集合含 2 張 `corrode` 與 1 張 `blind`） | 施放 `onm_detonate` (`3 AP / CD 2`)；次次對 0 符敵施放 | 基礎傷 `round(0.75×17×8) + 2×8 = 102 + 16 = 118` 魔傷，**先套用有效 `corrode` (+50%) 與 `blind` (-20pp) 結算**，隨後清除全部 8 張符（含未抽中 3 張）；進 `CD 2`；0 符時傷害 `0` | `DEC-62` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-ONM-05` | 三件專屬裝備唯一性與 `onm_brush` 25% 貼符 | 嘗試重複裝 2 件 `onm_brush`；普攻命中 RNG 25% | 檢查裝備唯一性與普攻貼符 | 三件皆 `unique: true` 不可疊加；`onm_brush` 提供 `+5 MAtk` 且普攻 25% 貼隨機符；`onm_kariginu` 提供 `+20 HP` | `DEC-62` / `CONFIRMED` / `NOT_IMPLEMENTED` |

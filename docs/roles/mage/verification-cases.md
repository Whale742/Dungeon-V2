# 法師 (`mage`) — Golden Test 驗收規格（Phase 1F.2）

> **測試狀態**：`PENDING_VALIDATION` / `NOT_IMPLEMENTED`（僅為未來測試規格，**Phase 1 嚴禁撰寫正式測試程式碼**）。

| 案例 ID | 測試項目 | 初始狀態與固定隨機輸入 | 行動／事件 | 期望結果（傷害／治療／資源／時間／連動） | 決策 ID / 狀態 |
|---|---|---|---|---|---|
| `GT-MAG-01` | `m_blast` 75% 成功與 25% 失誤走火自傷 | `M = 15`, 敵 `E1`/`E2`, 法師持 6 護盾；RNG 分別測 75% 成功與 25% 失誤 | 施放 `m_blast` (`3 AP / CD 2`) | 成功：`E1` `45`、`E2` `15`（皆走統一管線）；失誤：`E1` `10`、`E2` `4`，自身受 `10` 真傷（盾吸收 6、實際扣 4 HP，不觸發敵擊被動）；卜者逆位可攔截失誤 | `DEC-08`, `DEC-58`, `DEC-61` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-MAG-02` | `m_drain` 隨機範圍、實際 HP 損失吸血與無超量轉盾 | `M = 15`, 法師 `HP 75/80`, 敵 `E1` 剩 `15 HP` + `10 護盾`；RNG 擲出傷害 `40` | 施放 `m_drain` (`2 AP / CD 2`) | 範圍 `1～50` 命中 `40`；敵盾吸 10、實際 HP 損失 `15`（溢出 15 不計）；自療 `round(0.2×15)=3`（達 `78/80`）；滿血時溢出捨棄無護盾 | `DEC-13`, `DEC-47`, `DEC-58` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-MAG-03` | `m_amulet` 正常回合重骰與額外行動不重骰 | 裝備 `m_amulet`（`+20 HP`）；第 1 正常回合 RNG 擲出 `7`；觸發額外行動；進入第 2 正常回合 RNG 擲出 `3` | 觀察兩個正常回合與額外行動間臨時魔攻 | 第 1 回合臨時魔攻 `7`（不疊加）；額外行動維持 `7` 不重骰；第 2 正常回合初刷新為 `3` | `DEC-58` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-MAG-04` | `m_robe` 追加真傷上限、群療與合法目標檢查 | 裝備 `m_robe`（`HP -20, MAtk +20`, `M=35`）；敵 Boss `maxHp 1000` 持 `10 盾`；另測主目標 `untargetable` 與法師反噬死亡 | 施放 `m_blast` (`3 AP`) 與 `m_drain` (`2 AP`) | 追加真傷 `min(floor(100), round(52.5)) = 53`（每主動技限 1 次不疊加）；敵盾吸 10、實損 `43`；每名存活隊友療 `floor(0.5×43)=21`（無轉盾）；主目標不可指定／死亡或法師反噬死亡時均不觸發 | `DEC-13`, `DEC-47`, `DEC-58` / `CONFIRMED` / `NOT_IMPLEMENTED` |
| `GT-MAG-05` | AP / CD / 同回合限制與 `m_wand` | 裝備 `m_wand`（`+15 MAtk`）；同回合剛施放 `m_drain`（`2 AP`） | 剩 `1 AP` 僅能普攻；`sg_clock` 重置 CD 後試圖同回合重施 `m_drain` | `m_wand` 不附加降魔抗；AP 不足拒施 `m_blast`；CD 重置不刷新同回合次數與 AP | `DEC-46`, `DEC-58` / `CONFIRMED` / `NOT_IMPLEMENTED` |

# 戰士 (`warrior`) — 跨職業交互與相容性

> **規格狀態**：`CONFIRMED`（`DEC-15`, `DEC-49`, `DEC-56`, `DEC-61` / 實作狀態：`NOT_IMPLEMENTED`）

## 1. 已確認之跨職業交互
- **角鬥士 (`gladiator`)**：`w_shield` 賦予角鬥士之護盾依新版規則轉為鼓舞（盾量 `÷2`，繼承 1 全局回合，總上限 `+20`）。
- **卜者 (`augur`) — 白名單（`DEC-61`）**：`w_strike` 20% 失敗與 `w_shield` 25% 龜裂皆**允許**卜者逆位干涉。
- **智者 (`sage`)**：智者混亂自傷屬於非敵方攻擊（`DEC-15`），**不觸發**戰士 `warriorStacks` 與 `w_counter` 累積。
- **煉金術士 (`alchemist`)**：友軍反噬 DOT 屬於友軍來源，**不觸發**戰士 `warriorStacks` 與 `w_counter`；但**敵方施加之 DOT** 計入 `warriorStacks`。
- **織夢術士 (`dreamweaver`)**：`w_counter` 屬反擊（可被 `dw_butterfly` 轉換）；`w_thorn_shield` 屬反傷（`reflect`，**排除**夢境轉換）。
- **觀星者 (`stargazer`)**：`w_counter` 反擊與 `w_thorn_shield` 反傷皆不形成遞迴；`sg_clock` 可縮短／重置 `w_strike`/`w_shield`/`w_cleave` CD，但不影響 `w_thorn_shield` 被動 CD（或需於 `TDD-014` 明確區分主動技 CD 與裝備被動 CD）。

## 2. 尚待跨系統確認（`PENDING_DESIGN`）
1. **`w_counter` 多敵累積貢獻並列選標順序**：兩名敵人對戰士累積傷害完全相同時之固定排序（`TDD-009`）。
2. **多全局結算點順序（`DC-21`, `TDD-007`）**：戰士 `w_counter` 與武士全局反擊、觀星者 `sg_cloak`、詩人 `b_robe`、DOT／HOT 同時於全局結算點觸發之先後順序。
3. **`warriorVulnerable`（失衡 `+20%` 易傷）確切計時軌**：對齊「至下個正常個人回合」或「1 完整全局回合」，待 `TDD-007` 確認。

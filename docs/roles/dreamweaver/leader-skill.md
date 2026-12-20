# 織夢術士 (`dreamweaver`) — 隊長技能規格

## 美夢成真（`leader_dreamweaver`）
- **類型**：`PASSIVE`（`game/constants.js:2167-2174`）
- **實際效果**（`role-mechanics.js:807-809`）：僅強制 `dw_butterfly` 對敵為 `nightmare`、對友為 `dream_heal`（不影響普攻 `frenzy_backfire` 或 `dw_false_dream`）。
- **遺留死碼**（`Room.js:5214-5217`）：舊主動「共夢契約」（`dreamDamageDelayActive` 延遲 50% 承傷）無法觸發。

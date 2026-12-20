# 卜者 (`augur`) — 被動技能規格

## 命運觀測、命運加護與感應式諭示牌（`role-mechanics.js:260-420`）
- **自動選標順位**：戰初（或目標陣亡時於回合初）依 `p1(法/智/刺/武/弓/鍊) → p2(詩/戰/聖) → p3(角/德/觀/織/陰) → 自身` 隨機挑選存活隊友。
- **命運加護（`applyFateBlessing`）**：累加所有觀測該隊友之存活卜者，每位提供 `(bindingRound ? 0.25 : 0.20) + 0.05 * count(aug_amethyst)`，結果 `Math.round(base * (1 + bonus))`。
- **逆位攔截（`interveneNegative`）**：每回合限 1 次干涉；當 `baseChance - min(baseChance, M_red) <= roll < baseChance`（`M_red = 20/25`）時成功攔截，亮起逆位牌並背負 `debt = min(20, D)`（裝備 `aug_gilded_box` 減 5，下限 5）。
- **正位增益（`intervenePositive`）**：每回合限 1 次干涉；將正面機率提升 `+(15/20 + (gilded ? 5 : 0))pp`（上限 100%），無論成功與否皆消耗當回合干涉次數並亮起正位牌。
- **命債（`augurFateDebts`）**：總上限 `60`；預設 `battleRound + 2` 回合末到期（`aug_forbidden_tome` 縮短為 `battleRound + 1`）。施加於卜者之一般治療會優先 1:1 償還最舊命債（不觸發魔典）。到期時若敵人仍存活，直接從 `p.hp` 扣除到期總額（穿透護盾／減傷／邊界鎖血，可致死）。

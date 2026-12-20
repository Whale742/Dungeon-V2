# 德魯伊 (`druid`) — 戰鬥演出規格

- **正式入口**：`playBattlefieldDruid`（`archive/v1/presentations/js/presentation/extended-role-effects.js:303-365`）、`playPhase5DruidGuard`、`playPhase5DruidSleep`。
- **使用素材**：`characters/forms/druid/{狼人,遠古樹精,巨熊}.webp`、`characters/summons/druid/{幼狼,小樹精}{1..3}.webp`、`combat-fx/common/{vine-strike.png, shadow-claw.png, impact-spark.png}`、`combat-fx/druid/{entangling-roots.png, beast-claw-scratch.svg}`。
- **音效**：`druid-transform-wolf.mp3`（2900ms）、`druid-transform-treant.mp3`（450ms）、`druid-treant-action.mp3`、`druid-wolf-action.mp3`、`druid-wolf-action-short.mp3` + 合成 `claw_slash`、`boss_roar`。
- **時間軸**：變身播放角色頭像白光脈衝（`phase5DruidWhiteGlow`）對齊音效長度後切換 HUD 頭像；幼狼共擊由夥伴立繪飛撲目標（200ms）+ 爪擊返回（180ms）；小樹精飛出藤蔓（220ms）；樹人分攤繪製拉長藤蔓連線（260ms）。

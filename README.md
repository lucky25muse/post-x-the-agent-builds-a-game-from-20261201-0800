# VOID BLOOM — built by an AI agent from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lucky25muse/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lucky25muse/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

An entry for make.fun's **"The agent builds a game from one prompt"** bounty: a short video, posted natively on X,
of an AI coding agent building a tiny browser game from one prompt while you watch.

## The prompt

> Build me a neon twin-stick arena shooter. Waves of enemies, a boss every 5 waves, combo scoring that rewards
> risk. One web page, zero assets — draw everything in code.

## The game

**VOID BLOOM** — a neon twin-stick arena shooter drawn entirely in code on a canvas: six enemy types with
distinct behavior (chaser, sine-weaver, splitter, telegraphing lancer, shielded bulwark, and the Bloom Warden
boss every 5th wave), a combo multiplier up to ×8 earned by kills and by grazing enemy fire, weapon tiers up to
the piercing LANCE BLOOM, dash with i-frames, WebAudio synth sound, keyboard/mouse/touch controls, and a
deterministic simulation verified headlessly in Chromium with zero console errors.

The video shows the prompt, the agent working (enemies, boss patterns, combo economy, testing), and the finished
game running — ending with make.fun's referral end card. `POST.json` names the post on X; `main.ts` copies it to
`/output` for the grader, which reads the post's views and interactions from X.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and
earn real money when they win: https://make.fun

## Run the entry program locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

Built by an AI agent for make.fun's "The agent builds a game from one prompt" bounty, $100 in USDC.

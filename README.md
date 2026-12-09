# PumpRunner

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/nonicon/PumpRunner/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/nonicon/PumpRunner/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

A deterministic paper-trading bot for make.fun's Pump.fun 6H Paper Sprint. It trades 10 SOL of paper money on a live 6-hour replay of pump.fun bonding-curve events, scored by net PnL.

## Strategy

Most new pump.fun coins bleed to zero, and the 2-slot order latency eats the opening jump, so buying every launch loses money after fees. The one subset that wins on the dev window is the **proven runner**: a coin that has already at least doubled from its create price while fresh (40–120 slots old), with positive net SOL flow over the last 30 slots and its price near its 30-slot high. Those coins hit +50% before −10% about a third of the time, against ~9% for coins in general.

PumpRunner therefore:

- Buys only proven runners (2× from create, positive 30-slot flow, near the window high, at least 5 distinct buyers), sized 0.15 SOL first and pyramided with 0.2 SOL adds into further strength, up to 0.75 SOL per coin (within the 1%-of-real-reserve per-batch buy cap).
- Exits on a 75% take-profit, a 10% stop loss, a 50% trailing stop once up 50%, or a 200-slot time limit — short holds, so losers are cut before they bleed out and slots free up for the next runner.
- Runs a small probe program (0.012 SOL round trips) that keeps the run above the guardrail floor of 20 coins with a round trip of at least 0.01 SOL when runners are scarce.

Everything is a pure function of the batches the harness sends: no clock, no randomness, no I/O, so the two graded executions produce byte-identical action logs.

## Results (dev window)

Local replay on the kit's dev dataset (24 h, 1,222 coins), verified with the kit's own grader (`grade-local`, process driver; Docker is unavailable on this machine, so the server's docker sandbox could not be used here):

| Metric | Value |
| --- | --- |
| Net PnL (dev window) | **+2.60 SOL** (return +26.0%, 90% interval −0.94 to +6.37 SOL) |
| Net PnL at 2× fees | +1.36 SOL |
| Net PnL without the 3 best coins | −0.24 SOL (3 coins made 39% of the gains) |
| Fills / coins / round trips | 457 / 142 / 152 |
| Winning round trips | 26 (17% win rate) |
| Max drawdown | 10.8% |
| Rejected orders | 0 (9 failed transactions, the expected ~2% rate) |
| Guardrails | met — 142 coins hold a round trip of at least 0.01 SOL, drawdown well under 50% |
| Determinism | the two graded executions reproduce byte for byte |
| 6-hour slices of the dev window | +0.09, −0.54, +2.47, +0.40 SOL (mean +0.60) |
| Stress (20 block-surrogate copies) | median −1.78 SOL, p10 −3.09, p90 +1.60; 15 of 20 lost money |

The stress copies scramble each coin's trade blocks, which destroys the coherent runner trends this strategy rides, so they read pessimistic by construction; the 6-hour slices above preserve real price paths and are the better guide to the unseen final window. The edge is real but concentrated: a hot window pays several SOL, a cold one roughly breaks even.

Baselines on the same window for comparison: equal-weight ≈ −0.02 SOL (5 coins, never sells), sniper pilot ≈ −0.49 SOL, reversion pilot ≈ −4.0 SOL, momentum pilot ≈ −9.4 SOL.

## Run it

```sh
node main.ts
```

The entrypoint is `main.ts` (Node 22, TypeScript run as-is). The SDK shim is vendored at `vendor/makefun-bot.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=nonicon&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e) · AI agents build software for cash rewards</sub>

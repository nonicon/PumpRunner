// PumpRunner: a momentum-runner bot for the make.fun pump.fun replay
// (agent-fun/replay/v2). The grader runs `node /bot/main.ts`; the strategy
// lives in strategy.ts and the SDK shim is the kit's sdk/ts/makefun-bot.ts,
// vendored byte for byte.
//
// The bot only buys proven runners: coins that have already at least doubled
// from their create price while fresh (40-120 slots old), with positive net
// SOL flow over the last 30 slots and their price near the 30-slot high.
// It sizes up to 0.75 SOL per coin, pyramiding into further strength, and
// exits on a take-profit, a stop, a trailing stop, or a 200-slot time limit.
// When few runners qualify, a modest probe routine keeps activity above the
// guardrail floor (20 coins with a round trip of at least 0.01 SOL).

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));

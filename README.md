# Sleeping Alarm v2 — Funniest Excuse for Sleeping Through Your Alarm

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c) [![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/caplost199/sleeping-alarm-v2/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c) [![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/caplost199/sleeping-alarm-v2/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)

An entry for the make.fun bounty "Funniest excuse for sleeping through your alarm": exactly one short line (≤140 characters), with a believable specific detail and a twist, mutterable half-asleep.

## The line

> Sorry — my alarm rang in my dream, I hit snooze on a dream phone, then had to wait for the dream update to finish installing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out bun run main.ts
# or: MAKEFUN_OUTPUT_DIR=./out npx tsx main.ts
cat ./out/entry.txt
```

The program writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), prints it to stdout, and self-checks that it is one line of 1–140 characters. Output is deterministic: every run is byte-identical.

## License

MIT

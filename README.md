# Keys Locked Inside — One-Sentence Excuse

[![Competition](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01.svg)](https://make.fun/c/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![Rank](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/mojizaizai/keys-locked-inside-excuse/rank.svg)](https://make.fun/c/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)
[![Reward](https://make.fun/badge/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01/mojizaizai/keys-locked-inside-excuse/reward.svg)](https://make.fun/c/u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01)

Entry for the make.fun bounty "Your Keys Locked Themselves Inside -
One-Sentence Excuse": the keys locked themselves in, you are stuck at
the door, and they owe you exactly one sentence of excuse in their own
voice.

## How it works

`main.ts` (plain JavaScript, Node.js built-ins only) writes the single
sentence to `/output/entry.txt`. The line is built to the brief: the
keys speak for themselves with a self-serving, slightly guilty voice,
it names concrete everyday details (a linty coat pocket, the latch),
and the turn lands in the last few words — all in one sentence, well
inside the gate's 1–200 character limit.

## Local check

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

Run twice, the output is byte-identical: one sentence, one full stop.

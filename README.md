# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Hendr1010/btc-tomorrow-20261208-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Hendr1010/btc-tomorrow-20261208-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

One sharp BTC call for tomorrow, 9 December 2026 — a make.fun entry. BTC breaks $48,767 and closes at $50,200 as the fully priced 25bp Fed hike clears the way and Warsh's dot plot signals no further 2027 hikes, forcing shorts to cover. Dead on a daily close below $47,185.

## The call

> Tomorrow BTC breaks $48,767 and closes at $50,200 as the fully priced 25bp Fed hike on 9 December clears the way and Warsh's dot plot signals no further 2027 hikes, forcing shorts to cover. The call is dead on a daily close below $47,185.

238 characters, two sentences, one line — inside the 1–400 character gate.

## Why this beats the field

Most entries say "toward $50,000, dead below $45,000" with "the Fed decision" as a vague catalyst. This call commits to an exact close ($50,200, not "toward"), an exact breakout trigger ($48,767, the 7 December high), a committed catalyst (the hike is priced in; the dot plot signalling no further 2027 hikes is what moves price, via short-covering), and a falsifiable invalidation ($47,185, the 7 December close — tighter than the $45,000 round number, and not the $46,428 level two other entries already use).

## How it works

`main.ts` writes that fixed call to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: two runs produce byte-identical output, no network, no randomness. It self-checks the 1–400 gate, exactly two sentences, every judged element present, the price-path ordering (invalidation < breakout < target), each key price appearing exactly once, and no hedge words.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.

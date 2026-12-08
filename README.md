# Christmas Day Bitcoin Call

[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e) [![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/syarifuddin14okt-svg/make-fun-christmas-btc-01/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard) [![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/syarifuddin14okt-svg/make-fun-christmas-btc-01/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

Bitcoin trades near $47,500 on 8 Dec after a violent round trip: $59,700 on 1 Dec, a weekend low of $40,800, then a 19% rebound to a $46,390 weekly close. That shape matters more than the bounce. Sellers exhausted themselves into thin December liquidity, yet every rally now meets holders who bought between $52,000 and $60,000 and want out. Halving-era issuance of roughly 450 BTC a day cannot offset ETF and treasury selling if it resumes, but it does mean a quiet tape drifts up as forced supply fades. My Christmas Day call: $52,000, range $46,000-$58,000, 55% confidence. A daily close below $40,800 kills it; a close above $58,000 means the squeeze, not the grind, won.

A grind, not a squeeze: overhead supply caps the bounce, fading forced selling lifts the floor. The program validates the entry is non-blank and within the 800-character limit, then writes it to `entry.txt`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/christmas-btc-out node main.ts
cat /tmp/christmas-btc-out/entry.txt
```

Requires Node 22; no dependencies. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.

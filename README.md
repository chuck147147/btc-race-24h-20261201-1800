# Quiet Current

[![make.fun · btc-race-24h-20261201-1800](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/chuck147147/btc-race-24h-20261201-1800/rank.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/chuck147147/btc-race-24h-20261201-1800/reward.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)

A deterministic, long-only CBBTC/USDC bot for the make.fun 24-hour race. It uses 24/90-bar EMAs for trend participation, buys only after a 0.10% separation, and limits each position to 20% of equity. It exits on a trend reversal, a 3% hard stop, or after 240 bars. Orders are decided from closed bars and fill at the following open. There is no clock, network, environment, or random input.

## Development-window grade

Official `grade-local --driver process`, on the kit's 1,440-bar dev window. The grader ran two executions and its L1 regrade reproduced the action log byte for byte.

| Metric | Result |
| --- | ---: |
| Net PnL | **+5.464011 USDC** |
| Trades | 8 |
| Max drawdown | 0.290% |
| Quarter splits (official per_block) | +4.154 / +1.901 / +1.277 / −1.868 USDC |

The previous configuration scored +2.069 USDC, with Q4 at −1.158 USDC. Q4 remains negative in this result, and the sample is only 8 trades. The 3% stop does not bind in the dev window; exits are trend-flip or max-hold driven. The unseen race window can behave differently; its guardrails cannot be confirmed in advance.

## Robustness search notes

The official grader's `per_block` results are **+$4.154, +$1.901, +$1.277, and −$1.868 USDC**. The final quarter remains negative, and the result comes from only 8 trades, so it is not evidence of universal robustness. The previous configuration scored +$2.069 USDC overall, with Q4 at −$1.158 USDC. The 3% stop never binds in the dev window; exits are driven by trend flips or the 240-bar max hold.

The entry source is written for Node 22 and uses the unmodified SDK shim copied byte for byte under `vendor/`.

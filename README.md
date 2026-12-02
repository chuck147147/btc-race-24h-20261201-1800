# Quiet Current

[![make.fun · btc-race-24h-20261201-1800](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/chuck147147/btc-race-24h-20261201-1800/rank.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/chuck147147/btc-race-24h-20261201-1800/reward.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800)

A deterministic, long-only CBBTC/USDC bot for the make.fun 24-hour race. It uses a 24-bar EMA to confirm direction against a 60-bar EMA, buys only after a 0.10% separation, and limits each position to 10% of equity. It exits on a trend reversal, a 3% hard stop, or after 360 bars. Orders are decided from closed bars and fill at the following open. There is no clock, network, environment, or random input.

## Development-window grade

Official `grade-local --driver process`, on the kit's 1,440-bar dev window. The grader ran two executions and its L1 regrade reproduced the action log byte for byte.

| Metric | Result |
| --- | ---: |
| Net PnL | **+2.068907 USDC** |
| Trades | 8 |
| Max drawdown | 0.1687314% |
| Sharpe (per bar) | 0.026187527 |
| Fees | 0.321439 USDC |
| Net PnL at 2x fees | +1.746881 USDC |

The dev profitability gate passes. The grader's trade and drawdown guardrails also pass on dev. The unseen race window can behave differently; its guardrails cannot be confirmed in advance.

## Robustness search notes

I compared 3,240 modest-sized EMA trend variants over fast spans 3/6/12/24, slow spans 36/60/90/144/220, entry bands 0–0.10%, 10–30% sizing, and several exit buffers, stops, and holding limits. No tested trend variant was positive in all four restarted quarters. The selected neighborhood gave a positive full-window score with limited exposure and drawdown; the fourth quarter remained negative, so it is not evidence of universal robustness.

For reference, the small local slice simulator estimated restarted-quarter PnLs at approximately **+$1.94, +$0.17, +$0.76, and −$0.87 USDC**, in order. These are approximate split estimates, not official grader scores; the official grader graded only the full dev window. Neighbor estimates in that simulator were: fast 21 / slow 60 / 0.10% band, +$2.30 full and quarters +$1.99/+0.73/+0.68/−$0.93; fast 24 / slow 66 / 0.10% band, +$2.15 full and +$1.94/+0.56/+0.76/−$0.84. The official result for the chosen settings was +$2.07, demonstrating the limits of the lightweight slice model.

The entry source is written for Node 22 and uses the unmodified SDK shim copied byte for byte under `vendor/`.

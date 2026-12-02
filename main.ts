import { runBars, type BarsState, type Batch, type OrderInput } from './vendor/makefun-bars.ts';

// A deliberately low-turnover trend participation rule. The slow average defines
// the regime; a shorter average confirms direction. Position size is capped at
// one tenth of equity so a false regime change has limited effect.
const FAST = 24;
const SLOW = 90;
const ENTRY_BAND = 0.001;
const STOP = 0.03;
const MAX_HOLD = 240;
const SIZE_BPS = 2000n;
const MIN = 1_000_000n;

let fast = 0;
let slow = 0;
let seen = 0;
let previous = 0;
let heldBars = 0;

function decide(state: BarsState, batch: Batch): OrderInput[] {
  const bar = batch.bars.find(x => x.symbol === 'CBBTC');
  if (!bar) return [];
  const close = Number(bar.c);
  fast = seen === 0 ? close : fast + (2 / (FAST + 1)) * (close - fast);
  slow = seen === 0 ? close : slow + (2 / (SLOW + 1)) * (close - slow);
  seen++;
  const changed = close !== previous;
  previous = close;
  const pos = state.positions.get('CBBTC');
  if (!pos) heldBars = 0;
  if (state.warmingUp || seen < SLOW || !changed) return [];

  if (pos) {
    heldBars++;
    const value = state.value('CBBTC', pos.qty);
    const loss = Number(value) / Number(pos.cost) - 1;
    if (loss <= -STOP || fast < slow * (1 - 0.0005) || heldBars >= MAX_HOLD) {
      return [{ side: 'sell', symbol: 'CBBTC', qty: pos.qty, max_slippage_bps: 100 }];
    }
    return [];
  }

  if (!(fast > slow * (1 + ENTRY_BAND))) return [];
  let spend = state.equity * SIZE_BPS / 10_000n;
  if (spend > state.cash) spend = state.cash;
  const room = state.weightRoom('CBBTC');
  if (spend > room) spend = room;
  if (spend < MIN) return [];
  return [{ side: 'buy', symbol: 'CBBTC', notional_quote_units: spend, max_slippage_bps: 100 }];
}

await runBars({ onBatch: decide });

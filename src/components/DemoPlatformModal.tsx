import { useEffect, useMemo, useState } from 'react';
import { EXTENDED_FX_PAIRS, OPEN_ACCOUNT_URL } from '../data/forexData';
import { fetchLiveChart } from '../utils/liveChartsApi';
import {
  generateFallbackCandles,
  type ChartCandle,
  type ChartTimeframe,
} from '../utils/marketHelpers';

interface DemoPlatformModalProps {
  isOpen: boolean;
  initialPair?: string;
  onClose: () => void;
}

interface DemoPosition {
  id: string;
  pair: string;
  side: 'BUY' | 'SELL';
  lots: number;
  entryPrice: number;
  currentPrice: number;
  slPips: number;
  tpPips: number;
  marginUsed: number;
  pnl: number;
  executedIn: string;
}

const TIMEFRAMES: readonly ChartTimeframe[] = ['1M', '15M', '1H', '4H', '1D'] as const;

export function DemoPlatformModal({
  isOpen,
  initialPair = 'EURUSD',
  onClose,
}: DemoPlatformModalProps) {
  const demoPairs = useMemo(
    () =>
      EXTENDED_FX_PAIRS.filter((p) =>
        [
          'EURUSD',
          'GBPUSD',
          'USDJPY',
          'AUDUSD',
          'XAUUSD',
          'XAGUSD',
          'USOIL',
          'UKOIL',
          'BTCUSD',
          'ETHUSD',
        ].includes(p.pair)
      ),
    []
  );

  const [selectedPair, setSelectedPair] = useState(initialPair);
  const [timeframe, setTimeframe] = useState<ChartTimeframe>('15M');
  const [showSma, setShowSma] = useState(true);
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'Market' | 'Limit'>('Market');
  const [lots, setLots] = useState(0.5);
  const [slPips, setSlPips] = useState(20);
  const [tpPips, setTpPips] = useState(40);
  const [liveChart, setLiveChart] = useState<{
    symbol: string;
    timeframe: ChartTimeframe;
    bid: number;
    ask: number;
    spreadText: string;
    candles: ChartCandle[];
    live: boolean;
    updatedAt: string;
  } | null>(null);
  const [balance, setBalance] = useState(100000);
  const [positions, setPositions] = useState<DemoPosition[]>([
    {
      id: 'POS-1042',
      pair: 'EURUSD',
      side: 'BUY',
      lots: 0.5,
      entryPrice: 1.08385,
      currentPrice: 1.08425,
      slPips: 25,
      tpPips: 50,
      marginUsed: 1805.2,
      pnl: 200.0,
      executedIn: '0.013s',
    },
  ]);
  const [executionToast, setExecutionToast] = useState<string | null>(null);

  useEffect(() => {
    if (initialPair && demoPairs.some((p) => p.pair === initialPair)) {
      setSelectedPair(initialPair);
    }
  }, [initialPair, demoPairs]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const controller = new AbortController();

    const pullChart = async () => {
      try {
        const data = await fetchLiveChart(selectedPair, timeframe, controller.signal);
        if (active) {
          setLiveChart({
            symbol: data.symbol,
            timeframe: data.timeframe,
            bid: data.bid,
            ask: data.ask,
            spreadText: data.spreadText,
            candles: data.candles,
            live: data.live,
            updatedAt: data.updatedAt,
          });
        }
      } catch {
        // Ignore abort errors or retain deterministic fallback
      }
    };

    void pullChart();
    const poll = window.setInterval(() => {
      void pullChart();
    }, 10000);

    return () => {
      active = false;
      controller.abort();
      window.clearInterval(poll);
    };
  }, [isOpen, selectedPair, timeframe]);

  if (!isOpen) return null;

  const instrument = demoPairs.find((p) => p.pair === selectedPair) ?? demoPairs[0];
  const hasMatchingChart =
    liveChart && liveChart.symbol === instrument.pair && liveChart.timeframe === timeframe;
  const liveBid = hasMatchingChart ? liveChart.bid : instrument.bid;
  const liveAsk = hasMatchingChart ? liveChart.ask : instrument.ask;
  const execPrice = side === 'BUY' ? liveAsk : liveBid;
  const marginPct = parseFloat(instrument.margin) / 100;
  const contractNotional =
    instrument.category === 'Crypto FX'
      ? lots * execPrice
      : instrument.category === 'Commodities'
        ? lots * execPrice * 100
        : lots * 100000;
  const requiredMargin = Number((contractNotional * marginPct).toFixed(2));

  const tfSeed = TIMEFRAMES.indexOf(timeframe) * 5;
  const candles = hasMatchingChart && liveChart.candles.length > 0
    ? liveChart.candles
    : generateFallbackCandles(liveBid, instrument.pipStep, tfSeed, instrument.decimals);
  const minLow = Math.min(...candles.map((c) => c.low));
  const maxHigh = Math.max(...candles.map((c) => c.high));
  const priceRange = Math.max(maxHigh - minLow, instrument.pipStep * 5);

  const chartWidth = 640;
  const chartHeight = 240;
  const padY = 18;
  const toY = (val: number) =>
    padY + ((maxHigh - val) / priceRange) * (chartHeight - padY * 2);

  const smaPoints = candles
    .map((_, idx) => {
      const slice = candles.slice(Math.max(0, idx - 4), idx + 1);
      const avg = slice.reduce((acc, c) => acc + c.close, 0) / slice.length;
      const x = (idx / (candles.length - 1)) * (chartWidth - 40) + 20;
      return `${x.toFixed(1)},${toY(avg).toFixed(1)}`;
    })
    .join(' ');

  const totalUnrealized = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  const equity = balance + totalUnrealized;
  const totalMarginUsed = positions.reduce((sum, pos) => sum + pos.marginUsed, 0);

  const handlePlaceOrder = () => {
    const newPos: DemoPosition = {
      id: `POS-${Math.floor(1050 + Math.random() * 8900)}`,
      pair: instrument.pair,
      side,
      lots,
      entryPrice: execPrice,
      currentPrice: side === 'BUY' ? liveBid : liveAsk,
      slPips,
      tpPips,
      marginUsed: requiredMargin,
      pnl: Number((-(liveAsk - liveBid) * lots * 10000).toFixed(2)),
      executedIn: '0.014s',
    };
    setPositions((prev) => [newPos, ...prev]);
    setExecutionToast(
      `${side} ${lots} ${instrument.pair} @ ${execPrice.toFixed(instrument.decimals)} filled in 0.014s`
    );
    window.setTimeout(() => setExecutionToast(null), 3500);
  };

  const handleClosePosition = (id: string) => {
    const target = positions.find((p) => p.id === id);
    if (target) {
      setBalance((prev) => Number((prev + target.pnl).toFixed(2)));
    }
    setPositions((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-3 sm:p-gutter-lg overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Tirth FX WebTrader Demo"
    >
      <div className="w-full max-w-6xl bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden my-auto">
        {/* Top Bar */}
        <div className="bg-footer-surface text-on-footer-surface px-gutter-md lg:px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-dark-primary" aria-hidden="true">
              candlestick_chart
            </span>
            <h2 className="font-headline text-title-lg text-on-footer-surface">
              Tirth FX WebTrader Demo
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg font-mono text-body-sm tabular-nums">
            <div>
              <span className="text-dark-on-surface-variant mr-1.5">Demo Equity:</span>
              <span className="text-on-footer-surface font-medium">
                ${equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <span className="text-dark-on-surface-variant mr-1.5">Used Margin:</span>
              <span className="text-on-footer-surface font-medium">
                ${totalMarginUsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close WebTrader Demo"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-footer-surface hover:bg-dark-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Chart & Positions Column */}
          <div className="lg:col-span-8 p-gutter-md lg:p-gutter-lg border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col gap-gutter-md">
            {/* Instrument & Timeframe Controls */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="grid grid-cols-5 gap-1.5 w-full sm:w-auto">
                {demoPairs.map((item) => (
                  <button
                    key={item.pair}
                    type="button"
                    onClick={() => setSelectedPair(item.pair)}
                    className={`px-2.5 py-1.5 rounded-sm font-label text-label-sm text-center transition-colors cursor-pointer ${
                      item.pair === selectedPair
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {item.pair}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-gutter-sm">
                <div className="flex items-center bg-light-surface-container-low rounded-sm p-0.5">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`px-2.5 py-1 rounded-sm font-mono text-label-sm cursor-pointer ${
                        timeframe === tf
                          ? 'bg-light-surface text-light-primary shadow-xs'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowSma((s) => !s)}
                  className={`px-2.5 py-1.5 rounded-sm border font-label text-label-sm cursor-pointer ${
                    showSma
                      ? 'border-light-primary bg-light-surface-container text-light-primary'
                      : 'border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  SMA(10)
                </button>
              </div>
            </div>

            {/* Chart Viewport */}
            <div className="rounded-md border border-light-outline-variant bg-light-background p-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-body-sm tabular-nums">
                <div className="flex items-center gap-2">
                  <span className="font-title text-title-md text-light-on-surface">
                    {instrument.pair} · {timeframe}
                  </span>
                  <span className="px-2 py-0.5 rounded-sm bg-light-surface-container text-light-primary font-label text-label-sm">
                    {hasMatchingChart && liveChart.live ? 'Live chart feed' : 'Indicative feed'}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-md">
                  <span className="text-light-on-surface-variant">
                    Bid: <strong className="text-light-on-surface">{liveBid.toFixed(instrument.decimals)}</strong>
                  </span>
                  <span className="text-light-on-surface-variant">
                    Ask: <strong className="text-light-on-surface">{liveAsk.toFixed(instrument.decimals)}</strong>
                  </span>
                  <span className="text-light-primary font-medium">
                    Spread: {hasMatchingChart ? liveChart.spreadText : instrument.spread}
                  </span>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-56 select-none"
                role="img"
                aria-label={`${instrument.pair} live price chart`}
              >
                {[0.2, 0.4, 0.6, 0.8].map((ratio) => (
                  <line
                    key={ratio}
                    x1={10}
                    x2={chartWidth - 10}
                    y1={chartHeight * ratio}
                    y2={chartHeight * ratio}
                    stroke="#C3C6D3"
                    strokeDasharray="3 3"
                    strokeWidth="0.7"
                  />
                ))}

                {candles.map((c, idx) => {
                  const x = (idx / (candles.length - 1)) * (chartWidth - 40) + 20;
                  const isUp = c.close >= c.open;
                  const color = isUp ? '#15803D' : '#BA1A1A';
                  const bodyTop = toY(Math.max(c.open, c.close));
                  const bodyBottom = toY(Math.min(c.open, c.close));
                  const bodyH = Math.max(bodyBottom - bodyTop, 2);
                  return (
                    <g key={idx}>
                      <line
                        x1={x}
                        x2={x}
                        y1={toY(c.high)}
                        y2={toY(c.low)}
                        stroke={color}
                        strokeWidth="1.5"
                      />
                      <rect
                        x={x - 5}
                        y={bodyTop}
                        width={10}
                        height={bodyH}
                        fill={color}
                        rx={1}
                      />
                    </g>
                  );
                })}

                {showSma && (
                  <polyline
                    fill="none"
                    stroke="#00377A"
                    strokeWidth="2"
                    points={smaPoints}
                  />
                )}
              </svg>
            </div>

            {/* Execution Confirmation Toast */}
            {executionToast && (
              <div className="px-gutter-md py-2.5 rounded-sm bg-light-surface-container border border-light-primary text-light-primary font-body text-body-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
                <span>{executionToast}</span>
              </div>
            )}

            {/* Open Demo Positions */}
            <div className="rounded-md border border-light-outline-variant overflow-hidden">
              <div className="bg-light-surface-container-low px-gutter-md py-2 border-b border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface uppercase">
                  Open Demo Positions ({positions.length})
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Simulated execution · 0.014s avg fill
                </span>
              </div>
              {positions.length === 0 ? (
                <p className="p-gutter-md font-body text-body-sm text-light-on-surface-variant">
                  No open positions. Submit an order in the trade ticket to test execution.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="border-b border-light-outline-variant text-light-on-surface-variant font-label text-label-sm">
                      <tr>
                        <th className="py-2 px-3">Pair</th>
                        <th className="py-2 px-3">Side</th>
                        <th className="py-2 px-3">Lots</th>
                        <th className="py-2 px-3">Entry</th>
                        <th className="py-2 px-3 text-right">Net P&amp;L</th>
                        <th className="py-2 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant font-mono text-body-sm tabular-nums">
                      {positions.map((pos) => (
                        <tr key={pos.id}>
                          <td className="py-2 px-3 font-title font-semibold">{pos.pair}</td>
                          <td className="py-2 px-3">
                            <span
                              className={
                                pos.side === 'BUY' ? 'text-success font-semibold' : 'text-light-error font-semibold'
                              }
                            >
                              {pos.side}
                            </span>
                          </td>
                          <td className="py-2 px-3">{pos.lots.toFixed(2)}</td>
                          <td className="py-2 px-3">{pos.entryPrice}</td>
                          <td
                            className={`py-2 px-3 text-right font-semibold ${
                              pos.pnl >= 0 ? 'text-success' : 'text-light-error'
                            }`}
                          >
                            {pos.pnl >= 0 ? `+$${pos.pnl.toFixed(2)}` : `-$${Math.abs(pos.pnl).toFixed(2)}`}
                          </td>
                          <td className="py-2 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleClosePosition(pos.id)}
                              className="px-2.5 py-1 rounded-sm border border-light-outline text-light-primary font-label text-label-sm hover:bg-light-surface-container-low cursor-pointer"
                            >
                              Close
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Fast Trade Ticket */}
          <div className="lg:col-span-4 p-gutter-md lg:p-gutter-lg bg-light-surface-container-low flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Trade Ticket · {instrument.pair}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setSide('SELL')}
                  className={`py-2.5 px-3 rounded-sm border text-center transition-colors cursor-pointer ${
                    side === 'SELL'
                      ? 'bg-light-error text-light-on-error border-light-error'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                  }`}
                >
                  <div className="font-label text-label-sm uppercase">Sell</div>
                  <div className="font-mono text-title-md tabular-nums">
                    {liveBid.toFixed(instrument.decimals)}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSide('BUY')}
                  className={`py-2.5 px-3 rounded-sm border text-center transition-colors cursor-pointer ${
                    side === 'BUY'
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface text-light-on-surface border-light-outline-variant'
                  }`}
                >
                  <div className="font-label text-label-sm uppercase">Buy</div>
                  <div className="font-mono text-title-md tabular-nums">
                    {liveAsk.toFixed(instrument.decimals)}
                  </div>
                </button>
              </div>

              <div className="flex items-center gap-gutter-sm">
                {(['Market', 'Limit'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={`flex-1 py-2 rounded-sm font-label text-label-sm border cursor-pointer ${
                      orderType === type
                        ? 'border-light-primary bg-light-surface text-light-primary'
                        : 'border-light-outline-variant bg-transparent text-light-on-surface-variant'
                    }`}
                  >
                    {type} Order
                  </button>
                ))}
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Volume (Lots)
                </label>
                <input
                  type="number"
                  min={0.01}
                  max={20}
                  step={0.05}
                  value={lots}
                  onChange={(e) => setLots(Math.max(0.01, Number(e.target.value) || 0.01))}
                  className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-mono-md text-light-on-surface tabular-nums"
                />
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Stop Loss (pips)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={500}
                    value={slPips}
                    onChange={(e) => setSlPips(Math.max(1, Number(e.target.value) || 10))}
                    className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-mono-md text-light-on-surface tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Take Profit (pips)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={1000}
                    value={tpPips}
                    onChange={(e) => setTpPips(Math.max(1, Number(e.target.value) || 20))}
                    className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-mono-md text-light-on-surface tabular-nums"
                  />
                </div>
              </div>

              <div className="rounded-sm border border-light-outline-variant bg-light-surface p-3 flex flex-col gap-1.5 font-body text-body-sm">
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Margin tier</span>
                  <span className="font-mono tabular-nums text-light-on-surface">{instrument.margin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Est. required margin</span>
                  <span className="font-mono tabular-nums text-light-on-surface font-semibold">
                    ${requiredMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Execution speed</span>
                  <span className="font-mono tabular-nums text-light-primary">0.014s avg</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full h-11 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Place Demo {side} Order
              </button>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-2">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ready to access 185+ pairs with live liquidity?
              </p>
              <a
                href={OPEN_ACCOUNT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container inline-flex items-center justify-center"
              >
                Open live account
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

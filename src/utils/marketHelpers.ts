export type ChartTimeframe = '1M' | '15M' | '1H' | '4H' | '1D';

export interface ChartCandle {
  open: number;
  high: number;
  low: number;
  close: number;
  time: number;
}

export interface ChartInstrumentSpec {
  symbol: string;
  yahooSymbol: string;
  baseBid: number;
  halfSpread: number;
  pipStep: number;
  decimals: number;
  category: 'FX' | 'Crypto FX' | 'Commodities';
}

export const CHART_INSTRUMENTS: Record<string, ChartInstrumentSpec> = {
  EURUSD: { symbol: 'EURUSD', yahooSymbol: 'EURUSD=X', baseBid: 1.08425, halfSpread: 0.00003, pipStep: 0.0001, decimals: 5, category: 'FX' },
  GBPUSD: { symbol: 'GBPUSD', yahooSymbol: 'GBPUSD=X', baseBid: 1.26814, halfSpread: 0.00003, pipStep: 0.0001, decimals: 5, category: 'FX' },
  USDJPY: { symbol: 'USDJPY', yahooSymbol: 'USDJPY=X', baseBid: 151.422, halfSpread: 0.003, pipStep: 0.01, decimals: 3, category: 'FX' },
  AUDUSD: { symbol: 'AUDUSD', yahooSymbol: 'AUDUSD=X', baseBid: 0.65481, halfSpread: 0.00003, pipStep: 0.0001, decimals: 5, category: 'FX' },
  USDCHF: { symbol: 'USDCHF', yahooSymbol: 'USDCHF=X', baseBid: 0.88142, halfSpread: 0.00004, pipStep: 0.0001, decimals: 5, category: 'FX' },
  USDCAD: { symbol: 'USDCAD', yahooSymbol: 'USDCAD=X', baseBid: 1.39410, halfSpread: 0.00004, pipStep: 0.0001, decimals: 5, category: 'FX' },
  NZDUSD: { symbol: 'NZDUSD', yahooSymbol: 'NZDUSD=X', baseBid: 0.59240, halfSpread: 0.00004, pipStep: 0.0001, decimals: 5, category: 'FX' },
  EURGBP: { symbol: 'EURGBP', yahooSymbol: 'EURGBP=X', baseBid: 0.85492, halfSpread: 0.00003, pipStep: 0.0001, decimals: 5, category: 'FX' },
  EURJPY: { symbol: 'EURJPY', yahooSymbol: 'EURJPY=X', baseBid: 164.182, halfSpread: 0.004, pipStep: 0.01, decimals: 3, category: 'FX' },
  GBPJPY: { symbol: 'GBPJPY', yahooSymbol: 'GBPJPY=X', baseBid: 192.044, halfSpread: 0.006, pipStep: 0.01, decimals: 3, category: 'FX' },
  AUDJPY: { symbol: 'AUDJPY', yahooSymbol: 'AUDJPY=X', baseBid: 99.152, halfSpread: 0.005, pipStep: 0.01, decimals: 3, category: 'FX' },
  EURCHF: { symbol: 'EURCHF', yahooSymbol: 'EURCHF=X', baseBid: 0.95561, halfSpread: 0.00004, pipStep: 0.0001, decimals: 5, category: 'FX' },
  USDSEK: { symbol: 'USDSEK', yahooSymbol: 'USDSEK=X', baseBid: 10.6420, halfSpread: 0.0012, pipStep: 0.001, decimals: 4, category: 'FX' },
  USDNOK: { symbol: 'USDNOK', yahooSymbol: 'USDNOK=X', baseBid: 10.8910, halfSpread: 0.0013, pipStep: 0.001, decimals: 4, category: 'FX' },
  USDMXN: { symbol: 'USDMXN', yahooSymbol: 'USDMXN=X', baseBid: 20.1450, halfSpread: 0.0019, pipStep: 0.001, decimals: 4, category: 'FX' },
  USDZAR: { symbol: 'USDZAR', yahooSymbol: 'USDZAR=X', baseBid: 17.8820, halfSpread: 0.0023, pipStep: 0.001, decimals: 4, category: 'FX' },
  BTCUSD: { symbol: 'BTCUSD', yahooSymbol: 'BTC-USD', baseBid: 88420.0, halfSpread: 9.25, pipStep: 1.0, decimals: 1, category: 'Crypto FX' },
  ETHUSD: { symbol: 'ETHUSD', yahooSymbol: 'ETH-USD', baseBid: 3142.2, halfSpread: 1.2, pipStep: 0.1, decimals: 1, category: 'Crypto FX' },
  XAUUSD: { symbol: 'XAUUSD', yahooSymbol: 'GC=F', baseBid: 2648.50, halfSpread: 0.06, pipStep: 0.1, decimals: 2, category: 'Commodities' },
  XAGUSD: { symbol: 'XAGUSD', yahooSymbol: 'SI=F', baseBid: 31.420, halfSpread: 0.010, pipStep: 0.01, decimals: 3, category: 'Commodities' },
  USOIL: { symbol: 'USOIL', yahooSymbol: 'CL=F', baseBid: 70.85, halfSpread: 0.015, pipStep: 0.01, decimals: 2, category: 'Commodities' },
  UKOIL: { symbol: 'UKOIL', yahooSymbol: 'BZ=F', baseBid: 74.62, halfSpread: 0.015, pipStep: 0.01, decimals: 2, category: 'Commodities' },
  NATGAS: { symbol: 'NATGAS', yahooSymbol: 'NG=F', baseBid: 3.185, halfSpread: 0.002, pipStep: 0.001, decimals: 3, category: 'Commodities' },
};

export const TIMEFRAME_CONFIG: Record<ChartTimeframe, { interval: string; range: string; aggregateHours?: number }> = {
  '1M': { interval: '1m', range: '5d' },
  '15M': { interval: '15m', range: '5d' },
  '1H': { interval: '1h', range: '1mo' },
  '4H': { interval: '1h', range: '1mo', aggregateHours: 4 },
  '1D': { interval: '1d', range: '3mo' },
};

export function normalizeSymbol(raw: unknown): string {
  if (typeof raw !== 'string') return 'EURUSD';
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return CHART_INSTRUMENTS[cleaned] ? cleaned : 'EURUSD';
}

export function normalizeTimeframe(raw: unknown): ChartTimeframe {
  if (typeof raw !== 'string') return '15M';
  const upper = raw.trim().toUpperCase() as ChartTimeframe;
  return upper in TIMEFRAME_CONFIG ? upper : '15M';
}

export function roundToDecimals(value: number, decimals: number): number {
  return Number(value.toFixed(decimals));
}

export function generateFallbackCandles(
  basePrice: number,
  pipStep: number,
  seedOffset = 0,
  decimals = 5,
  count = 28
): ChartCandle[] {
  const candles: ChartCandle[] = [];
  const nowSec = Math.floor(Date.now() / 1000);
  let price = basePrice - pipStep * 14;
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + seedOffset) * 0.55) * 6 + Math.cos((i + seedOffset) * 0.3) * 3;
    const open = roundToDecimals(price, decimals);
    const close = roundToDecimals(basePrice + wave * pipStep, decimals);
    const high = roundToDecimals(Math.max(open, close) + pipStep * (2 + (i % 3)), decimals);
    const low = roundToDecimals(Math.min(open, close) - pipStep * (2 + ((i + 1) % 3)), decimals);
    candles.push({
      open,
      high,
      low,
      close,
      time: nowSec - (count - i) * 900,
    });
    price = close;
  }
  return candles;
}

export interface LiveChartPayload {
  symbol: string;
  timeframe: ChartTimeframe;
  bid: number;
  ask: number;
  spreadText: string;
  source: 'live-yahoo' | 'fallback';
  live: boolean;
  updatedAt: string;
  candles: ChartCandle[];
}

export function parseYahooChartResponse(
  payload: unknown,
  spec: ChartInstrumentSpec,
  timeframe: ChartTimeframe,
  maxCandles = 28
): LiveChartPayload | null {
  if (!payload || typeof payload !== 'object') return null;
  const chart = (payload as { chart?: { result?: Array<Record<string, unknown>> } }).chart;
  const result = chart?.result?.[0];
  if (!result) return null;

  const timestamps = Array.isArray(result.timestamp) ? (result.timestamp as number[]) : [];
  const quoteWrap = (result.indicators as { quote?: Array<Record<string, Array<number | null>>> } | undefined)?.quote?.[0];
  if (!quoteWrap) return null;

  const opens = quoteWrap.open ?? [];
  const highs = quoteWrap.high ?? [];
  const lows = quoteWrap.low ?? [];
  const closes = quoteWrap.close ?? [];

  const rawCandles: ChartCandle[] = [];
  for (let i = 0; i < timestamps.length; i++) {
    const o = opens[i];
    const h = highs[i];
    const l = lows[i];
    const c = closes[i];
    const t = timestamps[i];
    if (
      typeof o === 'number' && Number.isFinite(o) &&
      typeof h === 'number' && Number.isFinite(h) &&
      typeof l === 'number' && Number.isFinite(l) &&
      typeof c === 'number' && Number.isFinite(c) &&
      typeof t === 'number' && Number.isFinite(t)
    ) {
      rawCandles.push({
        open: roundToDecimals(o, spec.decimals),
        high: roundToDecimals(h, spec.decimals),
        low: roundToDecimals(l, spec.decimals),
        close: roundToDecimals(c, spec.decimals),
        time: t,
      });
    }
  }

  if (rawCandles.length === 0) return null;

  let finalCandles = rawCandles;
  const agg = TIMEFRAME_CONFIG[timeframe].aggregateHours;
  if (agg && agg > 1 && rawCandles.length >= agg) {
    const grouped: ChartCandle[] = [];
    for (let i = 0; i < rawCandles.length; i += agg) {
      const slice = rawCandles.slice(i, i + agg);
      grouped.push({
        open: slice[0].open,
        high: Math.max(...slice.map((c) => c.high)),
        low: Math.min(...slice.map((c) => c.low)),
        close: slice[slice.length - 1].close,
        time: slice[0].time,
      });
    }
    finalCandles = grouped;
  }

  const sliced = finalCandles.slice(-maxCandles);
  const metaPrice = (result.meta as { regularMarketPrice?: number } | undefined)?.regularMarketPrice;
  const latestClose = sliced[sliced.length - 1].close;
  const mid = typeof metaPrice === 'number' && Number.isFinite(metaPrice) ? metaPrice : latestClose;
  const bid = roundToDecimals(mid - spec.halfSpread, spec.decimals);
  const ask = roundToDecimals(mid + spec.halfSpread, spec.decimals);
  const spreadUnits = roundToDecimals((ask - bid) / spec.pipStep, 1);

  return {
    symbol: spec.symbol,
    timeframe,
    bid,
    ask,
    spreadText: spec.category === 'FX' ? `${spreadUnits} pips` : `${roundToDecimals(ask - bid, spec.decimals)} pts`,
    source: 'live-yahoo',
    live: true,
    updatedAt: new Date().toISOString(),
    candles: sliced,
  };
}

export interface ValidatedCallbackInput {
  fullName: string;
  phone: string;
  email: string;
  preferredTime: string;
  topic: string;
  notes: string;
}

export function sanitizeHeaderText(value: unknown, maxLen = 140): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateCallbackPayload(body: unknown):
  | { ok: true; data: ValidatedCallbackInput }
  | { ok: false; error: string } {
  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const fullName = sanitizeHeaderText(obj.fullName, 120);
  const phone = sanitizeHeaderText(obj.phone, 40);
  const cleanPhone = phone.replace(/[^\d+]/g, '');
  const email = sanitizeHeaderText(obj.email, 160).toLowerCase();
  const preferredTime = sanitizeHeaderText(obj.preferredTime, 100) || 'Anytime during market hours';
  const topic = sanitizeHeaderText(obj.topic, 120) || 'FX Spot & Margin Accounts';
  const notes = typeof obj.notes === 'string' ? obj.notes.replace(/\0/g, '').trim().slice(0, 1200) : '';

  if (!fullName) {
    return { ok: false, error: 'Full name is required.' };
  }
  if (cleanPhone.length < 7) {
    return { ok: false, error: 'A valid phone number is required.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'A valid email address is required.' };
  }

  return {
    ok: true,
    data: { fullName, phone, email, preferredTime, topic, notes },
  };
}

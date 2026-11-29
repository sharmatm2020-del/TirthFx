import type { ChartTimeframe, LiveChartPayload } from './marketHelpers';

/**
 * Small GET helper to pull live OHLC chart candles and bid/ask quotes
 * from the backend /api/charts endpoint.
 */
export async function fetchLiveChart(
  symbol: string,
  timeframe: ChartTimeframe,
  signal?: AbortSignal
): Promise<LiveChartPayload> {
  const params = new URLSearchParams({ symbol, timeframe });
  const response = await fetch(`/api/charts?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Chart request failed (${response.status})`);
  }

  return (await response.json()) as LiveChartPayload;
}

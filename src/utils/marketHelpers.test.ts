import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHART_INSTRUMENTS,
  escapeHtml,
  generateFallbackCandles,
  normalizeSymbol,
  normalizeTimeframe,
  parseYahooChartResponse,
  sanitizeHeaderText,
  validateCallbackPayload,
} from './marketHelpers';

test('normalizeSymbol accepts commodities and falls back to EURUSD for unknown values', () => {
  assert.equal(normalizeSymbol('xauusd'), 'XAUUSD');
  assert.equal(normalizeSymbol('usoil'), 'USOIL');
  assert.equal(normalizeSymbol('http://evil.local/../../etc'), 'EURUSD');
  assert.equal(normalizeTimeframe('4h'), '4H');
  assert.equal(normalizeTimeframe('invalid'), '15M');
});

test('parseYahooChartResponse parses valid OHLC candles and computes bid/ask', () => {
  const sample = {
    chart: {
      result: [
        {
          meta: { regularMarketPrice: 2650.25 },
          timestamp: [1700000000, 1700000900, 1700001800],
          indicators: {
            quote: [
              {
                open: [2645.1, 2648.0, 2649.5],
                high: [2649.0, 2650.0, 2651.2],
                low: [2644.2, 2647.1, 2648.8],
                close: [2648.0, 2649.5, 2650.25],
              },
            ],
          },
        },
      ],
    },
  };

  const parsed = parseYahooChartResponse(sample, CHART_INSTRUMENTS.XAUUSD, '15M');
  assert.ok(parsed);
  assert.equal(parsed.symbol, 'XAUUSD');
  assert.equal(parsed.live, true);
  assert.equal(parsed.candles.length, 3);
  assert.ok(parsed.ask > parsed.bid);
});

test('generateFallbackCandles creates deterministic valid OHLC candles', () => {
  const candles = generateFallbackCandles(70.85, 0.01, 0, 2, 28);
  assert.equal(candles.length, 28);
  for (const c of candles) {
    assert.ok(c.high >= Math.max(c.open, c.close));
    assert.ok(c.low <= Math.min(c.open, c.close));
  }
});

test('validateCallbackPayload rejects invalid input and sanitizes header injection attempts', () => {
  const bad = validateCallbackPayload({ fullName: 'Test', phone: '123', email: 'bad' });
  assert.equal(bad.ok, false);

  const good = validateCallbackPayload({
    fullName: 'Tirth\r\nBcc: attacker@evil.com',
    phone: '+44 20 7946 0192',
    email: 'client@example.com',
    preferredTime: 'Morning (08:00–12:00 UTC)',
    topic: 'Commodities, Metals & Energy Trading',
    notes: '<script>alert(1)</script>',
  });
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.data.fullName.includes('\n'), false);
    assert.equal(good.data.fullName.includes('\r'), false);
    assert.equal(escapeHtml(good.data.notes), '&lt;script&gt;alert(1)&lt;/script&gt;');
  }
  assert.equal(sanitizeHeaderText('hello\r\nworld'), 'hello world');
});

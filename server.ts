import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CHART_INSTRUMENTS,
  TIMEFRAME_CONFIG,
  escapeHtml,
  generateFallbackCandles,
  normalizeSymbol,
  normalizeTimeframe,
  parseYahooChartResponse,
  roundToDecimals,
  validateCallbackPayload,
  type LiveChartPayload,
} from './src/utils/marketHelpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

const OWNER_EMAIL = process.env.OWNER_EMAIL || 'sharmatm2023@gmail.com';
const CHART_CACHE_TTL_MS = 15_000;
const chartCache = new Map<string, { expiresAt: number; payload: LiveChartPayload }>();

app.use(express.json({ limit: '1mb' }));

// Health check endpoint for Render
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'tirth-fx',
    environment: isProduction ? 'production' : 'development',
    timestamp: new Date().toISOString(),
  });
});

// Small GET endpoint for pulling live FX, Crypto FX, and Commodity chart data
app.get('/api/charts', async (req: Request, res: Response) => {
  const symbol = normalizeSymbol(req.query.symbol);
  const timeframe = normalizeTimeframe(req.query.timeframe);
  const spec = CHART_INSTRUMENTS[symbol];
  const tfConfig = TIMEFRAME_CONFIG[timeframe];
  const cacheKey = `${symbol}:${timeframe}`;

  const cached = chartCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.status(200).json(cached.payload);
    return;
  }

  try {
    const url = new URL(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(spec.yahooSymbol)}`);
    url.searchParams.set('interval', tfConfig.interval);
    url.searchParams.set('range', tfConfig.range);

    const upstream = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'TirthFX-MarketFeed/1.0',
      },
      signal: AbortSignal.timeout(4000),
    });

    if (upstream.ok) {
      const json = (await upstream.json()) as unknown;
      const parsed = parseYahooChartResponse(json, spec, timeframe);
      if (parsed) {
        chartCache.set(cacheKey, {
          expiresAt: Date.now() + CHART_CACHE_TTL_MS,
          payload: parsed,
        });
        res.status(200).json(parsed);
        return;
      }
    }
  } catch (err) {
    console.warn(`Live chart fetch fallback for ${symbol} (${timeframe}):`, err instanceof Error ? err.message : 'Upstream error');
  }

  const bid = roundToDecimals(spec.baseBid, spec.decimals);
  const ask = roundToDecimals(spec.baseBid + spec.halfSpread * 2, spec.decimals);
  const spreadUnits = roundToDecimals((ask - bid) / spec.pipStep, 1);
  const fallbackPayload: LiveChartPayload = {
    symbol: spec.symbol,
    timeframe,
    bid,
    ask,
    spreadText: spec.category === 'FX' ? `${spreadUnits} pips` : `${roundToDecimals(ask - bid, spec.decimals)} pts`,
    source: 'fallback',
    live: false,
    updatedAt: new Date().toISOString(),
    candles: generateFallbackCandles(bid, spec.pipStep, 0, spec.decimals),
  };

  chartCache.set(cacheKey, {
    expiresAt: Date.now() + 5000,
    payload: fallbackPayload,
  });
  res.status(200).json(fallbackPayload);
});

// Callback request endpoint — emails both the client and OWNER_EMAIL via SMTP env vars
app.post('/api/callback', async (req: Request, res: Response) => {
  const validation = validateCallbackPayload(req.body);
  if (!validation.ok) {
    res.status(400).json({ error: validation.error });
    return;
  }

  const { fullName, phone, email, preferredTime, topic, notes } = validation.data;
  const referenceId = `CB-${Math.floor(100000 + Math.random() * 900000)}`;
  const subjectLine = 'call back for forex trading';

  const smtpUser = (process.env.SMTP_USER || OWNER_EMAIL).trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');

  if (!smtpPass) {
    res.status(201).json({
      ok: true,
      referenceId,
      preferredTime,
      topic,
      emailStatus: {
        configured: false,
        clientSent: false,
        ownerSent: false,
      },
    });
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const ownerText = [
      'New Tirth FX Call Back Request',
      '',
      `Reference ID: ${referenceId}`,
      `Client Name: ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Preferred Call Window: ${preferredTime}`,
      `Topic: ${topic}`,
      `Notes: ${notes || 'None provided'}`,
    ].join('\n');

    const ownerHtml = `
      <div style="font-family: Arial, sans-serif; color: #191C21; line-height: 1.5;">
        <h2 style="color: #00377A; margin-bottom: 12px;">New Tirth FX Call Back Request</h2>
        <p><strong>Reference ID:</strong> ${escapeHtml(referenceId)}</p>
        <p><strong>Client Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Preferred Call Window:</strong> ${escapeHtml(preferredTime)}</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        <p><strong>Message:</strong> ${escapeHtml(notes || 'None provided')}</p>
      </div>
    `;

    const clientText = [
      `Hello ${fullName},`,
      '',
      'Thank you for requesting a call back from Tirth FX.',
      `Reference ID: ${referenceId}`,
      `Phone Number: ${phone}`,
      `Preferred Call Window: ${preferredTime}`,
      `Topic: ${topic}`,
      '',
      `A Tirth FX specialist will contact you shortly. For urgent inquiries, email ${OWNER_EMAIL}.`,
      '',
      'Tirth FX Markets Desk',
    ].join('\n');

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; color: #191C21; line-height: 1.5;">
        <h2 style="color: #00377A; margin-bottom: 12px;">Your Tirth FX Call Back Request</h2>
        <p>Hello <strong>${escapeHtml(fullName)}</strong>,</p>
        <p>Thank you for requesting a call back from Tirth FX. Our specialist desk has received your request:</p>
        <ul>
          <li><strong>Reference ID:</strong> ${escapeHtml(referenceId)}</li>
          <li><strong>Phone Number:</strong> ${escapeHtml(phone)}</li>
          <li><strong>Preferred Call Window:</strong> ${escapeHtml(preferredTime)}</li>
          <li><strong>Topic:</strong> ${escapeHtml(topic)}</li>
        </ul>
        <p>For immediate questions, reply to <a href="mailto:${escapeHtml(OWNER_EMAIL)}">${escapeHtml(OWNER_EMAIL)}</a>.</p>
        <p style="color: #5C6170; font-size: 13px;">Tirth FX Markets Desk</p>
      </div>
    `;

    await Promise.all([
      transporter.sendMail({
        from: `"Tirth FX" <${smtpUser}>`,
        to: OWNER_EMAIL,
        replyTo: email,
        subject: subjectLine,
        text: ownerText,
        html: ownerHtml,
      }),
      transporter.sendMail({
        from: `"Tirth FX" <${smtpUser}>`,
        to: email,
        replyTo: OWNER_EMAIL,
        subject: subjectLine,
        text: clientText,
        html: clientHtml,
      }),
    ]);

    res.status(201).json({
      ok: true,
      referenceId,
      preferredTime,
      topic,
      emailStatus: {
        configured: true,
        clientSent: true,
        ownerSent: true,
      },
    });
  } catch (err) {
    console.error('Callback email dispatch failed:', err instanceof Error ? err.message : 'SMTP error');
    res.status(502).json({
      error: `Callback could not be emailed right now. Please verify SMTP settings or email ${OWNER_EMAIL} directly.`,
    });
  }
});

// Keep any Gemini API integration strictly server-side using process.env.GEMINI_API_KEY
// (Currently no Gemini AI endpoints are required by the application.)

async function startServer() {
  if (isProduction) {
    const distDir = fs.existsSync(path.resolve(__dirname, 'index.html'))
      ? __dirname
      : path.resolve(process.cwd(), 'dist');

    app.use(express.static(distDir));

    // SPA fallback for non-API routes
    app.get(/^(?!\/api(?:\/|$)).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Tirth FX server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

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

// Callback request endpoint
app.post('/api/callback', (req: Request, res: Response) => {
  const { fullName, phone, email, preferredTime, topic } = req.body ?? {};
  const cleanPhone = typeof phone === 'string' ? phone.replace(/[^\d+]/g, '') : '';

  if (typeof fullName !== 'string' || !fullName.trim()) {
    res.status(400).json({ error: 'Full name is required.' });
    return;
  }
  if (cleanPhone.length < 7) {
    res.status(400).json({ error: 'A valid phone number is required.' });
    return;
  }
  if (typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
    res.status(400).json({ error: 'A valid email address is required.' });
    return;
  }

  const referenceId = `CB-${Math.floor(100000 + Math.random() * 900000)}`;
  res.status(201).json({
    ok: true,
    referenceId,
    preferredTime: typeof preferredTime === 'string' ? preferredTime : 'Anytime during market hours',
    topic: typeof topic === 'string' ? topic : 'FX Spot & Margin Accounts',
  });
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

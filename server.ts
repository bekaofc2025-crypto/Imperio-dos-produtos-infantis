import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_EVENTS = new Set([
  'PageView',
  'ViewContent',
  'InitiateCheckout',
  'Lead',
]);

const DEFAULT_PIXEL_ID = '2999807813736854';

function getValidPixelId(): string | null {
  const raw = (process.env.META_PIXEL_ID || DEFAULT_PIXEL_ID).trim();
  return /^\d{5,25}$/.test(raw) ? raw : null;
}

function sanitizeHttpUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 500) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function parseCookieValue(cookieHeader: string | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const prefix = `${name}=`;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      const value = trimmed.slice(prefix.length).trim();
      return value.length > 0 && value.length <= 256 ? value : undefined;
    }
  }
  return undefined;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/meta-capi', async (req, res) => {
    const accessToken = (process.env.META_CAPI_ACCESS_TOKEN || '').trim();
    const pixelId = getValidPixelId();

    if (!accessToken || !pixelId) {
      res.status(200).json({ sent: false, configured: false });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body) {
      res.status(400).json({ sent: false, error: 'Corpo da requisição inválido.' });
      return;
    }

    const eventName = typeof body.event_name === 'string' ? body.event_name.trim() : '';
    if (!ALLOWED_EVENTS.has(eventName)) {
      res.status(400).json({ sent: false, error: 'Evento não permitido.' });
      return;
    }

    const eventId =
      typeof body.event_id === 'string' && body.event_id.trim().length <= 128
        ? body.event_id.trim()
        : undefined;

    const eventSourceUrl = sanitizeHttpUrl(body.event_source_url);

    const customData: Record<string, unknown> = {};
    if (typeof body.value === 'number' && Number.isFinite(body.value) && body.value >= 0 && body.value <= 100000) {
      customData.value = Number(body.value.toFixed(2));
      customData.currency = 'BRL';
    }
    if (typeof body.content_name === 'string' && body.content_name.trim().length > 0) {
      customData.content_name = body.content_name.trim().slice(0, 200);
    }
    if (Array.isArray(body.content_ids)) {
      const ids = body.content_ids
        .filter((id: unknown): id is string => typeof id === 'string' && id.trim().length > 0)
        .map((id: string) => id.trim().slice(0, 64))
        .slice(0, 10);
      if (ids.length > 0) {
        customData.content_ids = ids;
        customData.content_type = 'product';
      }
    }

    const forwardedFor = req.headers['x-forwarded-for'];
    const rawIp =
      typeof forwardedFor === 'string'
        ? forwardedFor.split(',')[0]?.trim()
        : req.socket.remoteAddress;

    const userData: Record<string, unknown> = {};
    if (rawIp) userData.client_ip_address = rawIp.slice(0, 64);
    const userAgent = req.headers['user-agent'];
    if (typeof userAgent === 'string' && userAgent.trim()) {
      userData.client_user_agent = userAgent.trim().slice(0, 512);
    }
    const fbp = parseCookieValue(req.headers.cookie, '_fbp');
    const fbc = parseCookieValue(req.headers.cookie, '_fbc');
    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;

    const eventPayload: Record<string, unknown> = {
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      action_source: 'website',
      user_data: userData,
    };
    if (eventId) eventPayload.event_id = eventId;
    if (eventSourceUrl) eventPayload.event_source_url = eventSourceUrl;
    if (Object.keys(customData).length > 0) eventPayload.custom_data = customData;

    try {
      const graphUrl = `https://graph.facebook.com/v21.0/${pixelId}/events`;
      const response = await fetch(graphUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ data: [eventPayload] }),
      });

      if (!response.ok) {
        res.status(502).json({ sent: false, configured: true });
        return;
      }

      res.status(200).json({ sent: true, configured: true });
    } catch {
      res.status(502).json({ sent: false, configured: true });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : err);
  process.exit(1);
});

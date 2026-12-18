import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { streamDarrssyReply } from './gemini-service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_ROOT = path.resolve(__dirname, '..');

dotenv.config({ path: path.join(__dirname, '.env') });

const PORT = Number(process.env.PORT || 3000);
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS || '*';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
};

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else if (origin && ALLOWED_ORIGINS.split(',').map((s) => s.trim()).includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readRequestBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function serveStaticFile(reqPath, res) {
  let cleanPath = '/';
  try {
    cleanPath = decodeURIComponent(reqPath.split('?')[0]);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  if (cleanPath === '/') cleanPath = '/index.html';

  // Block direct access to server secrets or hidden dotfiles
  if (
    cleanPath.startsWith('/server') ||
    cleanPath.includes('/.') ||
    cleanPath.includes('..')
  ) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const filePath = path.resolve(SITE_ROOT, '.' + cleanPath);
  if (!filePath.startsWith(SITE_ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(req, res);

  const reqUrl = req.url || '/';
  const pathname = reqUrl.split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/api/darrssy-ai/health') {
    if (req.method === 'HEAD') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end();
      return;
    }
    sendJson(res, 200, {
      ok: true,
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: process.env.GEMINI_MODEL || 'gemini-4-hydrogen'
    });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/darrssy-ai/chat') {
    let body;
    try {
      body = await readRequestBody(req);
    } catch (err) {
      sendJson(res, 400, { error: err.message });
      return;
    }

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message) {
      sendJson(res, 400, { error: 'Le message est requis.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      sendJson(res, 503, {
        error: 'GEMINI_API_KEY non configurée sur le serveur (server/.env).'
      });
      return;
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive'
    });

    const writeSse = (payload) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      await streamDarrssyReply({
        message,
        language: body.language === 'ar' ? 'ar' : 'fr',
        context: body.context || {},
        previousInteractionId: body.previousInteractionId || null,
        history: Array.isArray(body.history) ? body.history : [],
        onDelta: (text) => writeSse({ type: 'delta', text }),
        onDone: ({ interactionId }) => {
          writeSse({ type: 'done', interactionId });
          res.end();
        }
      });
    } catch (err) {
      console.error('[DARRSSY AI ERROR]', err);
      writeSse({
        type: 'error',
        error: err?.message || 'Erreur lors de la communication avec Gemini.'
      });
      res.end();
    }
    return;
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    serveStaticFile(reqUrl, res);
    return;
  }

  sendJson(res, 405, { error: 'Method Not Allowed' });
});

server.listen(PORT, () => {
  console.log(`DARRSSY AI server listening on http://localhost:${PORT}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn('Warning: GEMINI_API_KEY is missing. Copy server/.env.example to server/.env and add your key.');
  }
});

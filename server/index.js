import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { existsSync, statSync } from 'fs';
import { join, extname } from 'path';
import { PORT, CLIENT_DIST, sendError, parseUrl } from './config.js';
import { handleLadder } from './routes/ladder.js';
import { handleAdmin } from './routes/admin.js';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

async function serveStatic(pathname, res) {
  let filePath = join(CLIENT_DIST, pathname === '/' ? 'index.html' : pathname);
  if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
    filePath = join(CLIENT_DIST, 'index.html');
  }
  if (!existsSync(filePath)) {
    sendError(res, 404, 'Not found');
    return;
  }
  const ext = extname(filePath);
  const content = await readFile(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  res.end(content);
}

const server = createServer(async (req, res) => {
  const { pathname } = parseUrl(req.url || '/');

  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathname === '/api/ladder') {
    await handleLadder(req, res);
    return;
  }

  if (pathname.startsWith('/api/admin')) {
    await handleAdmin(req, res, pathname);
    return;
  }

  if (req.method === 'GET' && !pathname.startsWith('/api')) {
    await serveStatic(pathname, res);
    return;
  }

  sendError(res, 404, 'Not found');
});

server.listen(PORT, () => {
  console.log(`Knowledge Ladder server running on http://localhost:${PORT}`);
});

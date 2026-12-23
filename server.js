import http from 'node:http';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SHOWCASE_DIR = path.resolve(ROOT_DIR, 'showcase');

const DEFAULT_HOST = '127.0.0.1';
const DEFAULT_PORT = 3000;

const HOST = process.env.HOST || DEFAULT_HOST;
const parsedPort = Number.parseInt(process.env.PORT ?? String(DEFAULT_PORT), 10);
const PORT = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
  ? parsedPort
  : DEFAULT_PORT;

/**
 * Explicitly blocked top-level prefixes (defense-in-depth on top of allowlist roots).
 * Never expose archive/, server/, docs/, .git/, or project config/scripts.
 */
const BLOCKED_PREFIXES = new Set([
  'archive',
  'server',
  'docs',
  'scripts',
  'shared',
  'supabase',
  'tests',
  'node_modules',
  '.git',
]);

/** @type {Record<string, string>} */
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

/**
 * Send a plain-text HTTP error response.
 * @param {http.ServerResponse} res
 * @param {number} statusCode
 * @param {string} message
 */
function sendError(res, statusCode, message) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(message);
}

/**
 * Resolve a decoded URL pathname into a safe file path inside allowed static roots.
 * Supports:
 *   - `/` -> `public/index.html`
 *   - `/showcase/...` -> `showcase/...`
 *   - `/public/...` -> `public/...` (supports showcase relative references `../../public/...`)
 *   - `/...` -> `public/...`
 *
 * @param {string} decodedPathname
 * @returns {{ errorStatus?: number, errorMessage?: string, redirectLocation?: string, baseDir?: string, targetPath?: string }}
 */
function resolveStaticTarget(decodedPathname) {
  if (decodedPathname.includes('\0') || decodedPathname.includes('\\')) {
    return { errorStatus: 400, errorMessage: '400 Bad Request' };
  }

  const rawSegments = decodedPathname.split('/').filter(Boolean);
  for (const seg of rawSegments) {
    if (seg === '.' || seg === '..' || seg.startsWith('.')) {
      return { errorStatus: 403, errorMessage: '403 Forbidden' };
    }
  }

  if (rawSegments.length > 0 && BLOCKED_PREFIXES.has(rawSegments[0].toLowerCase())) {
    return { errorStatus: 403, errorMessage: '403 Forbidden' };
  }

  let baseDir = PUBLIC_DIR;
  let relSegments = rawSegments;

  if (rawSegments[0] === 'showcase') {
    baseDir = SHOWCASE_DIR;
    relSegments = rawSegments.slice(1);
  } else if (rawSegments[0] === 'public') {
    baseDir = PUBLIC_DIR;
    relSegments = rawSegments.slice(1);
  }

  const targetPath = relSegments.length === 0
    ? path.join(baseDir, 'index.html')
    : path.resolve(baseDir, ...relSegments);

  const relativeCheck = path.relative(baseDir, targetPath);
  if (relativeCheck.startsWith('..') || path.isAbsolute(relativeCheck)) {
    return { errorStatus: 403, errorMessage: '403 Forbidden' };
  }

  return { baseDir, targetPath };
}

/**
 * Verify realpath does not escape baseDir via symlinks.
 * @param {string} baseDir
 * @param {string} filePath
 * @returns {Promise<boolean>}
 */
async function isWithinRealRoot(baseDir, filePath) {
  const [realBase, realTarget] = await Promise.all([
    fs.realpath(baseDir),
    fs.realpath(filePath),
  ]);
  const rel = path.relative(realBase, realTarget);
  return !rel.startsWith('..') && !path.isAbsolute(rel);
}

/**
 * Native HTTP static preview request handler.
 * Kept isolated so future migration to Express + Socket.IO can replace or wrap this cleanly.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
async function handleRequest(req, res) {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return sendError(res, 405, '405 Method Not Allowed');
  }

  const rawUrl = req.url || '/';
  const rawPathname = rawUrl.split('?')[0].split('#')[0];

  let decodedRawPathname;
  try {
    decodedRawPathname = decodeURIComponent(rawPathname);
  } catch {
    return sendError(res, 400, '400 Bad Request: Malformed URI encoding');
  }

  if (
    decodedRawPathname.includes('\0') ||
    decodedRawPathname.includes('\\') ||
    decodedRawPathname.split('/').some((seg) => seg === '..' || seg === '.' || seg.startsWith('.'))
  ) {
    return sendError(res, 403, '403 Forbidden');
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl, `http://${HOST}:${PORT}`);
  } catch {
    return sendError(res, 400, '400 Bad Request');
  }

  let decodedPathname;
  try {
    decodedPathname = decodeURIComponent(parsedUrl.pathname);
  } catch {
    return sendError(res, 400, '400 Bad Request: Malformed URI encoding');
  }

  const resolved = resolveStaticTarget(decodedPathname);
  if (resolved.errorStatus) {
    return sendError(res, resolved.errorStatus, resolved.errorMessage || 'Forbidden');
  }

  let filePath = /** @type {string} */ (resolved.targetPath);
  const baseDir = /** @type {string} */ (resolved.baseDir);

  let stat;
  try {
    stat = await fs.stat(filePath);
  } catch {
    return sendError(res, 404, '404 Not Found');
  }

  if (stat.isDirectory()) {
    if (!parsedUrl.pathname.endsWith('/')) {
      const location = `${parsedUrl.pathname}/${parsedUrl.search}`;
      res.writeHead(301, { Location: location });
      res.end();
      return;
    }

    filePath = path.join(filePath, 'index.html');
    try {
      stat = await fs.stat(filePath);
    } catch {
      return sendError(res, 404, '404 Not Found');
    }
  }

  if (!stat.isFile()) {
    return sendError(res, 403, '403 Forbidden');
  }

  try {
    const safe = await isWithinRealRoot(baseDir, filePath);
    if (!safe) {
      return sendError(res, 403, '403 Forbidden');
    }
  } catch {
    return sendError(res, 404, '404 Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });

  if (method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      sendError(res, 500, '500 Internal Server Error');
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch(() => {
    if (!res.headersSent) {
      sendError(res, 500, '500 Internal Server Error');
    }
  });
});

server.listen(PORT, HOST, () => {
  const baseUrl = `http://${HOST}:${PORT}`;
  console.log('');
  console.log('Dungeon Abyss 2.0 — 本機開發與預覽伺服器已啟動 (Node.js Native HTTP / ESM)');
  console.log('------------------------------------------------------------------------');
  console.log(`  正式大廳首頁 : ${baseUrl}/`);
  console.log(`  正式大廳頁面 : ${baseUrl}/pages/index.html`);
  console.log(`  Showcase 大廳: ${baseUrl}/showcase/lobby/`);
  console.log(`  Showcase GUI : ${baseUrl}/showcase/gui-lab/`);
  console.log('------------------------------------------------------------------------');
  console.log(`  監聽位址     : ${HOST}:${PORT}（僅限本機；已封鎖 archive/、server/、docs/、.git/）`);
  console.log('  停止伺服器   : Ctrl + C');
  console.log('');
});

export { server, handleRequest, resolveStaticTarget };

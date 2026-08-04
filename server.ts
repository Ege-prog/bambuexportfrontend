import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

import contactRouter from './src/routes/contact';
import publicRouter from './src/routes/public';
import adminAuthRouter from './src/routes/admin/auth';
import adminSubmissionsRouter from './src/routes/admin/submissions';
import adminProductsRouter from './src/routes/admin/products';
import adminCategoriesRouter from './src/routes/admin/categories';
import adminSectorsRouter from './src/routes/admin/sectors';
import adminUploadRouter from './src/routes/admin/upload';

async function startServer() {
  // Fail fast and loud on boot rather than deep inside a login/verify request
  // (matches src/lib/db.ts, which already throws immediately if DATABASE_URL is unset).
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set — see .env.example');
  }

  // Safety net: Express 4 does not catch errors thrown inside async route
  // handlers, and Node terminates the process on an unhandled rejection by
  // default. Individual routes are wrapped with asyncHandler() so they get a
  // clean 500 instead — this is the last-resort backstop so a route we
  // missed (or a future one) can never take the whole server down.
  process.on('unhandledRejection', (reason) => {
    console.error('[server] Unhandled rejection:', reason);
  });
  process.on('uncaughtException', (err) => {
    console.error('[server] Uncaught exception:', err);
  });

  const app = express();
  const PORT = 3000;

  // TODO before going live behind a reverse proxy (nginx, Render, Railway,
  // Fly.io, a load balancer, etc.): call app.set('trust proxy', ...) with a
  // value matching that proxy (see https://expressjs.com/en/guide/behind-proxies.html).
  // Without it, req.ip resolves to the proxy's IP for every request, which
  // collapses src/lib/rateLimit.ts's per-IP buckets (used on /login and
  // /contact) into one shared bucket — a few requests from anyone exhausts
  // the limit for everyone. Do NOT set this blindly to `true`: on a deploy
  // with no proxy in front, that trusts a client-supplied X-Forwarded-For
  // header, which lets an attacker spoof any IP and bypass rate limiting
  // entirely.

  // Core middleware
  app.disable('x-powered-by');
  app.use(express.json());

  // Baseline security headers. Not a full helmet-style CSP setup (would need
  // tuning against the Vite/React build and isn't a fix for a specific found
  // vulnerability), but these three are cheap, safe, and directly address
  // findings from the security audit: MIME-sniffing on served uploads,
  // clickjacking of the admin login page, and framework fingerprinting.
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // The production build (dist/) is served wholesale below, but it also
  // contains the bundled server (server.cjs) and its sourcemap, placed there
  // by the esbuild step in `npm run build`. Block them explicitly so the
  // full backend source is never downloadable by a client.
  app.get(['/server.cjs', '/server.cjs.map'], (_req, res) => res.status(404).end());

  // Serve uploaded images as static files
  app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

  // API routes — must be registered before Vite middleware
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api/contact', contactRouter);
  app.use('/api/public', publicRouter);
  app.use('/api/admin/auth', adminAuthRouter);
  app.use('/api/admin/submissions', adminSubmissionsRouter);
  app.use('/api/admin/products', adminProductsRouter);
  app.use('/api/admin/categories', adminCategoriesRouter);
  app.use('/api/admin/sectors', adminSectorsRouter);
  app.use('/api/admin/upload', adminUploadRouter);

  // Frontend
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Global error handler
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[server] Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

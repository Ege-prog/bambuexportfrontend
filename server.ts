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

  const app = express();
  const PORT = 3000;

  // Core middleware
  app.use(express.json());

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

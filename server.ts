import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { authRouter } from './server/routes/authRoutes';
import { eventRouter } from './server/routes/eventRoutes';
import { decorRouter } from './server/routes/decorRoutes';
import { menuRouter } from './server/routes/menuRoutes';
import { inquiryRouter } from './server/routes/inquiryRoutes';
import { settingsRouter } from './server/routes/settingsRoutes';
import { testimonialRouter } from './server/routes/testimonialRoutes';
import { mediaRouter } from './server/routes/mediaRoutes';
import { statsRouter } from './server/routes/statsRoutes';
import { cloudinaryRouter } from './server/routes/cloudinaryRoutes';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'Al-Miraj Grand Marquee & Event Banquet Management API',
      timestamp: new Date().toISOString(),
    });
  });

  // REST API Routes
  app.use('/api/auth', authRouter);
  app.use('/api/events', eventRouter);
  app.use('/api/decorations', decorRouter);
  app.use('/api/menus', menuRouter);
  app.use('/api/inquiries', inquiryRouter);
  app.use('/api/settings', settingsRouter);
  app.use('/api/testimonials', testimonialRouter);
  app.use('/api/media', mediaRouter);
  app.use('/api/stats', statsRouter);
  app.use('/api/cloudinary', cloudinaryRouter);

  // Central Error Handler for APIs
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Unhandled API error:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Internal server error occurred.',
    });
  });

  // Vite Middleware Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🏰 Al-Miraj Grand Marquee & Event Management server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

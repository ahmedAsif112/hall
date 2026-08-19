import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const statsRouter = Router();

// GET /api/stats (Admin analytics dashboard)
statsRouter.get('/', requireAuth, (req: Request, res: Response) => {
  const stats = db.getStats();
  return res.json({
    success: true,
    data: stats,
  });
});

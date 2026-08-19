import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const settingsRouter = Router();

// GET /api/settings (Public)
settingsRouter.get('/', (req: Request, res: Response) => {
  const settings = db.getSettings();
  return res.json({
    success: true,
    data: settings,
  });
});

// PUT /api/settings (Admin only)
settingsRouter.put('/', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateSettings(req.body);
  return res.json({
    success: true,
    message: 'Venue settings updated successfully.',
    data: updated,
  });
});

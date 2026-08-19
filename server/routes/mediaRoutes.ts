import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const mediaRouter = Router();

// GET /api/media
mediaRouter.get('/', (req: Request, res: Response) => {
  const category = req.query.category as string | undefined;
  const items = db.getMedia(category);
  return res.json({
    success: true,
    data: items,
  });
});

// POST /api/media (Admin upload/link registration)
mediaRouter.post('/', requireAuth, (req: Request, res: Response) => {
  const { title, url, type, category, thumbnailUrl } = req.body;

  if (!url || !title) {
    return res.status(400).json({
      success: false,
      message: 'Title and Media URL are required.',
    });
  }

  const created = db.createMedia({
    title,
    url,
    type: type || 'image',
    category: category || 'General',
    thumbnailUrl,
  });

  return res.status(201).json({
    success: true,
    message: 'Media asset cataloged successfully.',
    data: created,
  });
});

// DELETE /api/media/:id (Admin)
mediaRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteMedia(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Media not found.' });
  }
  return res.json({ success: true, message: 'Media asset deleted.' });
});

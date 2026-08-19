import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const eventRouter = Router();

// GET /api/events (Public: returns published; Admin: can pass all=true)
eventRouter.get('/', (req: Request, res: Response) => {
  const category = req.query.category as string | undefined;
  const all = req.query.all === 'true';

  const events = db.getEvents({
    category,
    publishedOnly: !all,
  });

  return res.json({
    success: true,
    data: events,
  });
});

// GET /api/events/:id
eventRouter.get('/:id', (req: Request, res: Response) => {
  const event = db.getEventById(req.params.id);
  if (!event) {
    return res.status(404).json({
      success: false,
      message: 'Event showcase not found.',
    });
  }

  return res.json({
    success: true,
    data: event,
  });
});

// POST /api/events (Admin only)
eventRouter.post('/', requireAuth, (req: Request, res: Response) => {
  const {
    title,
    category,
    date,
    guestCount,
    hallName,
    description,
    coverImage,
    galleryImages,
    videoUrl,
    featured,
    published,
    decorThemeUsed,
    menuPackageUsed,
  } = req.body;

  if (!title || !category || !coverImage) {
    return res.status(400).json({
      success: false,
      message: 'Title, category, and cover image are required fields.',
    });
  }

  const newEvent = db.createEvent({
    title,
    category,
    date: date || new Date().toISOString().split('T')[0],
    guestCount: Number(guestCount) || 500,
    hallName: hallName || 'The Imperial Grand Hall',
    description: description || '',
    coverImage,
    galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
    videoUrl,
    featured: Boolean(featured),
    published: published !== undefined ? Boolean(published) : true,
    decorThemeUsed,
    menuPackageUsed,
  });

  return res.status(201).json({
    success: true,
    message: 'Event created and published successfully.',
    data: newEvent,
  });
});

// PUT /api/events/:id (Admin only)
eventRouter.put('/:id', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateEvent(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Event not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Event details updated successfully.',
    data: updated,
  });
});

// DELETE /api/events/:id (Admin only)
eventRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteEvent(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Event not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Event removed from showcase.',
  });
});

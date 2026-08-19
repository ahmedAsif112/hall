import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const testimonialRouter = Router();

// GET /api/testimonials
testimonialRouter.get('/', (req: Request, res: Response) => {
  const all = req.query.all === 'true';
  const list = db.getTestimonials(!all);
  return res.json({
    success: true,
    data: list,
  });
});

// POST /api/testimonials (Admin or client submission)
testimonialRouter.post('/', (req: Request, res: Response) => {
  const { clientName, eventTitle, rating, comment, date, avatarUrl, published } = req.body;

  if (!clientName || !comment) {
    return res.status(400).json({
      success: false,
      message: 'Client name and comment are required.',
    });
  }

  const created = db.createTestimonial({
    clientName,
    eventTitle: eventTitle || 'Wedding Reception',
    rating: Number(rating) || 5,
    comment,
    date: date || 'Recent Celebration',
    avatarUrl,
    published: published !== undefined ? Boolean(published) : true,
  });

  return res.status(201).json({
    success: true,
    message: 'Testimonial added.',
    data: created,
  });
});

// PUT /api/testimonials/:id (Admin)
testimonialRouter.put('/:id', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateTestimonial(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Testimonial not found.' });
  }
  return res.json({ success: true, message: 'Testimonial updated.', data: updated });
});

// DELETE /api/testimonials/:id (Admin)
testimonialRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteTestimonial(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Testimonial not found.' });
  }
  return res.json({ success: true, message: 'Testimonial deleted.' });
});

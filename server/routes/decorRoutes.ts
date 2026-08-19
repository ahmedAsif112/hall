import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const decorRouter = Router();

// GET /api/decorations
decorRouter.get('/', (req: Request, res: Response) => {
  const category = req.query.category as string | undefined;
  const all = req.query.all === 'true';

  const decorations = db.getDecorations({
    category,
    activeOnly: !all,
  });

  return res.json({
    success: true,
    data: decorations,
  });
});

// GET /api/decorations/:id
decorRouter.get('/:id', (req: Request, res: Response) => {
  const decor = db.getDecorationById(req.params.id);
  if (!decor) {
    return res.status(404).json({
      success: false,
      message: 'Decoration theme not found.',
    });
  }

  return res.json({
    success: true,
    data: decor,
  });
});

// POST /api/decorations (Admin only)
decorRouter.post('/', requireAuth, (req: Request, res: Response) => {
  const { name, category, description, images, price, packageName, active, featured, features } = req.body;

  if (!name || !category) {
    return res.status(400).json({
      success: false,
      message: 'Name and category are required fields.',
    });
  }

  const newDecor = db.createDecoration({
    name,
    category,
    description: description || '',
    images: Array.isArray(images) && images.length > 0 ? images : ['https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?auto=format&fit=crop&w=1000&q=80'],
    price: Number(price) || 0,
    packageName,
    active: active !== undefined ? Boolean(active) : true,
    featured: Boolean(featured),
    features: Array.isArray(features) ? features : [],
  });

  return res.status(201).json({
    success: true,
    message: 'Decoration theme created successfully.',
    data: newDecor,
  });
});

// PUT /api/decorations/:id (Admin only)
decorRouter.put('/:id', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateDecoration(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Decoration theme not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Decoration details updated successfully.',
    data: updated,
  });
});

// DELETE /api/decorations/:id (Admin only)
decorRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteDecoration(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Decoration theme not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Decoration theme deleted.',
  });
});

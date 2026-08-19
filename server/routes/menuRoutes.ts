import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const menuRouter = Router();

// GET /api/menus
menuRouter.get('/', (req: Request, res: Response) => {
  const all = req.query.all === 'true';
  const menus = db.getMenus(!all);

  return res.json({
    success: true,
    data: menus,
  });
});

// GET /api/menus/:id
menuRouter.get('/:id', (req: Request, res: Response) => {
  const menu = db.getMenuById(req.params.id);
  if (!menu) {
    return res.status(404).json({
      success: false,
      message: 'Menu package not found.',
    });
  }

  return res.json({
    success: true,
    data: menu,
  });
});

// POST /api/menus (Admin only)
menuRouter.post('/', requireAuth, (req: Request, res: Response) => {
  const { name, tagline, pricePerPerson, minGuests, description, image, isPopular, active, categories } = req.body;

  if (!name || !pricePerPerson) {
    return res.status(400).json({
      success: false,
      message: 'Package name and price per head are required.',
    });
  }

  const newMenu = db.createMenu({
    name,
    tagline: tagline || '',
    pricePerPerson: Number(pricePerPerson),
    minGuests: Number(minGuests) || 100,
    description: description || '',
    image: image || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    isPopular: Boolean(isPopular),
    active: active !== undefined ? Boolean(active) : true,
    categories: Array.isArray(categories) ? categories : [],
  });

  return res.status(201).json({
    success: true,
    message: 'Banquet menu package created successfully.',
    data: newMenu,
  });
});

// PUT /api/menus/:id (Admin only)
menuRouter.put('/:id', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateMenu(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Menu package not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Menu package updated successfully.',
    data: updated,
  });
});

// DELETE /api/menus/:id (Admin only)
menuRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteMenu(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Menu package not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Menu package deleted.',
  });
});

import { Router, Request, Response } from 'express';
import { db } from '../db';
import { requireAuth } from '../auth';

export const inquiryRouter = Router();

// POST /api/inquiries (Public: customer event planner submission)
inquiryRouter.post('/', (req: Request, res: Response) => {
  const {
    clientName,
    clientPhone,
    clientEmail,
    eventType,
    eventDate,
    timeSlot,
    guestCount,
    hallName,
    decorationId,
    decorationName,
    menuId,
    menuName,
    customMenuDishes,
    selectedAddons,
    estimatedTotal,
    additionalNotes,
  } = req.body;

  if (!clientName || !clientPhone || !eventType || !eventDate) {
    return res.status(400).json({
      success: false,
      message: 'Please provide full name, phone number, event type, and event date.',
    });
  }

  const newInquiry = db.createInquiry({
    clientName,
    clientPhone,
    clientEmail,
    eventType,
    eventDate,
    timeSlot: timeSlot || 'Dinner (7:30 PM - 11:30 PM)',
    guestCount: Number(guestCount) || 300,
    hallName: hallName || 'The Imperial Grand Hall',
    decorationId,
    decorationName,
    menuId,
    menuName,
    customMenuDishes: Array.isArray(customMenuDishes) ? customMenuDishes : [],
    selectedAddons: Array.isArray(selectedAddons) ? selectedAddons : [],
    estimatedTotal: Number(estimatedTotal) || 0,
    additionalNotes,
  });

  return res.status(201).json({
    success: true,
    message: 'Your event inquiry has been logged successfully with our banquet directors.',
    data: newInquiry,
  });
});

// GET /api/inquiries (Admin only)
inquiryRouter.get('/', requireAuth, (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const search = req.query.search as string | undefined;

  const inquiries = db.getInquiries({ status, search });
  return res.json({
    success: true,
    data: inquiries,
  });
});

// GET /api/inquiries/:id (Lookup by ID or Ref Number for customer tracking or admin)
inquiryRouter.get('/:id', (req: Request, res: Response) => {
  const inquiry = db.getInquiryById(req.params.id);
  if (!inquiry) {
    return res.status(404).json({
      success: false,
      message: 'Inquiry reference not found.',
    });
  }

  return res.json({
    success: true,
    data: inquiry,
  });
});

// PATCH /api/inquiries/:id (Admin only: update status, adminNotes)
inquiryRouter.patch('/:id', requireAuth, (req: Request, res: Response) => {
  const updated = db.updateInquiry(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      message: 'Inquiry not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Inquiry updated successfully.',
    data: updated,
  });
});

// DELETE /api/inquiries/:id (Admin only)
inquiryRouter.delete('/:id', requireAuth, (req: Request, res: Response) => {
  const deleted = db.deleteInquiry(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: 'Inquiry not found.',
    });
  }

  return res.json({
    success: true,
    message: 'Inquiry deleted.',
  });
});

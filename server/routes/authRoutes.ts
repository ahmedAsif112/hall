import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../db';
import { generateToken, requireAuth } from '../auth';

export const authRouter = Router();

// POST /api/auth/login
authRouter.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email address and password.',
    });
  }

  const admin = db.getAdmin();

  if (email.toLowerCase().trim() !== admin.email.toLowerCase().trim()) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password credentials.',
    });
  }

  const isValidPassword = bcrypt.compareSync(password, admin.passwordHash);
  if (!isValidPassword) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password credentials.',
    });
  }

  const token = generateToken({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  res.setHeader('Set-Cookie', `admin_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`);

  return res.json({
    success: true,
    message: 'Welcome back, Administrator!',
    token,
    user: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    },
  });
});

// GET /api/auth/me
authRouter.get('/me', requireAuth, (req: Request, res: Response) => {
  const admin = db.getAdmin();
  return res.json({
    success: true,
    user: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    },
  });
});

// POST /api/auth/logout
authRouter.post('/logout', (req: Request, res: Response) => {
  res.setHeader('Set-Cookie', 'admin_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0');
  return res.json({
    success: true,
    message: 'Successfully logged out.',
  });
});

// PUT /api/auth/profile
authRouter.put('/profile', requireAuth, (req: Request, res: Response) => {
  const { name, email, currentPassword, newPassword } = req.body;
  const admin = db.getAdmin();

  if (newPassword) {
    if (!currentPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password is required to set a new password.',
      });
    }

    const isMatch = bcrypt.compareSync(currentPassword, admin.passwordHash);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password does not match records.',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const salt = bcrypt.genSaltSync(10);
    const newHash = bcrypt.hashSync(newPassword, salt);
    db.updateAdmin({
      name: name || admin.name,
      email: email || admin.email,
      passwordHash: newHash,
    });
  } else {
    db.updateAdmin({
      name: name || admin.name,
      email: email || admin.email,
    });
  }

  const updated = db.getAdmin();
  return res.json({
    success: true,
    message: 'Profile and security credentials updated successfully.',
    user: {
      id: updated.id,
      email: updated.email,
      name: updated.name,
      role: updated.role,
    },
  });
});

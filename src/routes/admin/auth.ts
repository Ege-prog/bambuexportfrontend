import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { db } from '../../lib/db';

const router = Router();

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function issueAccessToken(adminId: number, email: string, role: string): string {
  return jwt.sign({ adminId, email, role }, process.env.JWT_SECRET!, { expiresIn: '15m' });
}

router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  const admin = await db.adminUser.findUnique({ where: { email } });

  if (!admin || !admin.isActive) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const accessToken = issueAccessToken(admin.id, admin.email, admin.role);
  const rawToken = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

  await db.adminRefreshToken.create({
    data: { adminUserId: admin.id, tokenHash: hashToken(rawToken), expiresAt },
  });

  await db.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  res.json({
    accessToken,
    refreshToken: rawToken,
    admin: { id: admin.id, email: admin.email, fullName: admin.fullName, role: admin.role },
  });
});

router.post('/refresh', async (req: Request, res: Response) => {
  const { refreshToken } = req.body ?? {};

  if (!refreshToken) {
    res.status(400).json({ error: 'refreshToken is required' });
    return;
  }

  const stored = await db.adminRefreshToken.findUnique({
    where: { tokenHash: hashToken(refreshToken) },
    include: { adminUser: true },
  });

  if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
    res.status(401).json({ error: 'Invalid or expired refresh token' });
    return;
  }

  if (!stored.adminUser.isActive) {
    res.status(401).json({ error: 'Account is disabled' });
    return;
  }

  const accessToken = issueAccessToken(
    stored.adminUser.id,
    stored.adminUser.email,
    stored.adminUser.role,
  );

  res.json({ accessToken });
});

router.post('/logout', async (req: Request, res: Response) => {
  const { refreshToken } = req.body ?? {};

  if (!refreshToken) {
    res.status(400).json({ error: 'refreshToken is required' });
    return;
  }

  await db.adminRefreshToken.updateMany({
    where: { tokenHash: hashToken(refreshToken), revokedAt: null },
    data: { revokedAt: new Date() },
  });

  res.json({ success: true });
});

export default router;

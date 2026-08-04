import { Router, Request, Response } from 'express';
import { db } from '../lib/db';
import { sendContactNotification } from '../lib/email';
import { contactSchema } from '../validation/contact';
import { asyncHandler } from '../lib/asyncHandler';
import { rateLimit } from '../lib/rateLimit';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: 'Too many submissions. Please try again later.',
});

router.post('/', contactLimiter, asyncHandler(async (req: Request, res: Response) => {
  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const { fullName, email, subject, message, productId } = result.data;

  try {
    const submission = await db.contactSubmission.create({
      data: {
        fullName,
        email,
        subject,
        message,
        productId: productId ?? null,
        ipAddress: req.ip ?? null,
      },
    });

    // Non-blocking — a failed email must not fail the request
    sendContactNotification({ fullName, email, subject, message }).catch((err) => {
      console.error('[email] Notification failed:', err);
    });

    res.status(201).json({ success: true, id: submission.id });
  } catch (err) {
    console.error('[contact] DB error:', err);
    res.status(500).json({ error: 'Failed to save submission' });
  }
}));

export default router;

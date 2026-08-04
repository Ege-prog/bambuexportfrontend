import { Router, Request, Response } from 'express';
import { db } from '../../lib/db';
import { requireAdmin } from '../../middleware/requireAdmin';
import { asyncHandler } from '../../lib/asyncHandler';

const router = Router();
router.use(requireAdmin);

const VALID_STATUSES = ['new', 'read', 'replied', 'archived'] as const;

router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(50, parseInt(req.query.limit as string) || 20);
  const status = req.query.status as string | undefined;

  const where = status && VALID_STATUSES.includes(status as any) ? { status } : {};

  const [submissions, total] = await Promise.all([
    db.contactSubmission.findMany({
      where,
      orderBy: { submittedAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        product: { select: { id: true, nameEn: true, nameTr: true } },
      },
    }),
    db.contactSubmission.count({ where }),
  ]);

  res.json({ submissions, total, page, limit, pages: Math.ceil(total / limit) });
}));

router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const submission = await db.contactSubmission.findUnique({
    where: { id: req.params.id },
    include: {
      product: { select: { id: true, nameEn: true, nameTr: true } },
    },
  });

  if (!submission) {
    res.status(404).json({ error: 'Submission not found' });
    return;
  }

  // Auto-mark as read on first open
  if (submission.status === 'new') {
    await db.contactSubmission.update({
      where: { id: submission.id },
      data: { status: 'read', readAt: new Date() },
    });
    submission.status = 'read';
    (submission as any).readAt = new Date();
  }

  res.json(submission);
}));

router.patch('/:id', asyncHandler(async (req: Request, res: Response) => {
  const { status } = req.body ?? {};

  if (!status || !VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(', ')}` });
    return;
  }

  const existing = await db.contactSubmission.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    res.status(404).json({ error: 'Submission not found' });
    return;
  }

  const updated = await db.contactSubmission.update({
    where: { id: req.params.id },
    data: {
      status,
      readAt: status === 'read' && !existing.readAt ? new Date() : existing.readAt,
    },
  });

  res.json(updated);
}));

router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const existing = await db.contactSubmission.findUnique({ where: { id: req.params.id } });
  if (!existing) {
    res.status(404).json({ error: 'Submission not found' });
    return;
  }

  await db.contactSubmission.delete({ where: { id: req.params.id } });
  res.json({ success: true });
}));

export default router;

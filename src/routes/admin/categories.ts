import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../../lib/db';
import { requireAdmin } from '../../middleware/requireAdmin';

const router = Router();
router.use(requireAdmin);

const categoryUpdateSchema = z.object({
  nameEn:       z.string().min(1).max(200),
  nameTr:       z.string().max(200).default(''),
  shortDescEn:  z.string().max(1000).default(''),
  shortDescTr:  z.string().max(1000).default(''),
  imageUrl:     z.string().max(500).default(''),
  sortOrder:    z.number().int().default(0),
  isActive:     z.boolean().default(true),
});

// List all categories (including inactive, for admin)
router.get('/', async (req: Request, res: Response) => {
  const page     = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit    = Math.min(200, parseInt(req.query.limit as string) || 50);
  const search   = req.query.search as string | undefined;

  const where: Record<string, any> = {};
  if (search) {
    where.OR = [
      { nameEn: { contains: search, mode: 'insensitive' } },
      { nameTr: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [categories, total] = await Promise.all([
    db.category.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, slug: true, nameEn: true, nameTr: true,
        shortDescEn: true, shortDescTr: true,
        imageUrl: true, sortOrder: true, isActive: true,
        _count: { select: { products: true } },
      },
    }),
    db.category.count({ where }),
  ]);

  res.json({ categories, total, page, limit, pages: Math.ceil(total / limit) });
});

// Get single category
router.get('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }
  const cat = await db.category.findUnique({ where: { id } });
  if (!cat) { res.status(404).json({ error: 'Not found' }); return; }
  res.json(cat);
});

// Update category
router.put('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.category.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  const result = categoryUpdateSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const cat = await db.category.update({
    where: { id },
    data: result.data,
  });
  res.json(cat);
});

export default router;

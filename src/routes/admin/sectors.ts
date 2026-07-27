import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../../lib/db';
import { requireAdmin } from '../../middleware/requireAdmin';
import { asyncHandler } from '../../lib/asyncHandler';

const router = Router();
router.use(requireAdmin);

const keyProductSchema = z.object({
  en: z.string().max(200),
  tr: z.string().max(200),
});

const sectorSchema = z.object({
  nameEn:        z.string().min(1).max(200),
  nameTr:        z.string().max(200).default(''),
  iconName:      z.string().min(1).max(100),
  descriptionEn: z.string().max(2000).default(''),
  descriptionTr: z.string().max(2000).default(''),
  keyProducts:   z.array(keyProductSchema).default([]),
  sortOrder:     z.number().int().default(0),
  isActive:      z.boolean().default(true),
});

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  let slug = base;
  let counter = 1;
  while (true) {
    const existing = await db.sector.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) break;
    slug = `${base}-${counter++}`;
  }
  return slug;
}

// List sectors (paginated, searchable, includes inactive — for admin)
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const page          = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit         = Math.min(200, parseInt(req.query.limit as string) || 50);
  const search        = req.query.search as string | undefined;
  const isActiveParam = req.query.isActive as string | undefined;

  const where: Record<string, any> = {};
  if (isActiveParam === 'true')  where.isActive = true;
  if (isActiveParam === 'false') where.isActive = false;
  if (search) {
    where.OR = [
      { nameEn: { contains: search, mode: 'insensitive' } },
      { nameTr: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [sectors, total] = await Promise.all([
    db.sector.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.sector.count({ where }),
  ]);

  res.json({ sectors, total, page, limit, pages: Math.ceil(total / limit) });
}));

// Get single sector
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }
  const sector = await db.sector.findUnique({ where: { id } });
  if (!sector) { res.status(404).json({ error: 'Not found' }); return; }
  res.json(sector);
}));

// Create sector
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const result = sectorSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  const slug = await uniqueSlug(toSlug(data.nameEn));

  const sector = await db.sector.create({ data: { ...data, slug } });
  res.status(201).json(sector);
}));

// Update sector
router.put('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.sector.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  const result = sectorSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  // Re-slug only if the English name changed
  const slug = data.nameEn !== existing.nameEn
    ? await uniqueSlug(toSlug(data.nameEn), id)
    : existing.slug;

  const sector = await db.sector.update({ where: { id }, data: { ...data, slug } });
  res.json(sector);
}));

router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.sector.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  if (existing.isActive) {
    // First delete — soft delete, keeps historical references (e.g. Category.sectorIds) intact
    await db.sector.update({ where: { id }, data: { isActive: false } });
    res.json({ success: true, hardDeleted: false });
    return;
  }

  // Already inactive — this is a deliberate second delete, so remove it for good.
  await db.sector.delete({ where: { id } });
  res.json({ success: true, hardDeleted: true });
}));

// Restore a soft-deleted sector
router.patch('/:id/restore', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.sector.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  const sector = await db.sector.update({ where: { id }, data: { isActive: true } });
  res.json(sector);
}));

export default router;

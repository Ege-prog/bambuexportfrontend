import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { db } from '../../lib/db';
import { requireAdmin } from '../../middleware/requireAdmin';
import { asyncHandler } from '../../lib/asyncHandler';
import { deleteImageByUrl } from '../../lib/cloudinary';

const router = Router();
router.use(requireAdmin);

const categorySchema = z.object({
  nameEn:       z.string().min(1).max(200),
  nameTr:       z.string().max(200).default(''),
  shortDescEn:  z.string().max(1000).default(''),
  shortDescTr:  z.string().max(1000).default(''),
  imageUrl:     z.string().max(500).default(''),
  sectorIds:    z.array(z.number().int()).default([]),
  sortOrder:    z.number().int().default(0),
  isActive:     z.boolean().default(true),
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
    const existing = await db.category.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) break;
    slug = `${base}-${counter++}`;
  }
  return slug;
}

const categorySelect = {
  id: true, slug: true, nameEn: true, nameTr: true,
  shortDescEn: true, shortDescTr: true,
  imageUrl: true, sectorIds: true, sortOrder: true, isActive: true,
  _count: { select: { products: true } },
};

// List categories (including inactive, for admin), optionally scoped to a sector
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const page          = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit         = Math.min(200, parseInt(req.query.limit as string) || 50);
  const search        = req.query.search as string | undefined;
  const sectorIdParam = req.query.sectorId as string | undefined;
  const isActiveParam = req.query.isActive as string | undefined;

  const where: Record<string, any> = {};
  if (search) {
    where.OR = [
      { nameEn: { contains: search, mode: 'insensitive' } },
      { nameTr: { contains: search, mode: 'insensitive' } },
    ];
  }
  if (sectorIdParam) {
    const sectorId = parseInt(sectorIdParam);
    if (isNaN(sectorId)) { res.status(400).json({ error: 'Invalid sectorId' }); return; }
    where.sectorIds = { has: sectorId };
  }
  if (isActiveParam === 'true')  where.isActive = true;
  if (isActiveParam === 'false') where.isActive = false;

  const [categories, total] = await Promise.all([
    db.category.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
      select: categorySelect,
    }),
    db.category.count({ where }),
  ]);

  res.json({ categories, total, page, limit, pages: Math.ceil(total / limit) });
}));

// Get single category
router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }
  const cat = await db.category.findUnique({ where: { id } });
  if (!cat) { res.status(404).json({ error: 'Not found' }); return; }
  res.json(cat);
}));

// Create category
router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const result = categorySchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  const slug = await uniqueSlug(toSlug(data.nameEn));

  const cat = await db.category.create({ data: { ...data, slug }, select: categorySelect });
  res.status(201).json(cat);
}));

// Update category
router.put('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.category.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  const result = categorySchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  // Re-slug only if the English name changed
  const slug = data.nameEn !== existing.nameEn
    ? await uniqueSlug(toSlug(data.nameEn), id)
    : existing.slug;

  const cat = await db.category.update({ where: { id }, data: { ...data, slug }, select: categorySelect });

  // Best-effort: drop the old Cloudinary asset once it's no longer referenced.
  // Never blocks the response — a failed cleanup just leaves an orphaned asset.
  if (existing.imageUrl && existing.imageUrl !== data.imageUrl) {
    await deleteImageByUrl(existing.imageUrl);
  }

  res.json(cat);
}));

// Delete category — soft delete first, hard delete (if no products remain) on a deliberate second delete
router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.category.findUnique({ where: { id }, include: { _count: { select: { products: true } } } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  if (existing.isActive) {
    await db.category.update({ where: { id }, data: { isActive: false } });
    res.json({ success: true, hardDeleted: false });
    return;
  }

  if (existing._count.products > 0) {
    res.status(400).json({ error: 'Category still has products assigned to it. Reassign or delete them first.' });
    return;
  }

  await db.category.delete({ where: { id } });
  if (existing.imageUrl) await deleteImageByUrl(existing.imageUrl);
  res.json({ success: true, hardDeleted: true });
}));

// Restore a soft-deleted category
router.patch('/:id/restore', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.category.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Not found' }); return; }

  const cat = await db.category.update({ where: { id }, data: { isActive: true }, select: categorySelect });
  res.json(cat);
}));

export default router;

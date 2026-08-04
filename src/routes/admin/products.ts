import { Router, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { db } from '../../lib/db';
import { requireAdmin } from '../../middleware/requireAdmin';
import { productSchema } from '../../validation/product';
import { asyncHandler } from '../../lib/asyncHandler';

const router = Router();
router.use(requireAdmin);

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
    const existing = await db.product.findUnique({ where: { slug } });
    if (!existing || existing.id === excludeId) break;
    slug = `${base}-${counter++}`;
  }
  return slug;
}

router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(100, parseInt(req.query.limit as string) || 20);
  const search = req.query.search as string | undefined;
  const categoryId = req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined;
  const isActiveParam = req.query.isActive as string | undefined;

  const where: Record<string, any> = {};
  if (isActiveParam === 'true')  where.isActive = true;
  if (isActiveParam === 'false') where.isActive = false;
  if (categoryId) where.categoryId = categoryId;
  if (search) {
    where.OR = [
      { nameEn: { contains: search, mode: 'insensitive' } },
      { nameTr: { contains: search, mode: 'insensitive' } },
      { casNumber: { contains: search } },
      { formula: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      include: { category: { select: { id: true, nameEn: true, nameTr: true } } },
      orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    db.product.count({ where }),
  ]);

  res.json({ products, total, page, limit, pages: Math.ceil(total / limit) });
}));

router.get('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const product = await db.product.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!product) { res.status(404).json({ error: 'Product not found' }); return; }
  res.json(product);
}));

router.post('/', asyncHandler(async (req: Request, res: Response) => {
  const result = productSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  const slug = await uniqueSlug(toSlug(data.nameEn));

  const product = await db.product.create({
    data: { ...data, slug } as Prisma.ProductUncheckedCreateInput,
  });
  res.status(201).json(product);
}));

router.put('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.product.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Product not found' }); return; }

  const result = productSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid input', details: result.error.flatten() });
    return;
  }

  const data = result.data;
  // Re-slug only if the English name changed
  const slug = data.nameEn !== existing.nameEn
    ? await uniqueSlug(toSlug(data.nameEn), id)
    : existing.slug;

  const product = await db.product.update({ where: { id }, data: { ...data, slug } });
  res.json(product);
}));

router.delete('/:id', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.product.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Product not found' }); return; }

  if (existing.isActive) {
    // First delete — soft delete, keeps historical references intact
    await db.product.update({ where: { id }, data: { isActive: false } });
    res.json({ success: true, hardDeleted: false });
    return;
  }

  // Already inactive — this is a deliberate second delete, so remove it for good.
  // Detach any past contact submissions instead of blocking on the FK.
  await db.contactSubmission.updateMany({ where: { productId: id }, data: { productId: null } });
  await db.product.delete({ where: { id } });
  res.json({ success: true, hardDeleted: true });
}));

router.patch('/:id/restore', asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: 'Invalid id' }); return; }

  const existing = await db.product.findUnique({ where: { id } });
  if (!existing) { res.status(404).json({ error: 'Product not found' }); return; }

  const product = await db.product.update({ where: { id }, data: { isActive: true } });
  res.json(product);
}));

export default router;

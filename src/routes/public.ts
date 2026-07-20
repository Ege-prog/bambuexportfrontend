import { Router, Request, Response } from 'express';
import { db } from '../lib/db';

const router = Router();

// Returns active categories with their active products.
// Products.tsx merges this over the static category data so admin changes appear live.
router.get('/products-by-category', async (_req: Request, res: Response) => {
  const cats = await db.category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
    select: {
      slug: true,
      nameEn: true,
      nameTr: true,
      shortDescEn: true,
      shortDescTr: true,
      imageUrl: true,
      products: {
        where: { isActive: true },
        orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
        select: { nameEn: true, nameTr: true },
      },
    },
  });

  // Shape: { [slug]: { en, tr, descEn, descTr, imageUrl } }
  const map: Record<string, {
    en: string[];
    tr: string[];
    nameEn: string;
    nameTr: string;
    descEn: string;
    descTr: string;
    imageUrl: string;
  }> = {};

  for (const cat of cats) {
    map[cat.slug] = {
      nameEn:   cat.nameEn,
      nameTr:   cat.nameTr,
      descEn:   cat.shortDescEn,
      descTr:   cat.shortDescTr,
      imageUrl: cat.imageUrl,
      en: cat.products.map(p => p.nameEn),
      tr: cat.products.map(p => p.nameTr),
    };
  }

  res.json(map);
});

export default router;

import { Router, Request, Response } from 'express';
import { db } from '../lib/db';
import { asyncHandler } from '../lib/asyncHandler';

const router = Router();

// Returns active categories with their active products.
// Products.tsx merges this over the static category data so admin changes appear live.
router.get('/products-by-category', asyncHandler(async (_req: Request, res: Response) => {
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
}));

// Returns { [categorySlug]: sectorSlug[] }, derived from Category.sectorIds —
// the single source of truth for which sectors a category belongs to.
// Products.tsx uses this to filter categories by the selected sector instead
// of a hardcoded mapping, so admin sector/category assignments take effect
// on the public site immediately.
router.get('/category-sector-map', asyncHandler(async (_req: Request, res: Response) => {
  const [categories, sectorRows] = await Promise.all([
    db.category.findMany({ select: { slug: true, sectorIds: true } }),
    db.sector.findMany({ select: { id: true, slug: true } }),
  ]);

  const sectorSlugById = new Map(sectorRows.map(s => [s.id, s.slug]));

  const map: Record<string, string[]> = {};
  for (const cat of categories) {
    map[cat.slug] = cat.sectorIds
      .map(id => sectorSlugById.get(id))
      .filter((slug): slug is string => Boolean(slug));
  }

  res.json(map);
}));

// Returns active sectors shaped exactly like the public Sector type
// (App.tsx previously imported this from a static src/data.ts array).
// keyProducts is stored as [{ en, tr }] and split into parallel
// keyProducts_en/keyProducts_tr arrays here so no downstream component
// needs to change how it reads a sector.
router.get('/sectors', asyncHandler(async (_req: Request, res: Response) => {
  const sectors = await db.sector.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
    select: {
      slug: true,
      nameEn: true,
      nameTr: true,
      iconName: true,
      descriptionEn: true,
      descriptionTr: true,
      keyProducts: true,
    },
  });

  const shaped = sectors.map(s => {
    const pairs = Array.isArray(s.keyProducts) ? s.keyProducts as { en: string; tr: string }[] : [];
    return {
      id: s.slug,
      name_en: s.nameEn,
      name_tr: s.nameTr,
      iconName: s.iconName,
      description_en: s.descriptionEn,
      description_tr: s.descriptionTr,
      keyProducts_en: pairs.map(p => p.en),
      keyProducts_tr: pairs.map(p => p.tr),
    };
  });

  res.json(shaped);
}));

export default router;

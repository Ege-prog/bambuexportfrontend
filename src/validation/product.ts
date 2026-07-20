import { z } from 'zod';

// Accepts string | null | undefined → always outputs a string (empty string for nullish)
const str = (max: number) => z.preprocess(v => v ?? '', z.string().max(max));

const applicationItem = z.object({
  en: z.string(),
  tr: z.string().optional().default(''),
});

export const productSchema = z.object({
  categoryId:    z.number().int().positive(),
  nameEn:        z.string().min(1).max(200),
  nameTr:        str(200),
  casNumber:     z.string().max(50).nullable().optional(),
  formula:       z.string().max(100).nullable().optional(),
  purityEn:      str(200),
  purityTr:      str(200),
  packagingEn:   str(500),
  packagingTr:   str(500),
  descriptionEn: str(2000),
  descriptionTr: str(2000),
  applications:  z.array(applicationItem).default([]),
  sortOrder:     z.number().int().default(0),
  isActive:      z.boolean().default(true),
});

export type ProductInput = z.infer<typeof productSchema>;

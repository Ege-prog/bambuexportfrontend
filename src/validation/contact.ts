import { z } from 'zod';

export const contactSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(5000),
  productId: z.number().int().positive().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

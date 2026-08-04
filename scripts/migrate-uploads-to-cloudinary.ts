import 'dotenv/config';
import fs from 'fs/promises';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { uploadImageBuffer, cloudinary } from '../src/lib/cloudinary';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

// One-off data migration: Category.imageUrl values still pointing at the old
// local-disk upload path (/uploads/<filename>, from before the Cloudinary
// migration) are re-uploaded to Cloudinary and the DB row is repointed at
// the returned secure_url. Local files are left untouched — this only stops
// new records from depending on them, matching the same non-destructive
// approach as migrate-sector-key-products.ts.
async function main() {
  const categories = await db.category.findMany({
    where: { imageUrl: { startsWith: '/uploads/' } },
    select: { id: true, slug: true, imageUrl: true },
  });

  if (categories.length === 0) {
    console.log('No /uploads/ image records found. Nothing to migrate.');
    return;
  }

  console.log(`Found ${categories.length} categor${categories.length === 1 ? 'y' : 'ies'} with a local /uploads/ imageUrl.`);

  let migrated = 0;
  const failures: string[] = [];

  for (const cat of categories) {
    const filename = cat.imageUrl.replace(/^\/uploads\//, '');
    const localPath = path.join(process.cwd(), 'public', 'uploads', filename);

    try {
      const buffer = await fs.readFile(localPath);

      const ext = path.extname(filename);
      const publicId = path.basename(filename, ext)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 80);

      const { url } = await uploadImageBuffer(buffer, publicId);

      // Verify the asset actually exists on Cloudinary before touching the DB.
      const resourcePublicId = new URL(url).pathname
        .replace(/^\/[^/]+\/image\/upload\/(?:v\d+\/)?/, '')
        .replace(/\.[a-zA-Z0-9]+$/, '');
      await cloudinary.api.resource(resourcePublicId, { resource_type: 'image' });

      await db.category.update({ where: { id: cat.id }, data: { imageUrl: url } });

      console.log(`${cat.slug}: ${cat.imageUrl} -> ${url}`);
      migrated += 1;
    } catch (err) {
      console.error(`${cat.slug}: FAILED —`, err instanceof Error ? err.message : err);
      failures.push(cat.slug);
    }
  }

  console.log(`\nDone. ${migrated}/${categories.length} record(s) migrated and verified on Cloudinary.`);
  if (failures.length > 0) {
    console.log(`Failed (left unchanged): ${failures.join(', ')}`);
  }
}

main()
  .catch(err => { console.error(err); process.exitCode = 1; })
  .finally(() => db.$disconnect());

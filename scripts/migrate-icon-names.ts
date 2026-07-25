import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { resolveIconId } from '../src/lib/iconMap';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

// One-off data migration: normalizes legacy PascalCase iconName values
// (e.g. "Sprout", "Building2") stored by the old free-text icon input into
// the lowercase ids the new IconPicker/iconMap expect (e.g. "sprout",
// "building"). Safe to re-run — already-normalized rows are left untouched.
async function main() {
  const sectors = await db.sector.findMany({ select: { id: true, iconName: true } });

  let migrated = 0;
  for (const sector of sectors) {
    const normalized = resolveIconId(sector.iconName);
    if (normalized !== sector.iconName) {
      await db.sector.update({ where: { id: sector.id }, data: { iconName: normalized } });
      console.log(`sector ${sector.id}: "${sector.iconName}" -> "${normalized}"`);
      migrated++;
    }
  }

  console.log(`Done. ${migrated} of ${sectors.length} sector(s) migrated.`);
}

main()
  .catch(err => { console.error(err); process.exitCode = 1; })
  .finally(() => db.$disconnect());

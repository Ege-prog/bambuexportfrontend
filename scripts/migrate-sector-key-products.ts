import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

// One-off data migration: backfills Sector.keyProducts (added by the
// add_sector_key_products migration) from the keyProducts_en/tr pairs that
// used to live in the now-deleted static src/data.ts, so the public site's
// "Core Chemicals" tags keep showing the same content after the switch to
// a fully DB-driven sector list.
const KEY_PRODUCTS: Record<string, { en: string; tr: string }[]> = {
  agriculture: [
    { en: 'Citric Acid', tr: 'Sitrik Asit' },
    { en: 'Glycerin USP', tr: 'Gliserin USP' },
    { en: 'Propylene Glycol', tr: 'Propilen Glikol' },
    { en: 'Sodium Benzoate', tr: 'Sodyum Benzoat' },
  ],
  pesticides: [
    { en: 'Formic Acid 85%', tr: 'Formik Asit %85' },
    { en: 'Acetic Acid Glacial', tr: 'Asetik Asit Glasiyel' },
    { en: 'Monoethanolamine (MEA)', tr: 'Monoetanolamin (MEA)' },
    { en: 'Triethanolamine (TEA)', tr: 'Trietanolamin (TEA)' },
  ],
  paint: [
    { en: 'Titanium Dioxide', tr: 'Titanyum Dioksit' },
    { en: 'Liquid Epoxy Resin', tr: 'Sıvı Epoksi Reçine' },
    { en: 'Butyl Acetate', tr: 'Butil Asetat' },
    { en: 'Methyl Ethyl Ketone', tr: 'Metil Etil Keton' },
    { en: 'Organic Pigments', tr: 'Organik Pigmentler' },
  ],
  plastics: [
    { en: 'Stearic Acid', tr: 'Stearik Asit' },
    { en: 'Dioctyl Phthalate (DOP)', tr: 'Dioktil Fitalat (DOP)' },
    { en: 'Solid Epoxy Resin', tr: 'Katı Epoksi Reçine' },
  ],
  packaging: [
    { en: 'SLES 70%', tr: 'SLES %70' },
    { en: 'LABSA 96%', tr: 'LABSA %96' },
    { en: 'Isopropyl Alcohol (IPA)', tr: 'İzopropil Alkol (IPA)' },
  ],
  construction_structure: [
    { en: 'Polyaluminum Chloride (PAC)', tr: 'Polialüminyum Klorür (PAC)' },
    { en: 'Hydrogen Peroxide 50%', tr: 'Hidrojen Peroksit %50' },
    { en: 'Activated Carbon', tr: 'Aktif Karbon' },
  ],
};

async function main() {
  let migrated = 0;
  for (const [slug, keyProducts] of Object.entries(KEY_PRODUCTS)) {
    const result = await db.sector.updateMany({ where: { slug }, data: { keyProducts } });
    if (result.count > 0) {
      console.log(`${slug}: set ${keyProducts.length} key products`);
      migrated += result.count;
    } else {
      console.warn(`${slug}: no matching sector found — skipped`);
    }
  }
  console.log(`Done. ${migrated} sector(s) updated.`);
}

main()
  .catch(err => { console.error(err); process.exitCode = 1; })
  .finally(() => db.$disconnect());

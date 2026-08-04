import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

// ── Sectors ──────────────────────────────────────────────────────────────────

const SECTORS = [
  { slug: 'agriculture',          nameEn: 'Agriculture',           nameTr: 'Tarım',       iconName: 'sprout',     descriptionEn: 'Specialized plant nutrition ingredients, organic aids, and raw materials for high-yield, sustainable agricultural production.', descriptionTr: 'Yüksek verimli ve sürdürülebilir tarımsal üretim için özel bitki besleme elementleri, organik girdiler ve hammaddeler.', sortOrder: 1, keyProducts: [{ en: 'Citric Acid', tr: 'Sitrik Asit' }, { en: 'Glycerin USP', tr: 'Gliserin USP' }, { en: 'Propylene Glycol', tr: 'Propilen Glikol' }, { en: 'Sodium Benzoate', tr: 'Sodyum Benzoat' }] },
  { slug: 'pesticides',           nameEn: 'Pesticides',            nameTr: 'Zirai İlaç',  iconName: 'shield',     descriptionEn: 'High-purity organic acids, neutralising agents, and amine intermediates for modern crop protection and pesticide formulation.', descriptionTr: 'Modern bitki koruma ve zirai ilaç formülasyonları için yüksek saflıkta organik asitler, nötralizasyon ajanları ve amin ara ürünleri.', sortOrder: 2, keyProducts: [{ en: 'Formic Acid 85%', tr: 'Formik Asit %85' }, { en: 'Acetic Acid Glacial', tr: 'Asetik Asit Glasiyel' }, { en: 'Monoethanolamine (MEA)', tr: 'Monoetanolamin (MEA)' }, { en: 'Triethanolamine (TEA)', tr: 'Trietanolamin (TEA)' }] },
  { slug: 'paint',                nameEn: 'Paint',                 nameTr: 'Boya',        iconName: 'paintbrush', descriptionEn: 'Premium solvents, binders, organic pigments, and curing agents for industrial paints, protective coatings, and printing inks.', descriptionTr: 'Endüstriyel boyalar, koruyucu kaplamalar ve matbaa mürekkepleri için birinci sınıf solventler, bağlayıcılar, organik pigmentler ve sertleştiriciler.', sortOrder: 3, keyProducts: [{ en: 'Titanium Dioxide', tr: 'Titanyum Dioksit' }, { en: 'Liquid Epoxy Resin', tr: 'Sıvı Epoksi Reçine' }, { en: 'Butyl Acetate', tr: 'Butil Asetat' }, { en: 'Methyl Ethyl Ketone', tr: 'Metil Etil Keton' }, { en: 'Organic Pigments', tr: 'Organik Pigmentler' }] },
  { slug: 'plastics',             nameEn: 'Plastics',              nameTr: 'Plastik',     iconName: 'cpu',        descriptionEn: 'Saturated fatty acids, high-efficiency plasticizers, and solid resins optimizing the processing and durability of polymers.', descriptionTr: 'Polimerlerin işlenmesini ve dayanıklılığını optimize eden doymuş yağ asitleri, yüksek verimli plastikleştiriciler ve katı reçineler.', sortOrder: 4, keyProducts: [{ en: 'Stearic Acid', tr: 'Stearik Asit' }, { en: 'Dioctyl Phthalate (DOP)', tr: 'Dioktil Fitalat (DOP)' }, { en: 'Solid Epoxy Resin', tr: 'Katı Epoksi Reçine' }] },
  { slug: 'packaging',            nameEn: 'Packaging',             nameTr: 'Ambalaj',     iconName: 'layers',     descriptionEn: 'Primary chemical raw materials, active surfactants, and sanitizing agents for packaging production and synthetic coatings.', descriptionTr: 'Ambalaj üretimi ve sentetik kaplamalar için birincil kimyasal hammaddeler, aktif sürfaktanlar ve gıda ambalaj koruyucu ajanlar.', sortOrder: 5, keyProducts: [{ en: 'SLES 70%', tr: 'SLES %70' }, { en: 'LABSA 96%', tr: 'LABSA %96' }, { en: 'Isopropyl Alcohol (IPA)', tr: 'İzopropil Alkol (IPA)' }] },
  { slug: 'construction_structure', nameEn: 'Construction & Structure', nameTr: 'Yapı', iconName: 'building', descriptionEn: 'Water treatment polymers, powerful oxidizing/reducing agents, and processing chemicals for building and infrastructure materials.', descriptionTr: 'Yapı ve altyapı malzemeleri için su arıtma polimerleri, güçlü oksitleyici/indirgeyici ajanlar ve proses kimyasalları.', sortOrder: 6, keyProducts: [{ en: 'Polyaluminum Chloride (PAC)', tr: 'Polialüminyum Klorür (PAC)' }, { en: 'Hydrogen Peroxide 50%', tr: 'Hidrojen Peroksit %50' }, { en: 'Activated Carbon', tr: 'Aktif Karbon' }] },
];

// ── Categories ────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { slug: 'c-alkoller', nameEn: 'Alcohols', nameTr: 'Alkoller', shortDescEn: 'High-purity mono and polyhydric alcohols for solvents, intermediates, and antiseptics.', shortDescTr: 'Solventler, ara ürünler ve antiseptikler için yüksek saflıkta alkoller.', imageUrl: 'https://images.unsplash.com/photo-1617155093730-a8bf47be792d?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','packaging','agriculture'], exampleProducts: [{ en: 'Isopropyl Alcohol (IPA)' }, { en: 'Methanol' }, { en: 'Ethanol' }, { en: 'Butyl Glycol' }], sortOrder: 1 },
  { slug: 'c-aminler', nameEn: 'Amines', nameTr: 'Aminler', shortDescEn: 'Multifunctional neutralizing amines for gas sweetening, detergents, and coatings.', shortDescTr: 'Gaz tatlandırma, deterjanlar ve kaplamalar için çok fonksiyonlu aminler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-917b799d-d43e-4c82-b5b2-a27dae67d867.png', sectorSlugs: ['pesticides','paint','construction_structure'], exampleProducts: [{ en: 'Monoethanolamine (MEA)' }, { en: 'Diethanolamine (DEA)' }, { en: 'Triethanolamine (TEA)' }], sortOrder: 2 },
  { slug: 'c-asitler', nameEn: 'Acids', nameTr: 'Asitler', shortDescEn: 'Technical and food-grade acids for preservation, metal treatment, and pH control.', shortDescTr: 'Koruma, metal işleme ve pH kontrolü için teknik ve gıda sınıfı asitler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-13806b85-9398-4836-b640-5145f8eebff3.png', sectorSlugs: ['agriculture','pesticides','construction_structure'], exampleProducts: [{ en: 'Acetic Acid 99%' }, { en: 'Formic Acid 85%' }, { en: 'Phosphoric Acid 85%' }, { en: 'Citric Acid Monohydrate' }], sortOrder: 3 },
  { slug: 'c-bitki-koklendirici', nameEn: 'Plant Rooting Agents', nameTr: 'Bitki Köklendirici', shortDescEn: 'Agrochemical auxins for root initiation and vascular development in crops.', shortDescTr: 'Ürünlerde köklenme başlatma için agrokimyasal oksinler.', imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['agriculture'], exampleProducts: [{ en: 'Indole-3-Butyric Acid (IBA)' }, { en: 'Alpha-Naphthaleneacetic Acid (NAA)' }], sortOrder: 4 },
  { slug: 'c-boya-poliuretan', nameEn: 'Paint & Polyurethane Sector', nameTr: 'Boya ve Poliüretan Sektörü', shortDescEn: 'Polymeric binders, acrylic resins, and rutile TiO2 for architectural and automotive coatings.', shortDescTr: 'Mimari ve otomotiv kaplamaları için polimer bağlayıcılar ve rutil TiO2.', imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Titanium Dioxide Rutile' }, { en: 'Acrylic Resins' }, { en: 'Catalysts' }], sortOrder: 5 },
  { slug: 'c-deterjan-kozmetik', nameEn: 'Detergent & Cosmetics Sector', nameTr: 'Deterjan ve Kozmetik Sektörü', shortDescEn: 'Ultra-pure surfactants and emulsifiers for cosmetics and industrial detergents.', shortDescTr: 'Kozmetik ve endüstriyel deterjanlar için ultra saf sürfaktanlar.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-d62d7460-5051-471a-ae35-f6aa2d19a4a7.png', sectorSlugs: ['packaging'], exampleProducts: [{ en: 'SLES 70%' }, { en: 'LABSA 96%' }, { en: 'Glycerin USP' }], sortOrder: 6 },
  { slug: 'c-diger-kimyasallar', nameEn: 'Other Chemicals', nameTr: 'Diğer Kimyasallar', shortDescEn: 'Specialty salts, process catalysts, and niche chemicals for complex B2B requirements.', shortDescTr: 'Karmaşık B2B gereksinimleri için özel tuzlar ve proses katalizörleri.', imageUrl: 'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','packaging','pesticides','construction_structure','agriculture','plastics'], exampleProducts: [{ en: 'Calcium Chloride' }, { en: 'Ammonium Persulfate' }], sortOrder: 7 },
  { slug: 'c-emulgatorler', nameEn: 'Emulsifiers', nameTr: 'Emülgatörler', shortDescEn: 'High-performance agents to stabilize oil-in-water systems in cosmetics and food.', shortDescTr: 'Kozmetik ve gıdada yağ-su sistemlerini stabilize eden ajanlar.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-a7944408-bd13-45f9-a2c3-648ad8199974.png', sectorSlugs: ['packaging','agriculture'], exampleProducts: [{ en: 'Polysorbate 20 / 80' }, { en: 'Glyceryl Monostearate (GMS)' }], sortOrder: 8 },
  { slug: 'c-epoksi-seyreltici', nameEn: 'Epoxy Reactive Diluents', nameTr: 'Epoksi Reaktif Seyreltici', shortDescEn: 'Low-viscosity glycidyl ethers to reduce epoxy resin viscosity in floor coatings.', shortDescTr: 'Zemin kaplamalarında epoksi reçine viskozitesini düşüren glisidil eterler.', imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Butyl Glycidyl Ether (BGE)' }, { en: 'Neopentyl Glycol Diglycidyl Ether' }], sortOrder: 9 },
  { slug: 'c-epoksi-sertlestirici', nameEn: 'Epoxy Curing Agents', nameTr: 'Epoksi Sertleştirme Ajanı', shortDescEn: 'Modified cycloaliphatic amines and polyamides for high-strength epoxy systems.', shortDescTr: 'Yüksek mukavemetli epoksi sistemler için modifiye sikloalifatik aminler.', imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Polyamide Hardeners' }, { en: 'Cycloaliphatic Amines' }, { en: 'Phenalkamines' }], sortOrder: 10 },
  { slug: 'c-epoksi-recineler', nameEn: 'Epoxy Resins', nameTr: 'Epoxy Reçineler', shortDescEn: 'Liquid and solid bisphenol-A epoxy resins for flooring, marine, and protective coatings.', shortDescTr: 'Zemin, denizcilik ve koruyucu kaplamalar için sıvı ve katı epoksi reçineler.', imageUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Liquid Epoxy Resin (DGEBA)' }, { en: 'Solid Epoxy Resin' }], sortOrder: 11 },
  { slug: 'c-esterler', nameEn: 'Esters', nameTr: 'Esterler', shortDescEn: 'Organic ester solvents for coatings, adhesives, and gravure printing inks.', shortDescTr: 'Kaplamalar, yapıştırıcılar ve gravür baskı mürekkepleri için ester solventler.', imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','pesticides'], exampleProducts: [{ en: 'Ethyl Acetate' }, { en: 'Butyl Acetate' }, { en: 'Methyl Acetate' }], sortOrder: 12 },
  { slug: 'c-glikoller', nameEn: 'Ethylene & Propylene Glycols', nameTr: 'Etilen ve Propilen Glikoller', shortDescEn: 'Industrial and USP-grade glycols for antifreeze, HVAC, and cosmetics.', shortDescTr: 'Antifriz, HVAC ve kozmetikler için endüstriyel ve USP sınıfı glikoller.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-9e62143f-5f71-4870-8ff1-8efbd37ed62e.jpg', sectorSlugs: ['paint','packaging','plastics','agriculture'], exampleProducts: [{ en: 'Monopropylene Glycol (MPG USP / Tech)' }, { en: 'Monoethylene Glycol (MEG)' }], sortOrder: 13 },
  { slug: 'c-fatty-asitler', nameEn: 'Fatty Acids', nameTr: 'Fatty Asitler', shortDescEn: 'Distilled vegetable fatty acids for rubber, plasticizers, and personal care.', shortDescTr: 'Kauçuk, plastikleştiriciler ve kişisel bakım için distile bitkisel yağ asitleri.', imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','packaging'], exampleProducts: [{ en: 'Stearic Acid (Triple Pressed)' }, { en: 'Oleic Acid' }], sortOrder: 14 },
  { slug: 'c-formamitler', nameEn: 'Formamides', nameTr: 'Formamitler', shortDescEn: 'Polar aprotic solvents for acrylic fiber spinning and pharmaceutical synthesis.', shortDescTr: 'Akrilik elyaf eğirme ve farmasötik sentez için polar aprotik solventler.', imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['pesticides','paint'], exampleProducts: [{ en: 'Dimethylformamide (DMF)' }, { en: 'Formamide' }], sortOrder: 15 },
  { slug: 'c-genel-kimyasallar', nameEn: 'General Chemicals', nameTr: 'Genel Kimyasallar', shortDescEn: 'Alkaline flakes, mineral carbonates, and pH adjusters for heavy industry.', shortDescTr: 'Ağır sanayi için alkali payetler, mineral karbonatlar ve pH ayarlayıcılar.', imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['construction_structure','packaging','pesticides'], exampleProducts: [{ en: 'Sodium Hydroxide (Flakes/Pearls)' }, { en: 'Calcium Carbonate' }], sortOrder: 16 },
  { slug: 'c-gida-yem', nameEn: 'Food & Feed Sector', nameTr: 'Gıda ve Yem Sektörü', shortDescEn: 'Certified preservatives, pH buffers, and feed additives for food safety.', shortDescTr: 'Gıda güvenliği için sertifikalı koruyucular, pH tamponları ve yem katkıları.', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['agriculture'], exampleProducts: [{ en: 'Potassium Sorbate USP' }, { en: 'Sodium Benzoate' }, { en: 'Calcium Propionate' }], sortOrder: 17 },
  { slug: 'c-gubre-zirai', nameEn: 'Fertilizer & Agro Sector', nameTr: 'Gübre ve Zirai İlaç Sektörü', shortDescEn: 'Trace element chelates and soil conditioners to maximize crop yields.', shortDescTr: 'Ürün verimini artırmak için eser element şelatları ve toprak düzenleyiciler.', imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['agriculture'], exampleProducts: [{ en: 'Magnesium Sulfate Heptahydrate' }, { en: 'Zinc Sulfate Monohydrate' }], sortOrder: 18 },
  { slug: 'c-hidrokarbonlar', nameEn: 'Hydrocarbons', nameTr: 'Hidrokarbonlar', shortDescEn: 'Aromatic and aliphatic hydrocarbon fractions for varnishes and rubber.', shortDescTr: 'Vernikler ve kauçuk için aromatik ve alifatik hidrokarbon fraksiyonları.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-3fed7df9-74b1-434b-bc26-f71376166ed8.png', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Toluene' }, { en: 'Xylene (Ortho/Meta/Para)' }, { en: 'White Spirit' }], sortOrder: 19 },
  { slug: 'c-izosiyanatlar', nameEn: 'Isocyanates', nameTr: 'İzosiyanatlar', shortDescEn: 'MDI and TDI isomers for polyurethane foams, insulation, and adhesives.', shortDescTr: 'Poliüretan köpükler, yalıtım ve yapıştırıcılar için MDI ve TDI izomerleri.', imageUrl: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','paint'], exampleProducts: [{ en: 'MDI (Polymeric)' }, { en: 'TDI (Toluene Diisocyanate 80/20)' }], sortOrder: 20 },
  { slug: 'c-karisim-ajani', nameEn: 'Blending Agents', nameTr: 'Karışım Ajanı', shortDescEn: 'Stabilizers and dispersants to prevent phase splitting in liquid formulations.', shortDescTr: 'Sıvı formülasyonlarda faz ayrışmasını önleyen stabilizatörler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-243306d7-0e3c-4dce-aae5-b300e1435e69.png', sectorSlugs: ['paint','packaging','agriculture'], exampleProducts: [{ en: 'Emulsion Stabilizers' }, { en: 'Dispersion Agents' }], sortOrder: 21 },
  { slug: 'c-keklesme-onleyiciler', nameEn: 'Anti-Caking Agents', nameTr: 'Kekleşme Önleyiciler', shortDescEn: 'Amorphous silicas preventing clumping in hygroscopic powders and salts.', shortDescTr: 'Higroskopik toz ve tuzlarda topaklanmayı önleyen amorf silika.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-00cd4591-61c6-4905-8e97-d6aa24385f0b.png', sectorSlugs: ['agriculture','packaging'], exampleProducts: [{ en: 'Sodium Ferrocyanide' }, { en: 'Amorphous Silica (Silicon Dioxide)' }], sortOrder: 22 },
  { slug: 'c-ketonlar', nameEn: 'Ketones', nameTr: 'Ketonlar', shortDescEn: 'Fast-evaporating ketone solvents for lacquers, inks, and adhesives.', shortDescTr: 'Laklar, mürekkepler ve yapıştırıcılar için hızlı buharlaşan keton solventler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-415342ea-6907-43e6-be26-7be0db4ae917.png', sectorSlugs: ['paint'], exampleProducts: [{ en: 'Acetone 99.9%' }, { en: 'Methyl Ethyl Ketone (MEK)' }, { en: 'Methyl Isobutyl Ketone (MIBK)' }], sortOrder: 23 },
  { slug: 'c-kivam-arttiricilar', nameEn: 'Thickeners', nameTr: 'Kıvam Arttırıcılar', shortDescEn: 'Cellulose ethers and carbomers for viscosity control in coatings and cosmetics.', shortDescTr: 'Kaplamalar ve kozmetiklerde viskozite kontrolü için selüloz eterleri.', imageUrl: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['packaging','paint'], exampleProducts: [{ en: 'Carbomer 940' }, { en: 'Hydroxyethyl Cellulose (HEC)' }], sortOrder: 24 },
  { slug: 'c-klorlu-solventler', nameEn: 'Chlorinated Solvents', nameTr: 'Klorlu Solventler', shortDescEn: 'Non-flammable chlorinated compounds for degreasing and precision cleaning.', shortDescTr: 'Yağ giderme ve hassas temizlik için yanmaz klorlu bileşikler.', imageUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','pesticides'], exampleProducts: [{ en: 'Methylene Chloride (MDC)' }, { en: 'Perchloroethylene (PCE)' }], sortOrder: 25 },
  { slug: 'c-kopuk-kesici', nameEn: 'Defoamers', nameTr: 'Köpük Kesici', shortDescEn: 'Silicone emulsions and mineral-oil defoamers for wastewater and paper mills.', shortDescTr: 'Atık su arıtma ve kağıt fabrikaları için silikon köpük gidericiler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-ebdf1c68-e202-4df4-a9b4-aa04b6eed6a7.png', sectorSlugs: ['construction_structure','paint'], exampleProducts: [{ en: 'Silicone-based Antifoam Emulsions' }, { en: 'Mineral Oil-based Defoamers' }], sortOrder: 26 },
  { slug: 'c-koruyucular', nameEn: 'Preservatives', nameTr: 'Koruyucular', shortDescEn: 'Broad-spectrum biocides and organic salts for cosmetics and water-based paints.', shortDescTr: 'Kozmetik ve su bazlı boyalar için geniş spektrumlu biyositler.', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['packaging','agriculture'], exampleProducts: [{ en: 'Phenoxyethanol' }, { en: 'Methylparaben' }, { en: 'Sodium Benzoate Granular' }], sortOrder: 27 },
  { slug: 'c-lignosulfonatlar', nameEn: 'Lignosulfonates', nameTr: 'Lignosülfonatlar', shortDescEn: 'Sulfonated wood polymers as concrete superplasticizers and dispersants.', shortDescTr: 'Beton süperakışkanlaştırıcı ve dispersan olarak sülfonatlı odun polimerleri.', imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','construction_structure'], exampleProducts: [{ en: 'Sodium Lignosulfonate' }, { en: 'Calcium Lignosulfonate' }], sortOrder: 28 },
  { slug: 'c-mdf-sektoru', nameEn: 'MDF Sector', nameTr: 'Mdf Sektörü', shortDescEn: 'Urea-formaldehyde resins and paraffin emulsions for MDF and wood composites.', shortDescTr: 'MDF ve ahşap kompozitler için üre-formaldehit reçineleri ve parafin emülsiyonları.', imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','paint'], exampleProducts: [{ en: 'Urea Formaldehyde Adhesive' }, { en: 'Paraffin Emulsion' }], sortOrder: 29 },
  { slug: 'c-nmp', nameEn: 'NMP - N-Methyl-2-Pyrrolidone', nameTr: 'NMP - N Metil Prolidon', shortDescEn: 'High-purity dipolar aprotic solvent for lithium-ion battery and semiconductor processes.', shortDescTr: 'Lityum-iyon pil ve yarı iletken işlemleri için yüksek saflıkta dipolar aprotik solvent.', imageUrl: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','paint'], exampleProducts: [{ en: 'N-Methyl-2-Pyrrolidone (NMP) 99.9% Electronic' }], sortOrder: 30 },
  { slug: 'c-pigmentler', nameEn: 'Pigments', nameTr: 'Pigmentler', shortDescEn: 'Organic, inorganic, and phthalocyanine pigments for plastics, coatings, and inks.', shortDescTr: 'Plastikler, kaplamalar ve mürekkepler için organik ve inorganik pigmentler.', imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Phthalocyanine Blue (Beta 15:3)' }, { en: 'Carbon Black' }, { en: 'Iron Oxide Yellow' }], sortOrder: 31 },
  { slug: 'c-polyoller', nameEn: 'Polyols', nameTr: 'Polyoller', shortDescEn: 'Polyether and polyester polyols for rigid insulation, flexible foams, and PU systems.', shortDescTr: 'Sert yalıtım, esnek köpükler ve PU sistemleri için polyoller.', imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','paint'], exampleProducts: [{ en: 'Polyether Polyol (Flexible/Rigid)' }, { en: 'Polyester Polyol Aliphatic' }], sortOrder: 32 },
  { slug: 'c-recine-sektoru', nameEn: 'Resin Sector', nameTr: 'Reçine Sektörü', shortDescEn: 'Unsaturated polyester and alkyd resins for composites and marine gelcoats.', shortDescTr: 'Kompozitler ve marin jelkot uygulamaları için doymamış polyester reçineleri.', imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Unsaturated Orthophthalic Polyester Resin' }, { en: 'Alkyd Resins' }], sortOrder: 33 },
  { slug: 'c-seyreltme-ajani', nameEn: 'Diluting Agents', nameTr: 'Seyreltme Ajanı', shortDescEn: 'Low-viscosity diluents optimizing viscosity of paints and epoxy resins.', shortDescTr: 'Boya ve epoksi reçinelerin viskozitesini optimize eden düşük viskoziteli seyreltici.', imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['paint','plastics'], exampleProducts: [{ en: 'Epoxy Monofunctional Diluents' }, { en: 'Ketone-based Diluent Blends' }], sortOrder: 34 },
  { slug: 'c-silikonlar', nameEn: 'Silicones', nameTr: 'Silikonlar', shortDescEn: 'Organo-functional silicone polymers for sealants, release agents, and textiles.', shortDescTr: 'Sızdırmazlık, kalıp ayırıcı ve tekstil için organo-fonksiyonel silikon polimerleri.', imageUrl: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','pesticides'], exampleProducts: [{ en: 'Amino Silicone Emulsions' }, { en: 'Mold Release Silicone' }], sortOrder: 35 },
  { slug: 'c-silikon-yaglari', nameEn: 'Silicone Oils', nameTr: 'Silikon Yağları', shortDescEn: 'PDMS fluids in calibrated viscosities for insulation, defoaming, and cosmetics.', shortDescTr: 'Yalıtım, köpük giderme ve kozmetik için kalibre edilmiş viskozitede PDMS sıvılar.', imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['plastics','pesticides','packaging'], exampleProducts: [{ en: 'Dimethicone (PDMS) 100 / 350 / 1000 Viscosity' }], sortOrder: 36 },
  { slug: 'c-sulfoksitler', nameEn: 'Sulfoxides', nameTr: 'Sülfoksitler', shortDescEn: 'DMSO as a safe aprotic carrier solvent for agrochemicals and pharma synthesis.', shortDescTr: 'Agrokimyasallar ve farmasötik sentez için güvenli DMSO taşıyıcı solvent.', imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80', sectorSlugs: ['agriculture'], exampleProducts: [{ en: 'Dimethyl Sulfoxide (DMSO) 99.9% Pharma/Industrial' }], sortOrder: 37 },
  { slug: 'c-tasiyici-cozuculer', nameEn: 'Carriers & Solvents', nameTr: 'Taşıyıcı ve Çözücüler', shortDescEn: 'Advanced carrier solvents for stable crop protection and specialty coatings.', shortDescTr: 'Stabil bitki koruma ve özel kaplamalar için gelişmiş taşıyıcı solventler.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-14f31b69-96ce-42ee-b04c-020a7811234d.png', sectorSlugs: ['agriculture','paint'], exampleProducts: [{ en: 'Hexylene Glycol' }, { en: 'Cyclohexanone' }], sortOrder: 38 },
  { slug: 'c-tuzlar', nameEn: 'Salts', nameTr: 'Tuzlar', shortDescEn: 'Industrial salts as electrolytes, fixatives, and fillers for textiles and detergents.', shortDescTr: 'Tekstil ve deterjanlar için elektrolit, fikse edici ve dolgu malzemesi tuzlar.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-19ef8b1d-256a-4a97-831b-586cff6b96f1.png', sectorSlugs: ['pesticides','construction_structure','packaging'], exampleProducts: [{ en: 'Refined Sodium Chloride' }, { en: 'Sodium Sulfate Anhydrous' }], sortOrder: 39 },
  { slug: 'c-waxlar', nameEn: 'Waxes', nameTr: 'Waxlar', shortDescEn: 'Refined polyethylene, paraffin, and microcrystalline waxes for rubber and packaging.', shortDescTr: 'Kauçuk ve ambalaj için rafine polietilen, parafin ve mikrokristal mumlar.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-08-52c50c6a-cedd-4690-9571-0e81c4a6d427.png', sectorSlugs: ['plastics','pesticides'], exampleProducts: [{ en: 'Polyethylene Wax (PE Wax)' }, { en: 'Paraffin Wax (58/60)' }], sortOrder: 40 },
  { slug: 'c-yaglar', nameEn: 'Oils', nameTr: 'Yağlar', shortDescEn: 'Refined mineral and vegetable oils for metal machining, textile, and cosmetics.', shortDescTr: 'Metal işleme, tekstil ve kozmetik için rafine mineral ve bitkisel yağlar.', imageUrl: 'https://cdn.phototourl.com/free/2026-07-07-40af8fc0-ff7f-4d3f-a59a-aa6fa4c7a9d2.png', sectorSlugs: ['pesticides','packaging'], exampleProducts: [{ en: 'Light Liquid Paraffin (Cosmetic/Pharma Grade)' }, { en: 'Castor Oil' }], sortOrder: 41 },
];

// ── Products ──────────────────────────────────────────────────────────────────
// Derived directly from the examples_en / examples_tr arrays in Products.tsx

type P = { slug: string; nameEn: string; nameTr: string; categorySlug: string; sortOrder: number };

const PRODUCTS: P[] = [
  // c-alkoller
  { slug: 'isopropyl-alcohol-ipa',            nameEn: 'Isopropyl Alcohol (IPA)',            nameTr: 'İzopropil Alkol (IPA)',            categorySlug: 'c-alkoller',            sortOrder: 1 },
  { slug: 'methanol',                          nameEn: 'Methanol',                           nameTr: 'Metanol',                          categorySlug: 'c-alkoller',            sortOrder: 2 },
  { slug: 'ethanol',                           nameEn: 'Ethanol',                            nameTr: 'Etanol',                           categorySlug: 'c-alkoller',            sortOrder: 3 },
  { slug: 'butyl-glycol',                      nameEn: 'Butyl Glycol',                       nameTr: 'Butil Glikol',                     categorySlug: 'c-alkoller',            sortOrder: 4 },
  { slug: 'isobutanol',                        nameEn: 'Isobutanol',                         nameTr: 'İzobütanol',                       categorySlug: 'c-alkoller',            sortOrder: 5 },
  // c-aminler
  { slug: 'monoethanolamine-mea',              nameEn: 'Monoethanolamine (MEA)',              nameTr: 'Monoetanolamin (MEA)',              categorySlug: 'c-aminler',             sortOrder: 1 },
  { slug: 'diethanolamine-dea',                nameEn: 'Diethanolamine (DEA)',                nameTr: 'Dietanolamin (DEA)',                categorySlug: 'c-aminler',             sortOrder: 2 },
  { slug: 'triethanolamine-tea',               nameEn: 'Triethanolamine (TEA)',               nameTr: 'Trietanolamin (TEA)',               categorySlug: 'c-aminler',             sortOrder: 3 },
  { slug: 'morpholine',                        nameEn: 'Morpholine',                         nameTr: 'Morfolin',                         categorySlug: 'c-aminler',             sortOrder: 4 },
  // c-asitler
  { slug: 'acetic-acid-99',                   nameEn: 'Acetic Acid 99%',                    nameTr: 'Asetik Asit %99',                  categorySlug: 'c-asitler',             sortOrder: 1 },
  { slug: 'formic-acid-85',                   nameEn: 'Formic Acid 85%',                    nameTr: 'Formik Asit %85',                  categorySlug: 'c-asitler',             sortOrder: 2 },
  { slug: 'phosphoric-acid-85',               nameEn: 'Phosphoric Acid 85%',                nameTr: 'Fosforik Asit %85',                categorySlug: 'c-asitler',             sortOrder: 3 },
  { slug: 'citric-acid-monohydrate',          nameEn: 'Citric Acid Monohydrate',            nameTr: 'Sitrik Asit Monohidrat',           categorySlug: 'c-asitler',             sortOrder: 4 },
  // c-bitki-koklendirici
  { slug: 'indole-3-butyric-acid-iba',        nameEn: 'Indole-3-Butyric Acid (IBA)',        nameTr: 'İndol-3-Bütirik Asit (IBA)',       categorySlug: 'c-bitki-koklendirici',  sortOrder: 1 },
  { slug: 'alpha-naphthaleneacetic-acid-naa', nameEn: 'Alpha-Naphthaleneacetic Acid (NAA)', nameTr: 'Alfa-Naftalin Asetik Asit (NAA)',  categorySlug: 'c-bitki-koklendirici',  sortOrder: 2 },
  { slug: 'gibberellic-acid-ga3',             nameEn: 'Gibberellic Acid (GA3)',              nameTr: 'Gibberellik Asit (GA3)',            categorySlug: 'c-bitki-koklendirici',  sortOrder: 3 },
  // c-boya-poliuretan
  { slug: 'titanium-dioxide-rutile',          nameEn: 'Titanium Dioxide Rutile',            nameTr: 'Titanyum Dioksit Rutil',           categorySlug: 'c-boya-poliuretan',     sortOrder: 1 },
  { slug: 'acrylic-resins',                   nameEn: 'Acrylic Resins',                     nameTr: 'Akrilik Reçineler',                categorySlug: 'c-boya-poliuretan',     sortOrder: 2 },
  { slug: 'catalysts',                        nameEn: 'Catalysts',                          nameTr: 'Katalizörler',                     categorySlug: 'c-boya-poliuretan',     sortOrder: 3 },
  { slug: 'surface-leveling-agents',          nameEn: 'Surface Leveling Agents',            nameTr: 'Yüzey Düzelticiler',               categorySlug: 'c-boya-poliuretan',     sortOrder: 4 },
  // c-deterjan-kozmetik
  { slug: 'sles-70',                          nameEn: 'SLES 70%',                           nameTr: 'SLES %70 (Sodyum Lauril Eter Sülfat)', categorySlug: 'c-deterjan-kozmetik', sortOrder: 1 },
  { slug: 'labsa-96',                         nameEn: 'LABSA 96%',                          nameTr: 'LABSA %96',                        categorySlug: 'c-deterjan-kozmetik',   sortOrder: 2 },
  { slug: 'cocamidopropyl-betaine-capb',      nameEn: 'Cocamidopropyl Betaine (CAPB)',      nameTr: 'Kokamidopropil Betain (CAPB)',      categorySlug: 'c-deterjan-kozmetik',   sortOrder: 3 },
  { slug: 'glycerin-usp',                     nameEn: 'Glycerin USP',                       nameTr: 'Gliserin USP',                     categorySlug: 'c-deterjan-kozmetik',   sortOrder: 4 },
  // c-diger-kimyasallar
  { slug: 'calcium-chloride',                 nameEn: 'Calcium Chloride',                   nameTr: 'Kalsiyum Klorür',                  categorySlug: 'c-diger-kimyasallar',   sortOrder: 1 },
  { slug: 'ammonium-persulfate',              nameEn: 'Ammonium Persulfate',                nameTr: 'Amonyum Persülfat',                categorySlug: 'c-diger-kimyasallar',   sortOrder: 2 },
  { slug: 'sodium-metabisulfite',             nameEn: 'Sodium Metabisulfite',               nameTr: 'Sodyum Metabisülfit',              categorySlug: 'c-diger-kimyasallar',   sortOrder: 3 },
  // c-emulgatorler
  { slug: 'polysorbate-20-80',               nameEn: 'Polysorbate 20 / 80',               nameTr: 'Polisorbat 20 / 80',               categorySlug: 'c-emulgatorler',        sortOrder: 1 },
  { slug: 'glyceryl-monostearate-gms',       nameEn: 'Glyceryl Monostearate (GMS)',        nameTr: 'Gliseril Monostearat (GMS)',        categorySlug: 'c-emulgatorler',        sortOrder: 2 },
  { slug: 'peg-40-hydrogenated-castor-oil',  nameEn: 'PEG-40 Hydrogenated Castor Oil',    nameTr: 'PEG-40 Hidrojenize Hint Yağı',     categorySlug: 'c-emulgatorler',        sortOrder: 3 },
  // c-epoksi-seyreltici
  { slug: 'c12-c14-alkyl-glycidyl-ether',    nameEn: 'C12-C14 Alkyl Glycidyl Ether',      nameTr: 'C12-C14 Alkil Glisidil Eter',      categorySlug: 'c-epoksi-seyreltici',   sortOrder: 1 },
  { slug: 'butyl-glycidyl-ether-bge',        nameEn: 'Butyl Glycidyl Ether (BGE)',         nameTr: 'Butil Glisidil Eter (BGE)',         categorySlug: 'c-epoksi-seyreltici',   sortOrder: 2 },
  { slug: 'neopentyl-glycol-diglycidyl-ether', nameEn: 'Neopentyl Glycol Diglycidyl Ether', nameTr: 'Neopentil Glikol Diglisidil Eter', categorySlug: 'c-epoksi-seyreltici', sortOrder: 3 },
  // c-epoksi-sertlestirici
  { slug: 'polyamide-hardeners',             nameEn: 'Polyamide Hardeners',                nameTr: 'Poliamid Sertleştiriciler',         categorySlug: 'c-epoksi-sertlestirici', sortOrder: 1 },
  { slug: 'cycloaliphatic-amines',           nameEn: 'Cycloaliphatic Amines',              nameTr: 'Sikloalifatik Aminler',             categorySlug: 'c-epoksi-sertlestirici', sortOrder: 2 },
  { slug: 'phenalkamines',                   nameEn: 'Phenalkamines',                      nameTr: 'Fenalkaminler',                     categorySlug: 'c-epoksi-sertlestirici', sortOrder: 3 },
  // c-epoksi-recineler
  { slug: 'liquid-epoxy-resin-dgeba',        nameEn: 'Liquid Epoxy Resin (DGEBA)',          nameTr: 'Sıvı Epoksi Reçine (DGEBA)',        categorySlug: 'c-epoksi-recineler',    sortOrder: 1 },
  { slug: 'solid-epoxy-resin',               nameEn: 'Solid Epoxy Resin',                  nameTr: 'Katı Epoksi Reçine',                categorySlug: 'c-epoksi-recineler',    sortOrder: 2 },
  { slug: 'bisphenol-f-epoxy-resin',         nameEn: 'Bisphenol F Epoxy Resin',            nameTr: 'Bisfeol A/F Epoksi Reçine',         categorySlug: 'c-epoksi-recineler',    sortOrder: 3 },
  // c-esterler
  { slug: 'ethyl-acetate',                   nameEn: 'Ethyl Acetate',                      nameTr: 'Etil Asetat',                       categorySlug: 'c-esterler',            sortOrder: 1 },
  { slug: 'butyl-acetate',                   nameEn: 'Butyl Acetate',                      nameTr: 'Butil Asetat',                      categorySlug: 'c-esterler',            sortOrder: 2 },
  { slug: 'methyl-acetate',                  nameEn: 'Methyl Acetate',                     nameTr: 'Metil Asetat',                      categorySlug: 'c-esterler',            sortOrder: 3 },
  { slug: 'isobutyl-acetate',                nameEn: 'Isobutyl Acetate',                   nameTr: 'İzobutil Asetat',                   categorySlug: 'c-esterler',            sortOrder: 4 },
  // c-glikoller
  { slug: 'monopropylene-glycol-mpg',        nameEn: 'Monopropylene Glycol (MPG USP / Tech)', nameTr: 'Monopropilen Glikol (MPG USP / Tech)', categorySlug: 'c-glikoller',     sortOrder: 1 },
  { slug: 'monoethylene-glycol-meg',         nameEn: 'Monoethylene Glycol (MEG)',           nameTr: 'Monoetilen Glikol (MEG)',           categorySlug: 'c-glikoller',           sortOrder: 2 },
  { slug: 'diethylene-glycol-deg',           nameEn: 'Diethylene Glycol (DEG)',             nameTr: 'Dietilen Glikol (DEG)',             categorySlug: 'c-glikoller',           sortOrder: 3 },
  // c-fatty-asitler
  { slug: 'stearic-acid-triple-pressed',     nameEn: 'Stearic Acid (Triple Pressed)',       nameTr: 'Stearik Asit (Triple Pressed)',     categorySlug: 'c-fatty-asitler',       sortOrder: 1 },
  { slug: 'oleic-acid',                      nameEn: 'Oleic Acid',                         nameTr: 'Oleik Asit',                        categorySlug: 'c-fatty-asitler',       sortOrder: 2 },
  { slug: 'distilled-palm-fatty-acid',       nameEn: 'Distilled Palm Fatty Acid',          nameTr: 'Distile Palm Yağı Asidi',           categorySlug: 'c-fatty-asitler',       sortOrder: 3 },
  // c-formamitler
  { slug: 'dimethylformamide-dmf',           nameEn: 'Dimethylformamide (DMF)',             nameTr: 'Dimetilformamid (DMF)',             categorySlug: 'c-formamitler',         sortOrder: 1 },
  { slug: 'monomethylformamide',             nameEn: 'Monomethylformamide',                nameTr: 'Monometilformamid',                categorySlug: 'c-formamitler',         sortOrder: 2 },
  { slug: 'formamide',                       nameEn: 'Formamide',                          nameTr: 'Formamid',                         categorySlug: 'c-formamitler',         sortOrder: 3 },
  // c-genel-kimyasallar
  { slug: 'sodium-hydroxide-flakes-pearls',  nameEn: 'Sodium Hydroxide (Flakes/Pearls)',   nameTr: 'Sodyum Hidroksit (Payet/Boncuk)',   categorySlug: 'c-genel-kimyasallar',   sortOrder: 1 },
  { slug: 'calcium-carbonate',               nameEn: 'Calcium Carbonate',                  nameTr: 'Kalsiyum Karbonat',                categorySlug: 'c-genel-kimyasallar',   sortOrder: 2 },
  { slug: 'potassium-hydroxide',             nameEn: 'Potassium Hydroxide',                nameTr: 'Potasyum Hidroksit',               categorySlug: 'c-genel-kimyasallar',   sortOrder: 3 },
  // c-gida-yem
  { slug: 'potassium-sorbate-usp',           nameEn: 'Potassium Sorbate USP',              nameTr: 'Potasyum Sorbat USP',              categorySlug: 'c-gida-yem',            sortOrder: 1 },
  { slug: 'sodium-benzoate',                 nameEn: 'Sodium Benzoate',                    nameTr: 'Sodyum Benzoat',                   categorySlug: 'c-gida-yem',            sortOrder: 2 },
  { slug: 'calcium-propionate',              nameEn: 'Calcium Propionate',                 nameTr: 'Kalsiyum Propiyonat',              categorySlug: 'c-gida-yem',            sortOrder: 3 },
  { slug: 'l-lysine',                        nameEn: 'L-Lysine',                           nameTr: 'L-Lizin',                          categorySlug: 'c-gida-yem',            sortOrder: 4 },
  // c-gubre-zirai
  { slug: 'magnesium-sulfate-heptahydrate',  nameEn: 'Magnesium Sulfate Heptahydrate',     nameTr: 'Magnezyum Sülfat Heptahidrat',     categorySlug: 'c-gubre-zirai',         sortOrder: 1 },
  { slug: 'zinc-sulfate-monohydrate',        nameEn: 'Zinc Sulfate Monohydrate',           nameTr: 'Çinko Sülfat Monohidrat',          categorySlug: 'c-gubre-zirai',         sortOrder: 2 },
  { slug: 'amino-acid-chelates',             nameEn: 'Amino Acid Chelates',                nameTr: 'Aminoasit Şelatları',              categorySlug: 'c-gubre-zirai',         sortOrder: 3 },
  // c-hidrokarbonlar
  { slug: 'toluene',                         nameEn: 'Toluene',                            nameTr: 'Toluen',                           categorySlug: 'c-hidrokarbonlar',      sortOrder: 1 },
  { slug: 'xylene-ortho-meta-para',          nameEn: 'Xylene (Ortho/Meta/Para)',           nameTr: 'Ksilen (Orto/Meta/Para)',           categorySlug: 'c-hidrokarbonlar',      sortOrder: 2 },
  { slug: 'white-spirit',                    nameEn: 'White Spirit (Solvent 40)',           nameTr: 'White Spirit (Solvent 40)',         categorySlug: 'c-hidrokarbonlar',      sortOrder: 3 },
  { slug: 'hexane',                          nameEn: 'Hexane',                             nameTr: 'Heksan',                           categorySlug: 'c-hidrokarbonlar',      sortOrder: 4 },
  // c-izosiyanatlar
  { slug: 'mdi-polymeric',                   nameEn: 'MDI (Polymeric Methylene Diphenyl Diisocyanate)', nameTr: 'MDI (Polimerik Metilen Difenil Diizosiyanat)', categorySlug: 'c-izosiyanatlar', sortOrder: 1 },
  { slug: 'tdi-80-20',                       nameEn: 'TDI (Toluene Diisocyanate 80/20)',   nameTr: 'TDI (Toluen Diizosiyanat 80/20)', categorySlug: 'c-izosiyanatlar',       sortOrder: 2 },
  // c-karisim-ajani
  { slug: 'homogeneity-enhancers',           nameEn: 'Homogeneity Enhancers',              nameTr: 'Homojenlik Arttırıcılar',          categorySlug: 'c-karisim-ajani',       sortOrder: 1 },
  { slug: 'emulsion-stabilizers',            nameEn: 'Emulsion Stabilizers',               nameTr: 'Emülsiyon Stabilizatörleri',       categorySlug: 'c-karisim-ajani',       sortOrder: 2 },
  { slug: 'dispersion-agents',               nameEn: 'Dispersion Agents',                  nameTr: 'Dispersiyon Ajanları',             categorySlug: 'c-karisim-ajani',       sortOrder: 3 },
  // c-keklesme-onleyiciler
  { slug: 'sodium-ferrocyanide',             nameEn: 'Sodium Ferrocyanide',                nameTr: 'Sodyum Ferrosiyanür (Sarı Prusat)', categorySlug: 'c-keklesme-onleyiciler', sortOrder: 1 },
  { slug: 'amorphous-silica',               nameEn: 'Amorphous Silica (Silicon Dioxide)',  nameTr: 'Amorf Silika (Silikon Dioksit)',    categorySlug: 'c-keklesme-onleyiciler', sortOrder: 2 },
  // c-ketonlar
  { slug: 'acetone-99-9',                   nameEn: 'Acetone 99.9%',                      nameTr: 'Aseton %99.9',                     categorySlug: 'c-ketonlar',            sortOrder: 1 },
  { slug: 'methyl-ethyl-ketone-mek',        nameEn: 'Methyl Ethyl Ketone (MEK)',           nameTr: 'Metil Etil Keton (MEK)',            categorySlug: 'c-ketonlar',            sortOrder: 2 },
  { slug: 'methyl-isobutyl-ketone-mibk',    nameEn: 'Methyl Isobutyl Ketone (MIBK)',       nameTr: 'Metil İzobutil Keton (MIBK)',       categorySlug: 'c-ketonlar',            sortOrder: 3 },
  // c-kivam-arttiricilar
  { slug: 'carbomer-940',                   nameEn: 'Carbomer 940',                       nameTr: 'Karbomer 940',                     categorySlug: 'c-kivam-arttiricilar',  sortOrder: 1 },
  { slug: 'hydroxyethyl-cellulose-hec',     nameEn: 'Hydroxyethyl Cellulose (HEC)',        nameTr: 'Hidroksietil Selüloz (HEC)',        categorySlug: 'c-kivam-arttiricilar',  sortOrder: 2 },
  { slug: 'candelilla-xanthan-gum',         nameEn: 'Candelilla / Xanthan Gum',            nameTr: 'Kandilila / Ksantan Sakızı',       categorySlug: 'c-kivam-arttiricilar',  sortOrder: 3 },
  // c-klorlu-solventler
  { slug: 'methylene-chloride-mdc',         nameEn: 'Methylene Chloride (MDC)',            nameTr: 'Metilen Klorür (MDC)',              categorySlug: 'c-klorlu-solventler',   sortOrder: 1 },
  { slug: 'perchloroethylene-pce',          nameEn: 'Perchloroethylene (PCE)',             nameTr: 'Perkloretilen (PCE)',               categorySlug: 'c-klorlu-solventler',   sortOrder: 2 },
  { slug: 'trichlorofluoromethane',         nameEn: 'Trichlorofluoromethane',              nameTr: 'Trikloroflorometan',               categorySlug: 'c-klorlu-solventler',   sortOrder: 3 },
  // c-kopuk-kesici
  { slug: 'silicone-antifoam-emulsions',    nameEn: 'Silicone-based Antifoam Emulsions',   nameTr: 'Silikon Bazlı Köpük Kesici Emülsiyonlar', categorySlug: 'c-kopuk-kesici', sortOrder: 1 },
  { slug: 'mineral-oil-defoamers',          nameEn: 'Mineral Oil-based Defoamers',         nameTr: 'Mineral Yağ Esaslı Köpük Kesiciler', categorySlug: 'c-kopuk-kesici',    sortOrder: 2 },
  // c-koruyucular
  { slug: 'phenoxyethanol',                 nameEn: 'Phenoxyethanol',                      nameTr: 'Fenoksietanol',                    categorySlug: 'c-koruyucular',         sortOrder: 1 },
  { slug: 'methylparaben',                  nameEn: 'Methylparaben',                       nameTr: 'Metilparaben',                     categorySlug: 'c-koruyucular',         sortOrder: 2 },
  { slug: 'sodium-benzoate-granular',       nameEn: 'Sodium Benzoate Granular',            nameTr: 'Sodyum Benzoat Granalı',           categorySlug: 'c-koruyucular',         sortOrder: 3 },
  // c-lignosulfonatlar
  { slug: 'sodium-lignosulfonate',          nameEn: 'Sodium Lignosulfonate',               nameTr: 'Sodyum Lignosülfonat',             categorySlug: 'c-lignosulfonatlar',    sortOrder: 1 },
  { slug: 'calcium-lignosulfonate',         nameEn: 'Calcium Lignosulfonate',              nameTr: 'Kalsiyum Lignosülfonat',           categorySlug: 'c-lignosulfonatlar',    sortOrder: 2 },
  // c-mdf-sektoru
  { slug: 'urea-formaldehyde-adhesive',     nameEn: 'Urea Formaldehyde Adhesive',          nameTr: 'Üre Formaldehit Tutkalı',          categorySlug: 'c-mdf-sektoru',         sortOrder: 1 },
  { slug: 'melamine-formaldehyde-resins',   nameEn: 'Melamine Formaldehyde Resins',        nameTr: 'Melamin Formaldehit Reçineleri',   categorySlug: 'c-mdf-sektoru',         sortOrder: 2 },
  { slug: 'paraffin-emulsion',              nameEn: 'Paraffin Emulsion',                   nameTr: 'Parafin Emülsiyonu',               categorySlug: 'c-mdf-sektoru',         sortOrder: 3 },
  // c-nmp
  { slug: 'nmp-99-9',                       nameEn: 'N-Methyl-2-Pyrrolidone (NMP) 99.9% USP/Electronic', nameTr: 'N-Metil-2-Pirrolidon (NMP) %99.9 USP/Electronic', categorySlug: 'c-nmp', sortOrder: 1 },
  // c-pigmentler
  { slug: 'phthalocyanine-blue-15-3',       nameEn: 'Phthalocyanine Blue (Beta 15:3)',     nameTr: 'Ftalosiyanin Mavisi (Beta 15:3)',   categorySlug: 'c-pigmentler',          sortOrder: 1 },
  { slug: 'carbon-black',                   nameEn: 'Carbon Black',                        nameTr: 'Karbon Siyahı',                    categorySlug: 'c-pigmentler',          sortOrder: 2 },
  { slug: 'iron-oxide-yellow',              nameEn: 'Iron Oxide Yellow',                   nameTr: 'Demir Oksit Sarı',                 categorySlug: 'c-pigmentler',          sortOrder: 3 },
  { slug: 'titanium-dioxide',               nameEn: 'Titanium Dioxide',                    nameTr: 'Titanyum Dioksit',                 categorySlug: 'c-pigmentler',          sortOrder: 4 },
  // c-polyoller
  { slug: 'polyether-polyol',               nameEn: 'Polyether Polyol (Flexible/Rigid)',   nameTr: 'Polieter Poliol (Esnek/Sert Köpük)', categorySlug: 'c-polyoller',         sortOrder: 1 },
  { slug: 'polyester-polyol-aliphatic',     nameEn: 'Polyester Polyol Aliphatic',          nameTr: 'Polyester Poliol Alifatik',         categorySlug: 'c-polyoller',          sortOrder: 2 },
  { slug: 'copolymer-polyol',               nameEn: 'Copolymer Polyol',                    nameTr: 'Kopolimer Poliol',                  categorySlug: 'c-polyoller',          sortOrder: 3 },
  // c-recine-sektoru
  { slug: 'unsaturated-orthophthalic-polyester-resin', nameEn: 'Unsaturated Orthophthalic Polyester Resin', nameTr: 'Doymamış Ortoptalik Polyester Reçine', categorySlug: 'c-recine-sektoru', sortOrder: 1 },
  { slug: 'isophthalic-resin',              nameEn: 'Isophthalic Resin',                   nameTr: 'İzofitalik Reçine',                 categorySlug: 'c-recine-sektoru',     sortOrder: 2 },
  { slug: 'alkyd-resins',                   nameEn: 'Alkyd Resins',                        nameTr: 'Alkid Reçineleri',                  categorySlug: 'c-recine-sektoru',     sortOrder: 3 },
  // c-seyreltme-ajani
  { slug: 'epoxy-monofunctional-diluents',  nameEn: 'Epoxy Monofunctional Diluents',       nameTr: 'Epoksi Monofonksiyonel Seyrelticiler', categorySlug: 'c-seyreltme-ajani', sortOrder: 1 },
  { slug: 'ketone-diluent-blends',          nameEn: 'Ketone-based Diluent Blends',         nameTr: 'Keton Bazlı Seyreltici Çözeltiler', categorySlug: 'c-seyreltme-ajani',   sortOrder: 2 },
  // c-silikonlar
  { slug: 'silicone-rubber-catalysts',      nameEn: 'Silicone Rubber Catalysts',           nameTr: 'Silikon Kauçuk Katalizörleri',     categorySlug: 'c-silikonlar',          sortOrder: 1 },
  { slug: 'amino-silicone-emulsions',       nameEn: 'Amino Silicone Emulsions',            nameTr: 'Amino Silikon Emülsiyonları',      categorySlug: 'c-silikonlar',          sortOrder: 2 },
  { slug: 'mold-release-silicone',          nameEn: 'Mold Release Silicone',               nameTr: 'Kalıp Ayırıcı Silikon',            categorySlug: 'c-silikonlar',          sortOrder: 3 },
  // c-silikon-yaglari
  { slug: 'dimethicone-pdms',               nameEn: 'Dimethicone (PDMS) 100 / 350 / 1000 Viscosity', nameTr: 'Dimetikon (PDMS) 100 / 350 / 1000 Viskozite', categorySlug: 'c-silikon-yaglari', sortOrder: 1 },
  // c-sulfoksitler
  { slug: 'dmso-99-9',                      nameEn: 'Dimethyl Sulfoxide (DMSO) 99.9% Pharma/Industrial', nameTr: 'Dimetil Sülfoksit (DMSO) %99.9 Pharma/Industrial', categorySlug: 'c-sulfoksitler', sortOrder: 1 },
  // c-tasiyici-cozuculer
  { slug: 'hexylene-glycol',                nameEn: 'Hexylene Glycol',                     nameTr: 'Heksilen Glikol',                  categorySlug: 'c-tasiyici-cozuculer',  sortOrder: 1 },
  { slug: 'methyl-ethyl-ketone-carrier',    nameEn: 'Methyl Ethyl Ketone',                 nameTr: 'Metil Etil Keton',                 categorySlug: 'c-tasiyici-cozuculer',  sortOrder: 2 },
  { slug: 'cyclohexanone',                  nameEn: 'Cyclohexanone',                       nameTr: 'Siklohekzanon',                    categorySlug: 'c-tasiyici-cozuculer',  sortOrder: 3 },
  // c-tuzlar
  { slug: 'refined-sodium-chloride',        nameEn: 'Refined Sodium Chloride',             nameTr: 'Rafine Sodyum Klorür (Sanayi Tuzu)', categorySlug: 'c-tuzlar',           sortOrder: 1 },
  { slug: 'sodium-sulfate-anhydrous',       nameEn: 'Sodium Sulfate Anhydrous',            nameTr: 'Sodyum Sülfat Susuz',              categorySlug: 'c-tuzlar',              sortOrder: 2 },
  { slug: 'ammonium-chloride',              nameEn: 'Ammonium Chloride',                   nameTr: 'Amonyum Klorür',                   categorySlug: 'c-tuzlar',              sortOrder: 3 },
  // c-waxlar
  { slug: 'polyethylene-wax',               nameEn: 'Polyethylene Wax (PE Wax)',            nameTr: 'Polietilen Wax (PE Wax)',           categorySlug: 'c-waxlar',              sortOrder: 1 },
  { slug: 'paraffin-wax-58-60',             nameEn: 'Paraffin Wax (58/60)',                nameTr: 'Parafin Wax (58/60)',               categorySlug: 'c-waxlar',              sortOrder: 2 },
  { slug: 'carnauba-wax-beeswax',           nameEn: 'Carnauba Wax / Beeswax',              nameTr: 'Karnuba Waxı / Arı Balmumu',       categorySlug: 'c-waxlar',              sortOrder: 3 },
  // c-yaglar
  { slug: 'light-liquid-paraffin',          nameEn: 'Light Liquid Paraffin (Cosmetic/Pharma Grade)', nameTr: 'Hafif Likit Parafin (Kozmetik/İlaç Sınıfı)', categorySlug: 'c-yaglar', sortOrder: 1 },
  { slug: 'castor-oil',                     nameEn: 'Castor Oil',                          nameTr: 'Castor Yağı (Hint Yağı)',           categorySlug: 'c-yaglar',              sortOrder: 2 },
  { slug: 'textile-coning-oils',            nameEn: 'Textile Coning Oils',                 nameTr: 'Tekstil İplik Yağları',             categorySlug: 'c-yaglar',              sortOrder: 3 },
];

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Seeding database...');

  // 1. Sectors
  const sectorMap: Record<string, number> = {};
  for (const s of SECTORS) {
    const sector = await db.sector.upsert({
      where: { slug: s.slug },
      update: { nameEn: s.nameEn, nameTr: s.nameTr, iconName: s.iconName, descriptionEn: s.descriptionEn, descriptionTr: s.descriptionTr, keyProducts: s.keyProducts, sortOrder: s.sortOrder },
      create: { slug: s.slug, nameEn: s.nameEn, nameTr: s.nameTr, iconName: s.iconName, descriptionEn: s.descriptionEn, descriptionTr: s.descriptionTr, keyProducts: s.keyProducts, sortOrder: s.sortOrder },
    });
    sectorMap[s.slug] = sector.id;
  }
  console.log(`  ✓ ${SECTORS.length} sectors`);

  // 2. Categories
  const categoryMap: Record<string, number> = {};
  for (const c of CATEGORIES) {
    const sectorIds = c.sectorSlugs.map(slug => sectorMap[slug]).filter(Boolean);
    const category = await db.category.upsert({
      where: { slug: c.slug },
      update: { nameEn: c.nameEn, nameTr: c.nameTr, shortDescEn: c.shortDescEn, shortDescTr: c.shortDescTr, imageUrl: c.imageUrl, sectorIds, exampleProducts: c.exampleProducts, sortOrder: c.sortOrder },
      create: { slug: c.slug, nameEn: c.nameEn, nameTr: c.nameTr, shortDescEn: c.shortDescEn, shortDescTr: c.shortDescTr, imageUrl: c.imageUrl, sectorIds, exampleProducts: c.exampleProducts, sortOrder: c.sortOrder },
    });
    categoryMap[c.slug] = category.id;
  }
  console.log(`  ✓ ${CATEGORIES.length} categories`);

  // 3. Products
  for (const p of PRODUCTS) {
    const categoryId = categoryMap[p.categorySlug];
    if (!categoryId) { console.warn(`  ! Category not found for product ${p.nameEn}`); continue; }
    await db.product.upsert({
      where: { slug: p.slug },
      update: { nameEn: p.nameEn, nameTr: p.nameTr, categoryId, sortOrder: p.sortOrder },
      create: { slug: p.slug, nameEn: p.nameEn, nameTr: p.nameTr, categoryId, sortOrder: p.sortOrder },
    });
  }
  console.log(`  ✓ ${PRODUCTS.length} products`);

  // 4. Admin user
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@bambuexport.com.tr';
  // The fallback password below is public (committed in .env.example / CLAUDE.md),
  // so it must never be used outside local development — refuse to seed a
  // production database with it instead of silently creating a well-known
  // admin account.
  if (process.env.NODE_ENV === 'production' && !process.env.SEED_ADMIN_PASSWORD) {
    throw new Error(
      'SEED_ADMIN_PASSWORD must be set explicitly when seeding a production database ' +
      '— refusing to create the admin account with the public default password.'
    );
  }
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'BambuAdmin2024!';
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await db.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash, fullName: 'Bambu Admin' },
    create: { email: adminEmail, passwordHash, fullName: 'Bambu Admin', role: 'admin' },
  });
  console.log(`  ✓ Admin user: ${adminEmail}`);

  console.log('Seed complete.');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());

export type Language = 'tr' | 'en';

export interface Product {
  id: string;
  name_en: string;
  name_tr: string;
  casNumber: string;
  sectorId: string;
  formula: string;
  purity_en: string;
  purity_tr: string;
  packaging_en: string;
  packaging_tr: string;
  description_en: string;
  description_tr: string;
  applications_en: string[];
  applications_tr: string[];
}

export interface Sector {
  id: string;
  name_en: string;
  name_tr: string;
  iconName: string; // lowercase id resolved via src/lib/iconMap.ts (see resolveIconId)
  description_en: string;
  description_tr: string;
  keyProducts_en: string[];
  keyProducts_tr: string[];
}

export interface RFQItem {
  product: Product;
  quantity: number;
  unit: string;
}

export interface QuoteSubmission {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  items: RFQItem[];
  status: 'pending' | 'processing' | 'approved';
  submittedAt: string;
  incoterm: string;
  destinationPort: string;
}

export interface TranslationDictionary {
  [key: string]: {
    en: string;
    tr: string;
  };
}

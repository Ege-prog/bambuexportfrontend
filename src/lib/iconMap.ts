import {
  Factory, FlaskConical, Leaf, Trophy, Package, Truck, Shield,
  Paintbrush, Droplet, Scissors, Waves, Apple, Cpu, Layers, Sprout,
  Building2, LayoutGrid, Beaker, Recycle, Ship, Warehouse, Boxes,
  Flame, Snowflake, Wind, Sun, Zap, Gauge, ClipboardCheck, BadgeCheck,
  Globe, Container,
  type LucideIcon,
} from 'lucide-react';

/**
 * Single source of truth mapping lowercase icon identifiers (stored in the DB)
 * to their Lucide React components. Add new icons here — nowhere else.
 */
export const ICON_MAP = {
  factory: Factory,
  flask: FlaskConical,
  leaf: Leaf,
  trophy: Trophy,
  package: Package,
  truck: Truck,
  shield: Shield,
  paintbrush: Paintbrush,
  droplet: Droplet,
  scissors: Scissors,
  waves: Waves,
  apple: Apple,
  cpu: Cpu,
  layers: Layers,
  sprout: Sprout,
  building: Building2,
  layoutgrid: LayoutGrid,
  beaker: Beaker,
  recycle: Recycle,
  ship: Ship,
  warehouse: Warehouse,
  boxes: Boxes,
  flame: Flame,
  snowflake: Snowflake,
  wind: Wind,
  sun: Sun,
  zap: Zap,
  gauge: Gauge,
  clipboard: ClipboardCheck,
  badge: BadgeCheck,
  globe: Globe,
  container: Container,
} as const satisfies Record<string, LucideIcon>;

export type IconId = keyof typeof ICON_MAP;

export const ICON_IDS = Object.keys(ICON_MAP) as IconId[];

export const DEFAULT_ICON_ID: IconId = 'package';

/**
 * Legacy PascalCase Lucide component names that used to be stored directly
 * in the database (e.g. "Sprout", "Building2"). Maps each to the lowercase
 * identifier that renders the same icon, so old records keep working and
 * can be migrated in place.
 */
const LEGACY_ICON_ALIASES: Record<string, IconId> = {
  Factory: 'factory',
  FlaskConical: 'flask',
  Leaf: 'leaf',
  Trophy: 'trophy',
  Package: 'package',
  Truck: 'truck',
  Shield: 'shield',
  Paintbrush: 'paintbrush',
  Droplet: 'droplet',
  Scissors: 'scissors',
  Waves: 'waves',
  Apple: 'apple',
  Cpu: 'cpu',
  Layers: 'layers',
  Sprout: 'sprout',
  Building2: 'building',
  LayoutGrid: 'layoutgrid',
};

export function isValidIconId(value: string): value is IconId {
  return Object.prototype.hasOwnProperty.call(ICON_MAP, value);
}

/**
 * Normalizes any stored icon value (new lowercase id, legacy PascalCase
 * name, or garbage) into a valid IconId, falling back to the default
 * package icon rather than throwing or rendering nothing.
 */
export function resolveIconId(value: string | null | undefined): IconId {
  if (!value) return DEFAULT_ICON_ID;
  const normalized = value.trim().toLowerCase();
  if (isValidIconId(normalized)) return normalized;
  const alias = LEGACY_ICON_ALIASES[value.trim()];
  if (alias) return alias;
  return DEFAULT_ICON_ID;
}

export function getIconComponent(value: string | null | undefined): LucideIcon {
  return ICON_MAP[resolveIconId(value)];
}

/** Human-readable label for an icon id, e.g. "layoutgrid" -> "Layout Grid". */
export function iconLabel(id: IconId): string {
  return id.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
}

import { getIconComponent } from '../lib/iconMap';

interface DynamicIconProps {
  /** Stored icon identifier — lowercase id, legacy PascalCase name, or unknown/empty. */
  name: string | null | undefined;
  className?: string;
}

/**
 * Renders a Lucide icon from a stored identifier via the iconMap lookup table
 * (no string eval / dynamic import). Unknown or missing identifiers fall back
 * to the Package icon instead of breaking the UI.
 */
export function DynamicIcon({ name, className }: DynamicIconProps) {
  const Icon = getIconComponent(name);
  return <Icon className={className} aria-hidden="true" />;
}

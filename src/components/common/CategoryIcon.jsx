import React from 'react';
import * as Icons from 'lucide-react';

// Resolves a category's stored icon name (a lucide-react export name) into
// an actual icon component, with a safe fallback.
export default function CategoryIcon({ name, size = 16, className, color }) {
  const IconComponent = Icons[name] || Icons.Circle;
  return <IconComponent size={size} className={className} style={color ? { color } : undefined} />;
}

export const ICON_CHOICES = [
  'UtensilsCrossed', 'ShoppingBag', 'Car', 'Receipt', 'HeartPulse', 'Clapperboard',
  'Plane', 'GraduationCap', 'Wallet', 'MoreHorizontal', 'Home', 'Gift', 'Dumbbell',
  'Coffee', 'Fuel', 'Smartphone', 'PawPrint', 'Baby', 'Music', 'Briefcase',
];

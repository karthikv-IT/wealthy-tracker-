// Default categories shown to every new user. Icons reference lucide-react names
// resolved dynamically in <CategoryIcon />.
export const DEFAULT_CATEGORIES = [
  { id: 'cat-food', name: 'Food', icon: 'UtensilsCrossed', color: '#f59e0b', isDefault: true },
  { id: 'cat-shopping', name: 'Shopping', icon: 'ShoppingBag', color: '#8b5cf6', isDefault: true },
  { id: 'cat-transport', name: 'Transport', icon: 'Car', color: '#3b82f6', isDefault: true },
  { id: 'cat-bills', name: 'Bills', icon: 'Receipt', color: '#f43f5e', isDefault: true },
  { id: 'cat-health', name: 'Health', icon: 'HeartPulse', color: '#10b981', isDefault: true },
  { id: 'cat-entertainment', name: 'Entertainment', icon: 'Clapperboard', color: '#ec4899', isDefault: true },
  { id: 'cat-travel', name: 'Travel', icon: 'Plane', color: '#06b6d4', isDefault: true },
  { id: 'cat-education', name: 'Education', icon: 'GraduationCap', color: '#6366f1', isDefault: true },
  { id: 'cat-income', name: 'Income', icon: 'Wallet', color: '#22c55e', isDefault: true },
  { id: 'cat-other', name: 'Other', icon: 'MoreHorizontal', color: '#64748b', isDefault: true },
];

export const PAYMENT_METHODS = ['Cash', 'Debit Card', 'Credit Card', 'UPI', 'Net Banking', 'Wallet'];

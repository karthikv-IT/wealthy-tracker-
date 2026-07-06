// Centralized localStorage helpers so every read/write is guarded and consistent.
const PREFIX = 'wealthly:';

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read "${key}" from storage`, err);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`Failed to write "${key}" to storage`, err);
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch (err) {
    console.error(`Failed to remove "${key}" from storage`, err);
  }
}

export function clearAllAppStorage() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch (err) {
    console.error('Failed to clear storage', err);
  }
}

export const STORAGE_KEYS = {
  TRANSACTIONS: 'transactions',
  CATEGORIES: 'categories',
  SETTINGS: 'settings',
  BUDGETS: 'budgets',
  BILLS: 'bills',
  GOALS: 'goals',
};

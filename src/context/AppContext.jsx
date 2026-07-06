import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { v4 as uuid } from 'uuid';
import toast from 'react-hot-toast';
import { loadFromStorage, saveToStorage, clearAllAppStorage, STORAGE_KEYS } from '../utils/storage';
import { DEFAULT_CATEGORIES } from '../data/defaultCategories';
import { SEED_TRANSACTIONS } from '../data/seedTransactions';

const AppContext = createContext(null);

const DEFAULT_SETTINGS = {
  currency: 'INR',
  language: 'English',
  theme: 'dark',
  monthlyBudget: 25000,
  dailyLimit: 1200,
  profileName: 'Karthik',
  profileAvatar: '',
};

export function AppProvider({ children }) {
  // --- Core collections, each persisted independently in localStorage ---
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TRANSACTIONS, SEED_TRANSACTIONS)
  );
  const [categories, setCategories] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES)
  );
  const [settings, setSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );
  const [bills, setBills] = useState(() =>
    loadFromStorage(STORAGE_KEYS.BILLS, [
      { id: 'b1', name: 'Rent', amount: 9000, dueDate: nextDate(3), paid: false },
      { id: 'b2', name: 'Wifi Bill', amount: 999, dueDate: nextDate(6), paid: false },
      { id: 'b3', name: 'Credit Card Payment', amount: 4500, dueDate: nextDate(12), paid: false },
    ])
  );
  const [goals, setGoals] = useState(() =>
    loadFromStorage(STORAGE_KEYS.GOALS, [
      { id: 'g1', name: 'New Laptop', target: 60000, saved: 18500, color: '#6366f1' },
      { id: 'g2', name: 'Emergency Fund', target: 100000, saved: 42000, color: '#10b981' },
    ])
  );

  function nextDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  }

  // --- Persist on every change ---
  useEffect(() => { saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions); }, [transactions]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.CATEGORIES, categories); }, [categories]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.SETTINGS, settings); }, [settings]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.BILLS, bills); }, [bills]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.GOALS, goals); }, [goals]);

  // --- Theme application to <html> element ---
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // ============ TRANSACTIONS ============
  function addTransaction(tx) {
    const newTx = {
      id: uuid(),
      createdAt: new Date().toISOString(),
      tags: [],
      note: '',
      recurring: false,
      ...tx,
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success(`${tx.type === 'income' ? 'Income' : 'Expense'} added`);
    return newTx;
  }

  function updateTransaction(id, updates) {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
    toast.success('Transaction updated');
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    toast.success('Transaction deleted');
  }

  function duplicateTransaction(id) {
    setTransactions((prev) => {
      const original = prev.find((t) => t.id === id);
      if (!original) return prev;
      const copy = {
        ...original,
        id: uuid(),
        title: `${original.title} (Copy)`,
        date: new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString(),
      };
      return [copy, ...prev];
    });
    toast.success('Transaction duplicated');
  }

  // ============ CATEGORIES ============
  function addCategory(cat) {
    const newCat = { id: `cat-${uuid()}`, isDefault: false, ...cat };
    setCategories((prev) => [...prev, newCat]);
    toast.success('Category created');
    return newCat;
  }

  function updateCategory(id, updates) {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    toast.success('Category updated');
  }

  function deleteCategory(id) {
    const inUse = transactions.some((t) => t.categoryId === id);
    if (inUse) {
      toast.error('Move or delete transactions in this category first');
      return false;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success('Category deleted');
    return true;
  }

  // ============ SETTINGS ============
  function updateSettings(updates) {
    setSettings((prev) => ({ ...prev, ...updates }));
  }

  function toggleTheme() {
    setSettings((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }

  // ============ BILLS ============
  function addBill(bill) {
    setBills((prev) => [...prev, { id: uuid(), paid: false, ...bill }]);
    toast.success('Bill added');
  }
  function markBillPaid(id) {
    setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)));
  }
  function deleteBill(id) {
    setBills((prev) => prev.filter((b) => b.id !== id));
  }

  // ============ GOALS ============
  function addGoal(goal) {
    setGoals((prev) => [...prev, { id: uuid(), saved: 0, ...goal }]);
    toast.success('Goal created');
  }
  function updateGoal(id, updates) {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
  }
  function deleteGoal(id) {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }

  // ============ DATA MANAGEMENT ============
  function backupData() {
    const payload = { transactions, categories, settings, bills, goals, exportedAt: new Date().toISOString() };
    return JSON.stringify(payload, null, 2);
  }

  function restoreData(json) {
    try {
      const parsed = JSON.parse(json);
      if (parsed.transactions) setTransactions(parsed.transactions);
      if (parsed.categories) setCategories(parsed.categories);
      if (parsed.settings) setSettings(parsed.settings);
      if (parsed.bills) setBills(parsed.bills);
      if (parsed.goals) setGoals(parsed.goals);
      toast.success('Data restored successfully');
      return true;
    } catch (err) {
      toast.error('Invalid backup file');
      return false;
    }
  }

  function deleteAllData() {
    clearAllAppStorage();
    setTransactions([]);
    setCategories(DEFAULT_CATEGORIES);
    setSettings(DEFAULT_SETTINGS);
    setBills([]);
    setGoals([]);
    toast.success('All data deleted');
  }

  const value = useMemo(
    () => ({
      transactions,
      categories,
      settings,
      bills,
      goals,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      duplicateTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      updateSettings,
      toggleTheme,
      addBill,
      markBillPaid,
      deleteBill,
      addGoal,
      updateGoal,
      deleteGoal,
      backupData,
      restoreData,
      deleteAllData,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [transactions, categories, settings, bills, goals]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

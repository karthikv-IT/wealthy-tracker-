import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import Select from '../common/Select';
import Input from '../common/Input';
import { useApp } from '../../context/AppContext';
import { PAYMENT_METHODS } from '../../data/defaultCategories';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest', label: 'Highest Amount' },
  { value: 'lowest', label: 'Lowest Amount' },
];

export default function FilterBar({ filters, onChange }) {
  const { categories } = useApp();

  function set(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="glass-card p-4 mb-5">
      <div className="flex items-center gap-2 mb-3 text-sm font-medium text-ink-900/60 dark:text-mist-100/60">
        <SlidersHorizontal size={15} /> Filter & Sort
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <Select
          value={filters.type}
          onChange={(e) => set('type', e.target.value)}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' },
          ]}
        />
        <Select
          value={filters.category}
          onChange={(e) => set('category', e.target.value)}
          options={[{ value: 'all', label: 'All Categories' }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
        />
        <Select
          value={filters.paymentMethod}
          onChange={(e) => set('paymentMethod', e.target.value)}
          options={[{ value: 'all', label: 'All Payment Methods' }, ...PAYMENT_METHODS.map((p) => ({ value: p, label: p }))]}
        />
        <Input
          type="date"
          value={filters.date}
          onChange={(e) => set('date', e.target.value)}
        />
        <Select
          value={filters.sort}
          onChange={(e) => set('sort', e.target.value)}
          options={SORT_OPTIONS}
        />
      </div>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Plus, Download } from 'lucide-react';
import Button from '../components/common/Button';
import FilterBar from '../components/expenses/FilterBar';
import TransactionList from '../components/expenses/TransactionList';
import ExpenseFormModal from '../components/expenses/ExpenseFormModal';
import { useApp } from '../context/AppContext';
import { toCSV, downloadCSV } from '../utils/formatters';

export default function Expenses({ globalSearch }) {
  const { transactions, categories } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    paymentMethod: 'all',
    date: '',
    sort: 'newest',
  });

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (globalSearch?.trim()) {
      const q = globalSearch.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q) || t.note?.toLowerCase().includes(q));
    }
    if (filters.type !== 'all') result = result.filter((t) => t.type === filters.type);
    if (filters.category !== 'all') result = result.filter((t) => t.categoryId === filters.category);
    if (filters.paymentMethod !== 'all') result = result.filter((t) => t.paymentMethod === filters.paymentMethod);
    if (filters.date) result = result.filter((t) => t.date === filters.date);

    switch (filters.sort) {
      case 'oldest':
        result.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'highest':
        result.sort((a, b) => b.amount - a.amount);
        break;
      case 'lowest':
        result.sort((a, b) => a.amount - b.amount);
        break;
      default:
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return result;
  }, [transactions, filters, globalSearch]);

  function handleExport() {
    const columns = [
      { label: 'Title', accessor: 'title' },
      { label: 'Amount', accessor: 'amount' },
      { label: 'Type', accessor: 'type' },
      { label: 'Category', accessor: (t) => categories.find((c) => c.id === t.categoryId)?.name || '' },
      { label: 'Date', accessor: 'date' },
      { label: 'Time', accessor: 'time' },
      { label: 'Payment Method', accessor: 'paymentMethod' },
      { label: 'Note', accessor: 'note' },
      { label: 'Tags', accessor: (t) => (t.tags || []).join('; ') },
    ];
    downloadCSV(toCSV(filtered, columns), `filtered-transactions-${Date.now()}.csv`);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-sm text-ink-900/50 dark:text-mist-100/50">
          {filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" icon={Download} onClick={handleExport}>
            Export
          </Button>
          <Button
            icon={Plus}
            onClick={() => {
              setEditingTx(null);
              setModalOpen(true);
            }}
          >
            Add Transaction
          </Button>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      <TransactionList
        transactions={filtered}
        onEdit={(tx) => {
          setEditingTx(tx);
          setModalOpen(true);
        }}
      />

      <ExpenseFormModal open={modalOpen} onClose={() => setModalOpen(false)} editingTransaction={editingTx} />
    </div>
  );
}

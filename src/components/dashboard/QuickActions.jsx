import React, { useState } from 'react';
import { Plus, TrendingUp, Download, Tags } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../common/Card';
import Button from '../common/Button';
import ExpenseFormModal from '../expenses/ExpenseFormModal';
import { useApp } from '../../context/AppContext';
import { toCSV, downloadCSV } from '../../utils/formatters';

export default function QuickActions() {
  const [modal, setModal] = useState(null); // 'expense' | 'income'
  const navigate = useNavigate();
  const { transactions, categories } = useApp();

  function handleExportAll() {
    const columns = [
      { label: 'Title', accessor: 'title' },
      { label: 'Amount', accessor: 'amount' },
      { label: 'Type', accessor: 'type' },
      { label: 'Category', accessor: (t) => categories.find((c) => c.id === t.categoryId)?.name || '' },
      { label: 'Date', accessor: 'date' },
      { label: 'Payment Method', accessor: 'paymentMethod' },
    ];
    downloadCSV(toCSV(transactions, columns), `all-transactions-${Date.now()}.csv`);
  }

  return (
    <Card className="p-5">
      <h3 className="font-display font-semibold text-base mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="expense" icon={Plus} onClick={() => setModal('expense')} className="w-full">
          Add Expense
        </Button>
        <Button variant="income" icon={TrendingUp} onClick={() => setModal('income')} className="w-full">
          Add Income
        </Button>
        <Button variant="ghost" icon={Tags} onClick={() => navigate('/categories')} className="w-full">
          Categories
        </Button>
        <Button variant="ghost" icon={Download} onClick={handleExportAll} className="w-full">
          Export CSV
        </Button>
      </div>

      <ExpenseFormModal
        open={!!modal}
        onClose={() => setModal(null)}
        editingTransaction={null}
        defaultType={modal === 'income' ? 'income' : 'expense'}
      />
    </Card>
  );
}

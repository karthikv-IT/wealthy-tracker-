import React, { useEffect, useState } from 'react';
import { Plus, X as XIcon, Paperclip } from 'lucide-react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Select from '../common/Select';
import Button from '../common/Button';
import Toggle from '../common/Toggle';
import { useApp } from '../../context/AppContext';
import { PAYMENT_METHODS } from '../../data/defaultCategories';

const emptyForm = {
  title: '',
  amount: '',
  type: 'expense',
  categoryId: '',
  date: new Date().toISOString().split('T')[0],
  time: new Date().toTimeString().slice(0, 5),
  paymentMethod: 'UPI',
  note: '',
  tags: '',
  recurring: false,
  receipt: '',
};

export default function ExpenseFormModal({ open, onClose, editingTransaction, defaultType = 'expense' }) {
  const { categories, addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        ...emptyForm,
        ...editingTransaction,
        tags: (editingTransaction.tags || []).join(', '),
      });
    } else {
      setForm({ ...emptyForm, type: defaultType, categoryId: categories[0]?.id || '' });
    }
    setErrors({});
  }, [editingTransaction, open, categories, defaultType]);

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Amount must be a positive number';
    if (!form.categoryId) errs.category = 'Category is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, receipt: reader.result }));
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      categoryId: form.categoryId,
      date: form.date,
      time: form.time,
      paymentMethod: form.paymentMethod,
      note: form.note.trim(),
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      recurring: form.recurring,
      receipt: form.receipt,
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={editingTransaction ? 'Edit Transaction' : 'Add Transaction'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type toggle */}
        <div className="flex gap-2 p-1 rounded-xl bg-ink-600/5 dark:bg-white/5 w-fit">
          {['expense', 'income'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setForm((f) => ({ ...f, type: t }))}
              className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                form.type === t
                  ? t === 'income'
                    ? 'bg-income-500 text-white shadow-glow-income'
                    : 'bg-expense-500 text-white shadow-glow-expense'
                  : 'text-ink-900/50 dark:text-mist-100/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Title"
            placeholder="e.g. Grocery shopping"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            error={errors.title}
            containerClassName="sm:col-span-2"
          />
          <Input
            label="Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            error={errors.amount}
          />
          <Select
            label="Category"
            value={form.categoryId}
            onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
            error={errors.category}
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
          <Input
            label="Time"
            type="time"
            value={form.time}
            onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
          />
          <Select
            label="Payment Method"
            value={form.paymentMethod}
            onChange={(e) => setForm((f) => ({ ...f, paymentMethod: e.target.value }))}
            options={PAYMENT_METHODS.map((p) => ({ value: p, label: p }))}
          />
          <Input
            label="Tags (comma separated)"
            placeholder="e.g. dinner, friends"
            value={form.tags}
            onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
          />
          <div className="sm:col-span-2">
            <label className="label-base">Notes</label>
            <textarea
              className="input-base resize-none"
              rows={2}
              placeholder="Add any extra detail..."
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            />
          </div>

          <div className="sm:col-span-2 flex items-center justify-between">
            <Toggle
              checked={form.recurring}
              onChange={(val) => setForm((f) => ({ ...f, recurring: val }))}
              label="Recurring transaction"
            />
            <label className="flex items-center gap-2 text-sm text-primary-500 cursor-pointer">
              <Paperclip size={15} />
              {form.receipt ? 'Receipt attached' : 'Attach receipt'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </label>
          </div>

          {form.receipt && (
            <div className="sm:col-span-2 relative w-fit">
              <img src={form.receipt} alt="Receipt preview" className="h-24 rounded-lg border border-ink-600/10 dark:border-white/10" />
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, receipt: '' }))}
                className="absolute -top-2 -right-2 bg-expense-500 text-white rounded-full p-1"
              >
                <XIcon size={12} />
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant={form.type === 'income' ? 'income' : 'expense'} icon={Plus}>
            {editingTransaction ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

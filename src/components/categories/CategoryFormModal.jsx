import React, { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import CategoryIcon, { ICON_CHOICES } from '../common/CategoryIcon';
import { useApp } from '../../context/AppContext';

const COLOR_CHOICES = [
  '#f59e0b', '#8b5cf6', '#3b82f6', '#f43f5e', '#10b981',
  '#ec4899', '#06b6d4', '#6366f1', '#22c55e', '#64748b', '#eab308', '#14b8a6',
];

const emptyForm = { name: '', icon: 'Tag', color: COLOR_CHOICES[0] };

export default function CategoryFormModal({ open, onClose, editingCategory }) {
  const { addCategory, updateCategory } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(editingCategory ? { ...emptyForm, ...editingCategory } : emptyForm);
    setError('');
  }, [editingCategory, open]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Category name is required');
      return;
    }
    if (editingCategory) {
      updateCategory(editingCategory.id, form);
    } else {
      addCategory(form);
    }
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={editingCategory ? 'Edit Category' : 'Create Category'} size="md">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Category Name"
          placeholder="e.g. Groceries"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          error={error}
        />

        <div>
          <label className="label-base">Icon</label>
          <div className="grid grid-cols-8 gap-2">
            {ICON_CHOICES.map((icon) => (
              <button
                key={icon}
                type="button"
                onClick={() => setForm((f) => ({ ...f, icon }))}
                className={`aspect-square rounded-xl flex items-center justify-center border transition-all ${
                  form.icon === icon
                    ? 'border-primary-500 bg-primary-500/10 scale-105'
                    : 'border-ink-600/10 dark:border-white/10 hover:bg-ink-600/5 dark:hover:bg-white/5'
                }`}
              >
                <CategoryIcon name={icon} size={17} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label-base">Color</label>
          <div className="flex flex-wrap gap-2.5">
            {COLOR_CHOICES.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setForm((f) => ({ ...f, color }))}
                className="w-8 h-8 rounded-full transition-transform"
                style={{
                  backgroundColor: color,
                  transform: form.color === color ? 'scale(1.2)' : 'scale(1)',
                  boxShadow: form.color === color ? `0 0 0 2px white, 0 0 0 4px ${color}` : 'none',
                }}
                aria-label={`Choose color ${color}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-ink-600/5 dark:bg-white/5">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${form.color}22`, color: form.color }}
          >
            <CategoryIcon name={form.icon} size={18} />
          </div>
          <span className="text-sm font-medium">{form.name || 'Preview'}</span>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{editingCategory ? 'Save Changes' : 'Create Category'}</Button>
        </div>
      </form>
    </Modal>
  );
}

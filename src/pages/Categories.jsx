import React, { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import Button from '../components/common/Button';
import CategoryCard from '../components/categories/CategoryCard';
import CategoryFormModal from '../components/categories/CategoryFormModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { useApp } from '../context/AppContext';

export default function Categories() {
  const { categories, transactions, settings, deleteCategory } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const categoryStats = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (!map[t.categoryId]) map[t.categoryId] = { total: 0, count: 0 };
      map[t.categoryId].total += t.amount;
      map[t.categoryId].count += 1;
    });
    return map;
  }, [transactions]);

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <p className="text-sm text-ink-900/50 dark:text-mist-100/50">
          {categories.length} categories · organize how you track every rupee
        </p>
        <Button
          icon={Plus}
          onClick={() => {
            setEditingCat(null);
            setModalOpen(true);
          }}
        >
          New Category
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            total={categoryStats[cat.id]?.total || 0}
            count={categoryStats[cat.id]?.count || 0}
            currency={settings.currency}
            index={i}
            onEdit={(c) => {
              setEditingCat(c);
              setModalOpen(true);
            }}
            onDelete={(c) => setDeleteTarget(c)}
          />
        ))}
      </div>

      <CategoryFormModal open={modalOpen} onClose={() => setModalOpen(false)} editingCategory={editingCat} />

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteCategory(deleteTarget.id)}
        title="Delete category?"
        description={`"${deleteTarget?.name}" will be permanently removed. This only works if no transactions use it.`}
        confirmLabel="Delete"
      />
    </div>
  );
}

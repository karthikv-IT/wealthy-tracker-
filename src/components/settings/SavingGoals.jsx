import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Plus, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function SavingGoals() {
  const { goals, settings, addGoal, updateGoal, deleteGoal } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', target: '', saved: '' });

  function handleAdd(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.target) return;
    addGoal({
      name: form.name,
      target: Number(form.target),
      saved: Number(form.saved) || 0,
      color: ['#6366f1', '#10b981', '#f59e0b', '#ec4899'][goals.length % 4],
    });
    setForm({ name: '', target: '', saved: '' });
    setModalOpen(false);
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-violet-500/15 text-violet-500 flex items-center justify-center">
            <Target size={16} />
          </div>
          <h3 className="font-display font-semibold text-base">Saving Goals</h3>
        </div>
        <Button size="sm" variant="ghost" icon={Plus} onClick={() => setModalOpen(true)}>
          New Goal
        </Button>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => {
          const pct = Math.min(100, (goal.saved / goal.target) * 100);
          return (
            <div key={goal.id}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium">{goal.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs num-tabular text-ink-900/50 dark:text-mist-100/50">
                    {formatCurrency(goal.saved, settings.currency)} / {formatCurrency(goal.target, settings.currency)}
                  </span>
                  <button onClick={() => deleteGoal(goal.id)} className="text-ink-900/30 hover:text-expense-500 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <div className="h-2.5 rounded-full bg-ink-600/10 dark:bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: goal.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Saving Goal" size="sm">
        <form onSubmit={handleAdd} className="space-y-4">
          <Input label="Goal Name" placeholder="e.g. New Phone" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <Input label="Target Amount" type="number" min="0" value={form.target} onChange={(e) => setForm((f) => ({ ...f, target: e.target.value }))} />
          <Input label="Already Saved" type="number" min="0" value={form.saved} onChange={(e) => setForm((f) => ({ ...f, saved: e.target.value }))} />
          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Goal</Button>
          </div>
        </form>
      </Modal>
    </Card>
  );
}

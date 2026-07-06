import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Copy, Trash2, Repeat, Tag as TagIcon, MoreVertical } from 'lucide-react';
import CategoryIcon from '../common/CategoryIcon';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import ConfirmDialog from '../common/ConfirmDialog';
import { formatCurrency, formatDate, formatTime } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function TransactionList({ transactions, onEdit }) {
  const { categories, settings, deleteTransaction, duplicateTransaction } = useApp();
  const [confirmId, setConfirmId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const getCategory = (id) => categories.find((c) => c.id === id) || {};

  if (transactions.length === 0) {
    return <EmptyState title="No transactions found" description="Try adjusting your filters or add a new transaction." />;
  }

  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {transactions.map((tx) => {
          const cat = getCategory(tx.categoryId);
          return (
            <motion.div
              key={tx.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-card p-4 flex items-center gap-3 group"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${cat.color}22`, color: cat.color }}
              >
                <CategoryIcon name={cat.icon} size={18} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold truncate">{tx.title}</p>
                  {tx.recurring && (
                    <Badge tone="primary">
                      <Repeat size={10} /> Recurring
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-ink-900/45 dark:text-mist-100/45 truncate">
                  {cat.name} · {formatDate(tx.date)} · {formatTime(tx.time)} · {tx.paymentMethod}
                </p>
                {tx.tags?.length > 0 && (
                  <div className="flex gap-1 mt-1.5 flex-wrap">
                    {tx.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-ink-600/10 dark:bg-white/10 flex items-center gap-1">
                        <TagIcon size={9} /> {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-right shrink-0">
                <p className={`text-sm font-bold num-tabular ${tx.type === 'income' ? 'text-income-500' : 'text-expense-500'}`}>
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount, settings.currency)}
                </p>
              </div>

              <div className="relative shrink-0">
                <button
                  onClick={() => setOpenMenuId(openMenuId === tx.id ? null : tx.id)}
                  className="p-2 rounded-lg hover:bg-ink-600/10 dark:hover:bg-white/10 transition-colors opacity-60 group-hover:opacity-100"
                  aria-label="Transaction actions"
                >
                  <MoreVertical size={16} />
                </button>
                <AnimatePresence>
                  {openMenuId === tx.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      className="absolute right-0 top-10 z-20 w-40 glass-card !bg-white/95 dark:!bg-ink-800/95 p-1.5"
                    >
                      <button
                        onClick={() => {
                          onEdit(tx);
                          setOpenMenuId(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-ink-600/10 dark:hover:bg-white/10"
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      <button
                        onClick={() => {
                          duplicateTransaction(tx.id);
                          setOpenMenuId(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-ink-600/10 dark:hover:bg-white/10"
                      >
                        <Copy size={14} /> Duplicate
                      </button>
                      <button
                        onClick={() => {
                          setConfirmId(tx.id);
                          setOpenMenuId(null);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-expense-500 hover:bg-expense-500/10"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteTransaction(confirmId)}
        title="Delete transaction?"
        description="This action cannot be undone. The transaction will be permanently removed."
        confirmLabel="Delete"
      />
    </div>
  );
}

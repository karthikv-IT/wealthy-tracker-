import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card from '../common/Card';
import CategoryIcon from '../common/CategoryIcon';
import EmptyState from '../common/EmptyState';
import { formatCurrency, formatRelativeDate } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function RecentTransactions({ transactions }) {
  const { categories, settings } = useApp();
  const getCategory = (id) => categories.find((c) => c.id === id) || {};

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-base">Recent Transactions</h3>
        <Link to="/expenses" className="text-xs font-medium text-primary-500 flex items-center gap-1 hover:gap-1.5 transition-all">
          View all <ArrowRight size={13} />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <EmptyState title="No transactions yet" description="Add your first expense to see it here." />
      ) : (
        <div className="space-y-1">
          {transactions.slice(0, 6).map((tx, i) => {
            const cat = getCategory(tx.categoryId);
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-ink-600/5 dark:hover:bg-white/5 transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${cat.color}22`, color: cat.color }}
                >
                  <CategoryIcon name={cat.icon} size={17} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{tx.title}</p>
                  <p className="text-xs text-ink-900/45 dark:text-mist-100/45">
                    {cat.name} · {formatRelativeDate(tx.date)}
                  </p>
                </div>
                <span
                  className={`text-sm font-semibold num-tabular shrink-0 ${
                    tx.type === 'income' ? 'text-income-500' : 'text-expense-500'
                  }`}
                >
                  {tx.type === 'income' ? '+' : '-'}
                  {formatCurrency(tx.amount, settings.currency)}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

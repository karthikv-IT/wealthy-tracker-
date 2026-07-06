import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import CategoryIcon from '../common/CategoryIcon';
import EmptyState from '../common/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function TopCategories({ data }) {
  const { settings } = useApp();
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card className="p-5">
      <h3 className="font-display font-semibold text-base mb-4">Top Categories</h3>
      {data.length === 0 ? (
        <EmptyState title="No categories used yet" />
      ) : (
        <div className="space-y-4">
          {data.slice(0, 5).map((cat, i) => (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2 text-sm">
                  <CategoryIcon name={cat.icon} size={15} color={cat.color} />
                  <span className="font-medium">{cat.name}</span>
                </div>
                <span className="text-sm num-tabular text-ink-900/60 dark:text-mist-100/60">
                  {formatCurrency(cat.value, settings.currency)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-ink-600/10 dark:bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: cat.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(cat.value / max) * 100}%` }}
                  transition={{ delay: i * 0.06, duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

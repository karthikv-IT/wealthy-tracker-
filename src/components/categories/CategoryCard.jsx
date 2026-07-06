import React from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2, Lock } from 'lucide-react';
import Card from '../common/Card';
import CategoryIcon from '../common/CategoryIcon';
import { formatCurrency } from '../../utils/formatters';

export default function CategoryCard({ category, total, count, currency, onEdit, onDelete, index = 0 }) {
  return (
    <Card
      hoverLift
      className="p-5"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${category.color}22`, color: category.color }}
        >
          <CategoryIcon name={category.icon} size={20} />
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => onEdit(category)}
            className="p-1.5 rounded-lg hover:bg-ink-600/10 dark:hover:bg-white/10 transition-colors"
            aria-label="Edit category"
          >
            <Pencil size={14} />
          </button>
          {!category.isDefault && (
            <button
              onClick={() => onDelete(category)}
              className="p-1.5 rounded-lg hover:bg-expense-500/10 text-expense-500 transition-colors"
              aria-label="Delete category"
            >
              <Trash2 size={14} />
            </button>
          )}
          {category.isDefault && (
            <span className="p-1.5 text-ink-900/25 dark:text-mist-100/25" title="Default category">
              <Lock size={14} />
            </span>
          )}
        </div>
      </div>
      <h4 className="font-display font-semibold text-base mb-1">{category.name}</h4>
      <p className="text-xs text-ink-900/45 dark:text-mist-100/45 mb-3">
        {count} transaction{count !== 1 ? 's' : ''}
      </p>
      <p className="text-lg font-bold num-tabular" style={{ color: category.color }}>
        {formatCurrency(total, currency)}
      </p>
    </Card>
  );
}

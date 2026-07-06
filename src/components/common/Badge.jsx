import React from 'react';
import clsx from 'clsx';

const TONES = {
  income: 'bg-income-500/10 text-income-500 border-income-500/20',
  expense: 'bg-expense-500/10 text-expense-500 border-expense-500/20',
  warn: 'bg-warn-500/10 text-warn-500 border-warn-500/20',
  primary: 'bg-primary-500/10 text-primary-500 border-primary-500/20',
  neutral: 'bg-ink-600/10 dark:bg-white/10 text-ink-900/60 dark:text-mist-100/60 border-ink-600/10 dark:border-white/10',
};

export default function Badge({ children, tone = 'neutral', className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border',
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

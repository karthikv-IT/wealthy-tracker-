import React from 'react';
import clsx from 'clsx';

export default function Input({ label, error, icon: Icon, className, containerClassName, ...props }) {
  return (
    <div className={containerClassName}>
      {label && <label className="label-base">{label}</label>}
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-900/40 dark:text-mist-100/40"
          />
        )}
        <input
          className={clsx('input-base', Icon && 'pl-10', error && 'border-expense-500/60', className)}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-expense-500">{error}</p>}
    </div>
  );
}

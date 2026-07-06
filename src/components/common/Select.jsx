import React from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

export default function Select({ label, error, options = [], className, containerClassName, placeholder, ...props }) {
  return (
    <div className={containerClassName}>
      {label && <label className="label-base">{label}</label>}
      <div className="relative">
        <select
          className={clsx('input-base appearance-none pr-9 cursor-pointer', error && 'border-expense-500/60', className)}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-900/40 dark:text-mist-100/40 pointer-events-none"
        />
      </div>
      {error && <p className="mt-1 text-xs text-expense-500">{error}</p>}
    </div>
  );
}

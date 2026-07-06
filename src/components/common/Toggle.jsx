import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function Toggle({ checked, onChange, label, className }) {
  return (
    <label className={clsx('flex items-center gap-3 cursor-pointer select-none', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative w-11 h-6 rounded-full transition-colors duration-300 shrink-0',
          checked ? 'bg-gradient-to-r from-primary-500 to-violet-600' : 'bg-ink-600/20 dark:bg-white/15'
        )}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md"
          style={{ x: checked ? 20 : 0 }}
        />
      </button>
      {label && <span className="text-sm">{label}</span>}
    </label>
  );
}

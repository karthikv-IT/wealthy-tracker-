import React, { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-primary-500 to-violet-600 text-white shadow-glow-primary hover:brightness-110',
  income: 'bg-gradient-to-r from-income-500 to-income-600 text-white shadow-glow-income hover:brightness-110',
  expense: 'bg-gradient-to-r from-expense-500 to-expense-600 text-white shadow-glow-expense hover:brightness-110',
  ghost:
    'bg-white/60 dark:bg-white/[0.06] text-ink-900 dark:text-mist-100 border border-ink-600/10 dark:border-white/10 hover:bg-white/90 dark:hover:bg-white/[0.1]',
  danger: 'bg-expense-500/10 text-expense-500 border border-expense-500/30 hover:bg-expense-500/20',
  subtle: 'bg-transparent text-ink-900/70 dark:text-mist-100/70 hover:bg-ink-600/5 dark:hover:bg-white/5',
};

const SIZES = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-sm px-4 py-2.5 gap-2',
  lg: 'text-base px-6 py-3 gap-2.5',
  icon: 'p-2.5',
};

// A reusable button that includes a Material-style ripple + Framer Motion tap/hover feedback.
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon: Icon,
  iconPosition = 'left',
  disabled,
  type = 'button',
  ...props
}) {
  const [ripples, setRipples] = useState([]);

  function handleClick(e) {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y, size }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    props.onClick?.(e);
  }

  return (
    <motion.button
      type={type}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      disabled={disabled}
      className={clsx(
        'btn-ripple relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
      onClick={handleClick}
    >
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 14 : 16} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 14 : 16} />}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full bg-white/40 pointer-events-none animate-ripple"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
    </motion.button>
  );
}

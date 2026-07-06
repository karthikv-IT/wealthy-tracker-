import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

// Base glass card used across the dashboard. `hoverLift` enables the signature
// float + glow interaction seen on stat cards and list items.
export default function Card({ children, className, hoverLift = false, as: Component = motion.div, ...props }) {
  return (
    <Component
      className={clsx('glass-card p-5', className)}
      whileHover={
        hoverLift
          ? { y: -4, boxShadow: '0 20px 60px -10px rgba(99, 102, 241, 0.25)' }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      {...props}
    >
      {children}
    </Component>
  );
}

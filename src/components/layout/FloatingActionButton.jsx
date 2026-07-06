import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Zap } from 'lucide-react';
import ExpenseFormModal from '../expenses/ExpenseFormModal';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';

export default function FloatingActionButton() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);

  useKeyboardShortcuts([{ combo: 'n', handler: () => setOpen(true) }]);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        onHoverStart={() => setHint(true)}
        onHoverEnd={() => setHint(false)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-glow-primary flex items-center justify-center"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
        aria-label="Quick add transaction"
      >
        <Plus size={24} />
      </motion.button>

      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="fixed bottom-9 right-24 z-40 glass-card px-3 py-2 text-xs flex items-center gap-1.5 hidden sm:flex"
          >
            <Zap size={12} className="text-warn-500" />
            Quick add <kbd className="px-1 py-0.5 rounded bg-white/70 dark:bg-white/10 font-mono ml-1">N</kbd>
          </motion.div>
        )}
      </AnimatePresence>

      <ExpenseFormModal open={open} onClose={() => setOpen(false)} editingTransaction={null} />
    </>
  );
}

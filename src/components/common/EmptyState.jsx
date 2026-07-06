import React from 'react';
import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-16 px-4"
    >
      <div className="p-4 rounded-2xl bg-primary-500/10 text-primary-500 mb-4">
        <Icon size={28} />
      </div>
      <h3 className="font-display font-semibold text-lg mb-1">{title}</h3>
      {description && <p className="text-sm text-ink-900/50 dark:text-mist-100/50 max-w-sm mb-4">{description}</p>}
      {action}
    </motion.div>
  );
}

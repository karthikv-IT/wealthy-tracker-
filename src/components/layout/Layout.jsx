import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import FloatingActionButton from './FloatingActionButton';
import { Toaster } from 'react-hot-toast';

export default function Layout({ children, globalSearch, onGlobalSearch }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="app-bg flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          pathname={location.pathname}
          globalSearch={globalSearch}
          onGlobalSearch={onGlobalSearch}
        />

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1600px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <FloatingActionButton />

      <Toaster
        position="top-right"
        toastOptions={{
          className: 'glass-card !bg-white/90 dark:!bg-ink-800/90 !text-ink-900 dark:!text-mist-100 !text-sm',
          duration: 3000,
        }}
      />
    </div>
  );
}

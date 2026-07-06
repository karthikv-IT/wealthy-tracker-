import React from 'react';
import { Menu, Sun, Moon, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

const PAGE_TITLES = {
  '/': { title: 'Dashboard', subtitle: "Here's your financial overview" },
  '/expenses': { title: 'Expenses', subtitle: 'Track and manage every transaction' },
  '/reports': { title: 'Reports', subtitle: 'Understand your spending patterns' },
  '/categories': { title: 'Categories', subtitle: 'Organize how you track money' },
  '/settings': { title: 'Settings', subtitle: 'Customize your experience' },
};

export default function Topbar({ onMenuClick, pathname, globalSearch, onGlobalSearch }) {
  const { settings, toggleTheme } = useApp();
  const page = PAGE_TITLES[pathname] || PAGE_TITLES['/'];

  return (
    <header className="sticky top-0 z-30 glass border-b border-white/40 dark:border-white/[0.06] px-4 sm:px-6 py-4 flex items-center gap-4">
      <button className="lg:hidden p-2 rounded-lg hover:bg-ink-600/10" onClick={onMenuClick}>
        <Menu size={20} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="font-display font-bold text-xl sm:text-2xl leading-tight truncate">{page.title}</h1>
        <p className="text-xs sm:text-sm text-ink-900/50 dark:text-mist-100/50 truncate">{page.subtitle}</p>
      </div>

      {pathname === '/expenses' && (
        <div className="hidden md:flex relative w-64">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-900/40 dark:text-mist-100/40" />
          <input
            value={globalSearch}
            onChange={(e) => onGlobalSearch(e.target.value)}
            placeholder="Search transactions..."
            className="input-base pl-10"
          />
        </div>
      )}

      <button
        onClick={toggleTheme}
        className="relative w-10 h-10 rounded-xl bg-white/60 dark:bg-white/[0.06] border border-ink-600/10 dark:border-white/10 flex items-center justify-center overflow-hidden"
        aria-label="Toggle dark mode"
      >
        <motion.div
          initial={false}
          animate={{ rotate: settings.theme === 'dark' ? 0 : 180, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          {settings.theme === 'dark' ? <Moon size={18} className="text-primary-300" /> : <Sun size={18} className="text-warn-500" />}
        </motion.div>
      </button>

      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center text-white font-semibold shrink-0 shadow-glow-primary">
        {settings.profileAvatar ? (
          <img src={settings.profileAvatar} alt="Profile" className="w-full h-full object-cover rounded-xl" />
        ) : (
          settings.profileName?.[0]?.toUpperCase() || 'U'
        )}
      </div>
    </header>
  );
}

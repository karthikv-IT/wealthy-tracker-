import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, PieChart, Tags, Settings, Wallet, X } from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/reports', label: 'Reports', icon: PieChart },
  { to: '/categories', label: 'Categories', icon: Tags },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-ink-950/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={clsx(
          'fixed lg:sticky top-0 left-0 h-screen w-64 z-50 lg:z-0 shrink-0',
          'glass border-r border-white/40 dark:border-white/[0.06] flex flex-col',
          'transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center shadow-glow-primary">
              <Wallet size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">Wealthly</span>
          </div>
          <button className="lg:hidden p-1.5 rounded-lg hover:bg-ink-600/10" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'text-primary-600 dark:text-primary-300'
                    : 'text-ink-900/60 dark:text-mist-100/60 hover:text-ink-900 dark:hover:text-mist-100 hover:bg-ink-600/5 dark:hover:bg-white/5'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-xl bg-primary-500/10 border border-primary-500/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <item.icon size={18} className="relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 mx-3 mb-4 rounded-xl2 bg-gradient-to-br from-primary-500/10 to-violet-500/10 border border-primary-500/10">
          <p className="text-xs font-medium text-ink-900/60 dark:text-mist-100/60 mb-1">Keyboard shortcut</p>
          <p className="text-xs text-ink-900/40 dark:text-mist-100/40">
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/70 dark:bg-white/10 font-mono">N</kbd> to quick-add
            an expense
          </p>
        </div>
      </aside>
    </>
  );
}

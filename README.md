# Wealthly — Premium Personal Expense Tracker

A production-quality personal finance dashboard built with React, Vite, Tailwind CSS,
Context API, Framer Motion, Recharts, and Local Storage.

## Features

- **Dashboard** — balance, income, expenses, savings rate, budget progress, recent
  transactions, expense overview (pie/trend), top categories, upcoming bills, quick actions.
- **Expenses** — add / edit / delete / duplicate transactions, notes, recurring flag,
  tags, payment method, receipt upload (stored as base64 locally), search, filter, sort, CSV export.
- **Categories** — create / edit / delete custom categories with icon + color pickers,
  10 default categories seeded on first run.
- **Reports** — weekly / monthly / yearly views, category breakdown bar chart, income vs
  expense trend line chart, largest expense, average spending, most-used category.
- **Settings** — profile + avatar, currency, language, dark/light theme, monthly budget,
  daily spending limit, saving goals, backup/restore (JSON), delete all data.
- **Bonus** — floating action button with a keyboard shortcut (`N`) for quick-add,
  animated count-up numbers, glassmorphism cards, loading skeletons, toast notifications.

## Tech Stack

React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · Framer Motion · Recharts ·
lucide-react icons · react-hot-toast · Context API + Hooks · Local Storage persistence.

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    common/       Reusable Button, Card, Input, Select, Modal, Badge, Toggle, etc.
    layout/        Sidebar, Topbar, Layout, FloatingActionButton
    dashboard/     StatCard, RecentTransactions, charts, TopCategories, UpcomingBills
    expenses/      ExpenseFormModal, FilterBar, TransactionList
    categories/    CategoryCard, CategoryFormModal
    settings/      BudgetPlanner, SavingGoals, DataManagement
  context/         AppContext.jsx — global state via Context API
  hooks/           useLocalStorage, useAnimatedNumber, useKeyboardShortcuts
  pages/           Dashboard, Expenses, Reports, Categories, Settings
  data/            Default categories + seed transactions
  utils/           storage.js, formatters.js (currency, dates, CSV export)
```

## Notes

- All data (transactions, categories, settings, bills, goals) persists to `localStorage`
  under the `wealthly:` key prefix — nothing leaves your browser.
- Receipts and profile avatars are stored as base64 data URLs (frontend-only, no backend).
- Press **N** anywhere in the app to open the quick-add transaction modal.

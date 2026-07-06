import React, { useMemo } from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { motion } from 'framer-motion';
import StatCard from '../components/dashboard/StatCard';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import ExpenseOverviewChart from '../components/dashboard/ExpenseOverviewChart';
import QuickActions from '../components/dashboard/QuickActions';
import TopCategories from '../components/dashboard/TopCategories';
import UpcomingBills from '../components/dashboard/UpcomingBills';
import Card from '../components/common/Card';
import { useApp } from '../context/AppContext';
import { formatCurrency, isSameMonth } from '../utils/formatters';

export default function Dashboard() {
  const { transactions, categories, settings } = useApp();

  const stats = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;
    const savings = income > 0 ? Math.max(0, ((income - expense) / income) * 100) : 0;

    const monthlyExpense = transactions
      .filter((t) => t.type === 'expense' && isSameMonth(t.date))
      .reduce((s, t) => s + t.amount, 0);

    return { income, expense, balance, savings, monthlyExpense };
  }, [transactions]);

  const categoryData = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
      });
    return Object.entries(map)
      .map(([catId, value]) => {
        const cat = categories.find((c) => c.id === catId);
        return { name: cat?.name || 'Other', value, color: cat?.color || '#64748b', icon: cat?.icon };
      })
      .sort((a, b) => b.value - a.value);
  }, [transactions, categories]);

  const trendData = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      months.push({ label: d.toLocaleString('default', { month: 'short' }), month: d.getMonth(), year: d.getFullYear() });
    }
    return months.map((m) => {
      const income = transactions
        .filter((t) => t.type === 'income' && new Date(t.date).getMonth() === m.month && new Date(t.date).getFullYear() === m.year)
        .reduce((s, t) => s + t.amount, 0);
      const expense = transactions
        .filter((t) => t.type === 'expense' && new Date(t.date).getMonth() === m.month && new Date(t.date).getFullYear() === m.year)
        .reduce((s, t) => s + t.amount, 0);
      return { label: m.label, income, expense };
    });
  }, [transactions]);

  const budgetProgress = settings.monthlyBudget
    ? Math.min(100, (stats.monthlyExpense / settings.monthlyBudget) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Hero stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Balance" value={stats.balance} currency={settings.currency} icon={Wallet} tone="primary" index={0} />
        <StatCard label="Total Income" value={stats.income} currency={settings.currency} icon={TrendingUp} tone="income" trend={8} index={1} />
        <StatCard label="Total Expenses" value={stats.expense} currency={settings.currency} icon={TrendingDown} tone="expense" trend={-3} index={2} />
        <StatCard label="Savings Rate" value={stats.savings} suffix="%" icon={PiggyBank} tone="violet" index={3} />
      </div>

      {/* Monthly budget progress */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-display font-semibold text-base">Monthly Spending</h3>
            <p className="text-xs text-ink-900/50 dark:text-mist-100/50">
              {formatCurrency(stats.monthlyExpense, settings.currency)} of{' '}
              {formatCurrency(settings.monthlyBudget, settings.currency)} budget used
            </p>
          </div>
          <span
            className={`text-sm font-bold num-tabular ${
              budgetProgress > 90 ? 'text-expense-500' : budgetProgress > 70 ? 'text-warn-500' : 'text-income-500'
            }`}
          >
            {budgetProgress.toFixed(0)}%
          </span>
        </div>
        <div className="h-3 rounded-full bg-ink-600/10 dark:bg-white/10 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${
              budgetProgress > 90
                ? 'bg-gradient-to-r from-expense-400 to-expense-600'
                : budgetProgress > 70
                ? 'bg-gradient-to-r from-warn-400 to-warn-600'
                : 'bg-gradient-to-r from-income-400 to-income-600'
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${budgetProgress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
        {budgetProgress > 90 && (
          <p className="text-xs text-expense-500 mt-2 font-medium">
            You're close to exceeding your monthly budget. Consider reviewing your spending.
          </p>
        )}
      </Card>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <ExpenseOverviewChart categoryData={categoryData} trendData={trendData} />
          <RecentTransactions transactions={transactions} />
        </div>
        <div className="space-y-6">
          <QuickActions />
          <TopCategories data={categoryData} />
          <UpcomingBills />
        </div>
      </div>
    </div>
  );
}

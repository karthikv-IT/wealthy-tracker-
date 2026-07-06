import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, Cell } from 'recharts';
import { TrendingUp, Award, Calculator, Trophy } from 'lucide-react';
import Card from '../components/common/Card';
import EmptyState from '../components/common/EmptyState';
import { useApp } from '../context/AppContext';
import { formatCurrency, isSameMonth, isSameWeek, isSameYear } from '../utils/formatters';

const RANGE_FILTERS = {
  weekly: isSameWeek,
  monthly: isSameMonth,
  yearly: isSameYear,
};

function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 text-xs !bg-white/95 dark:!bg-ink-800/95 space-y-0.5">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {formatCurrency(p.value, currency)}
        </p>
      ))}
    </div>
  );
}

export default function Reports() {
  const { transactions, categories, settings } = useApp();
  const [range, setRange] = useState('monthly');

  const filteredTx = useMemo(() => transactions.filter((t) => RANGE_FILTERS[range](t.date)), [transactions, range]);

  const insights = useMemo(() => {
    const expenses = filteredTx.filter((t) => t.type === 'expense');
    const largest = expenses.reduce((max, t) => (t.amount > (max?.amount || 0) ? t : max), null);
    const avg = expenses.length ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length : 0;

    const catCounts = {};
    expenses.forEach((t) => {
      catCounts[t.categoryId] = (catCounts[t.categoryId] || 0) + 1;
    });
    const topCatId = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
    const topCat = categories.find((c) => c.id === topCatId);

    return { largest, avg, topCat, expenseCount: expenses.length };
  }, [filteredTx, categories]);

  const categoryBarData = useMemo(() => {
    const map = {};
    filteredTx
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const cat = categories.find((c) => c.id === t.categoryId);
        const name = cat?.name || 'Other';
        map[name] = (map[name] || { name, value: 0, color: cat?.color || '#64748b' });
        map[name].value += t.amount;
      });
    return Object.values(map).sort((a, b) => b.value - a.value);
  }, [filteredTx, categories]);

  const monthlyTrendData = useMemo(() => {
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
      return { label: m.label, Income: income, Expense: expense };
    });
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 p-1 rounded-xl bg-ink-600/5 dark:bg-white/5 w-fit">
        {['weekly', 'monthly', 'yearly'].map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              range === r ? 'bg-white dark:bg-white/10 shadow-sm text-primary-600 dark:text-primary-300' : 'text-ink-900/50 dark:text-mist-100/50'
            }`}
          >
            {r} Report
          </button>
        ))}
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="w-10 h-10 rounded-xl bg-expense-500/15 text-expense-500 flex items-center justify-center mb-3">
            <Trophy size={18} />
          </div>
          <p className="text-xs uppercase tracking-wide text-ink-900/50 dark:text-mist-100/50 mb-1">Largest Expense</p>
          <p className="text-lg font-bold num-tabular">
            {insights.largest ? formatCurrency(insights.largest.amount, settings.currency) : '—'}
          </p>
          <p className="text-xs text-ink-900/45 dark:text-mist-100/45 truncate">{insights.largest?.title || 'No expenses in range'}</p>
        </Card>

        <Card className="p-5">
          <div className="w-10 h-10 rounded-xl bg-primary-500/15 text-primary-500 flex items-center justify-center mb-3">
            <Calculator size={18} />
          </div>
          <p className="text-xs uppercase tracking-wide text-ink-900/50 dark:text-mist-100/50 mb-1">Average Spending</p>
          <p className="text-lg font-bold num-tabular">{formatCurrency(insights.avg, settings.currency)}</p>
          <p className="text-xs text-ink-900/45 dark:text-mist-100/45">Across {insights.expenseCount} transactions</p>
        </Card>

        <Card className="p-5">
          <div className="w-10 h-10 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center mb-3">
            <Award size={18} />
          </div>
          <p className="text-xs uppercase tracking-wide text-ink-900/50 dark:text-mist-100/50 mb-1">Most Used Category</p>
          <p className="text-lg font-bold">{insights.topCat?.name || '—'}</p>
          <p className="text-xs text-ink-900/45 dark:text-mist-100/45">Frequently used this period</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <h3 className="font-display font-semibold text-base mb-4">Category Report</h3>
          {categoryBarData.length === 0 ? (
            <EmptyState title="No data for this range" />
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categoryBarData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
                <Tooltip content={<CustomTooltip currency={settings.currency} />} cursor={{ fill: 'rgba(99,102,241,0.06)' }} />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} name="Spent">
                  {categoryBarData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card className="p-5">
          <h3 className="font-display font-semibold text-base mb-4">Income vs Expense — Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
              <Tooltip content={<CustomTooltip currency={settings.currency} />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="Income" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Expense" stroke="#f43f5e" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

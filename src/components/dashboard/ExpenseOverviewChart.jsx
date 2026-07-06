import React, { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import Card from '../common/Card';
import EmptyState from '../common/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

function CustomTooltip({ active, payload, currency }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-3 py-2 text-xs !bg-white/95 dark:!bg-ink-800/95">
      <p className="font-medium">{payload[0].name}</p>
      <p className="num-tabular">{formatCurrency(payload[0].value, currency)}</p>
    </div>
  );
}

export default function ExpenseOverviewChart({ categoryData, trendData }) {
  const { settings } = useApp();
  const [view, setView] = useState('category');

  const hasData = categoryData.length > 0;

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display font-semibold text-base">Expense Overview</h3>
        <div className="flex gap-1 p-1 rounded-lg bg-ink-600/5 dark:bg-white/5">
          {['category', 'trend'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors ${
                view === v ? 'bg-white dark:bg-white/10 shadow-sm' : 'text-ink-900/50 dark:text-mist-100/50'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {!hasData ? (
        <EmptyState title="No spending data" description="Your category breakdown will appear once you add expenses." />
      ) : view === 'category' ? (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ResponsiveContainer width="100%" height={220} className="sm:!w-1/2">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                animationDuration={800}
              >
                {categoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip currency={settings.currency} />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="w-full sm:w-1/2 space-y-2">
            {categoryData.slice(0, 6).map((c) => (
              <div key={c.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                  <span className="truncate">{c.name}</span>
                </div>
                <span className="num-tabular font-medium shrink-0 ml-2">{formatCurrency(c.value, settings.currency)}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
            <Tooltip content={<CustomTooltip currency={settings.currency} />} />
            <Area type="monotone" dataKey="income" stroke="#10b981" fill="url(#incomeGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="expense" stroke="#f43f5e" fill="url(#expenseGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}

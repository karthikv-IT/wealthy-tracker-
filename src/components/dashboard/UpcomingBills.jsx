import React from 'react';
import { CalendarClock, Check } from 'lucide-react';
import Card from '../common/Card';
import EmptyState from '../common/EmptyState';
import Badge from '../common/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function UpcomingBills() {
  const { bills, markBillPaid, settings } = useApp();
  const unpaid = bills.filter((b) => !b.paid).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  function daysUntil(date) {
    return Math.ceil((new Date(date) - new Date()) / 86400000);
  }

  return (
    <Card className="p-5">
      <h3 className="font-display font-semibold text-base mb-4">Upcoming Bills</h3>
      {unpaid.length === 0 ? (
        <EmptyState icon={CalendarClock} title="All caught up" description="No pending bills right now." />
      ) : (
        <div className="space-y-2">
          {unpaid.map((bill) => {
            const days = daysUntil(bill.dueDate);
            return (
              <div
                key={bill.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-ink-600/5 dark:bg-white/5 hover:bg-ink-600/10 dark:hover:bg-white/10 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-warn-500/15 text-warn-500 flex items-center justify-center shrink-0">
                  <CalendarClock size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{bill.name}</p>
                  <p className="text-xs text-ink-900/45 dark:text-mist-100/45">{formatDate(bill.dueDate)}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold num-tabular">{formatCurrency(bill.amount, settings.currency)}</p>
                  <Badge tone={days <= 3 ? 'expense' : 'warn'} className="mt-1">
                    {days <= 0 ? 'Due today' : `${days}d left`}
                  </Badge>
                </div>
                <button
                  onClick={() => markBillPaid(bill.id)}
                  className="w-8 h-8 rounded-lg border border-income-500/30 text-income-500 flex items-center justify-center hover:bg-income-500/10 transition-colors shrink-0"
                  aria-label="Mark as paid"
                >
                  <Check size={15} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

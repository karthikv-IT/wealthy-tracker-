import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '../common/Card';
import AnimatedNumber from '../common/AnimatedNumber';
import clsx from 'clsx';

const TONE_STYLES = {
  primary: { icon: 'bg-primary-500/15 text-primary-500', ring: 'from-primary-500/20' },
  income: { icon: 'bg-income-500/15 text-income-500', ring: 'from-income-500/20' },
  expense: { icon: 'bg-expense-500/15 text-expense-500', ring: 'from-expense-500/20' },
  violet: { icon: 'bg-violet-500/15 text-violet-500', ring: 'from-violet-500/20' },
};

export default function StatCard({ label, value, currency, suffix, icon: Icon, tone = 'primary', trend, index = 0 }) {
  const styles = TONE_STYLES[tone];
  return (
    <Card
      hoverLift
      className="p-5"
      style={{}}
      as={motion.div}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={clsx('w-11 h-11 rounded-xl flex items-center justify-center', styles.icon)}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <span
            className={clsx(
              'flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full',
              trend >= 0 ? 'text-income-500 bg-income-500/10' : 'text-expense-500 bg-expense-500/10'
            )}
          >
            {trend >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-ink-900/50 dark:text-mist-100/50 mb-1 uppercase tracking-wide">{label}</p>
      <AnimatedNumber value={value} currency={currency} suffix={suffix} className="text-2xl font-bold num-tabular block" />
    </Card>
  );
}

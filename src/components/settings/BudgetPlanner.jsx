import React, { useState } from 'react';
import { Wallet2 } from 'lucide-react';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';
import { useApp } from '../../context/AppContext';

export default function BudgetPlanner() {
  const { settings, updateSettings } = useApp();
  const [budget, setBudget] = useState(settings.monthlyBudget);
  const [dailyLimit, setDailyLimit] = useState(settings.dailyLimit);

  function handleSave() {
    updateSettings({ monthlyBudget: Number(budget) || 0, dailyLimit: Number(dailyLimit) || 0 });
  }

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-primary-500/15 text-primary-500 flex items-center justify-center">
          <Wallet2 size={16} />
        </div>
        <h3 className="font-display font-semibold text-base">Budget Planner</h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <Input
          label="Monthly Budget"
          type="number"
          min="0"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <Input
          label="Daily Spending Limit"
          type="number"
          min="0"
          value={dailyLimit}
          onChange={(e) => setDailyLimit(e.target.value)}
        />
      </div>
      <Button onClick={handleSave} size="sm">
        Save Budget
      </Button>
    </Card>
  );
}

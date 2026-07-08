import React, { useRef } from 'react';
import { User, Globe2, Moon } from 'lucide-react';
import Card from '../components/common/Card';
import Select from '../components/common/Select';
import Input from '../components/common/Input';
import Toggle from '../components/common/Toggle';
import BudgetPlanner from '../components/settings/BudgetPlanner';
import SavingGoals from '../components/settings/SavingGoals';
import DataManagement from '../components/settings/DataManagement';
import { useApp } from '../context/AppContext';

const CURRENCIES = [
  { value: 'INR', label: 'Indian Rupee (₹)' },
  { value: 'USD', label: 'US Dollar ($)' },
  { value: 'EUR', label: 'Euro (€)' },
  { value: 'GBP', label: 'British Pound (£)' },
  { value: 'JPY', label: 'Japanese Yen (¥)' },
];

const LANGUAGES = [
  { value: 'English', label: 'English' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Tamil', label: 'Tamil' },
  { value: 'japanese', label: 'japanese' },   
  { value: 'malaiyalam', label: 'malayalam' },
  { value: 'Telugu', label: 'Telugu' }
];

export default function Settings() {
  const { settings, updateSettings, toggleTheme } = useApp();
  const avatarInputRef = useRef(null);

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateSettings({ profileAvatar: reader.result });
    reader.readAsDataURL(file);
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Profile */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-lg bg-primary-500/15 text-primary-500 flex items-center justify-center">
            <User size={16} />
          </div>
          <h3 className="font-display font-semibold text-base">Profile</h3>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => avatarInputRef.current?.click()}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center text-white text-xl font-bold overflow-hidden shrink-0"
          >
            {settings.profileAvatar ? (
              <img src={settings.profileAvatar} alt="Profile avatar" className="w-full h-full object-cover" />
            ) : (
              settings.profileName?.[0]?.toUpperCase() || 'U'
            )}
          </button>
          <div>
            <p className="text-sm font-medium mb-1">Profile Photo</p>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="text-xs text-primary-500 font-medium"
            >
              Upload new photo
            </button>
            <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
        </div>
        <Input
          label="Display Name"
          value={settings.profileName}
          onChange={(e) => updateSettings({ profileName: e.target.value })}
        />
      </Card>

      {/* Preferences */}
      <Card className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-lg bg-income-500/15 text-income-500 flex items-center justify-center">
            <Globe2 size={16} />
          </div>
          <h3 className="font-display font-semibold text-base">Preferences</h3>
        </div>
        <div className="space-y-4">
          <Select
            label="Currency"
            value={settings.currency}
            onChange={(e) => updateSettings({ currency: e.target.value })}
            options={CURRENCIES}
          />
          <Select
            label="Language"
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
            options={LANGUAGES}
          />
          <div className="flex items-center justify-between p-3 rounded-xl bg-ink-600/5 dark:bg-white/5">
            <div className="flex items-center gap-2">
              <Moon size={16} className="text-primary-400" />
              <span className="text-sm font-medium">Dark Mode</span>
            </div>
            <Toggle checked={settings.theme === 'dark'} onChange={toggleTheme} />
          </div>
        </div>
      </Card>

      <BudgetPlanner />
      <SavingGoals />

      <div className="lg:col-span-2">
        <DataManagement />
      </div>
    </div>
  );
}

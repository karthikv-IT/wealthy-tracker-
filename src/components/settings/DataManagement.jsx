import React, { useRef, useState } from 'react';
import { DatabaseBackup, Upload, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ConfirmDialog from '../common/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { downloadFile } from '../../utils/formatters';

export default function DataManagement() {
  const { backupData, restoreData, deleteAllData } = useApp();
  const fileRef = useRef(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function handleBackup() {
    const json = backupData();
    downloadFile(json, `wealthly-backup-${Date.now()}.json`, 'application/json;charset=utf-8;');
  }

  function handleRestoreClick() {
    fileRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => restoreData(reader.result);
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-lg bg-expense-500/15 text-expense-500 flex items-center justify-center">
          <DatabaseBackup size={16} />
        </div>
        <h3 className="font-display font-semibold text-base">Data Management</h3>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-xl bg-ink-600/5 dark:bg-white/5">
          <div>
            <p className="text-sm font-medium">Backup your data</p>
            <p className="text-xs text-ink-900/45 dark:text-mist-100/45">Download everything as a JSON file</p>
          </div>
          <Button size="sm" variant="ghost" icon={DatabaseBackup} onClick={handleBackup}>
            Backup
          </Button>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-ink-600/5 dark:bg-white/5">
          <div>
            <p className="text-sm font-medium">Restore from backup</p>
            <p className="text-xs text-ink-900/45 dark:text-mist-100/45">Upload a previously saved JSON file</p>
          </div>
          <Button size="sm" variant="ghost" icon={Upload} onClick={handleRestoreClick}>
            Restore
          </Button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleFileChange} />
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-expense-500/5 border border-expense-500/10">
          <div>
            <p className="text-sm font-medium text-expense-500">Delete all data</p>
            <p className="text-xs text-ink-900/45 dark:text-mist-100/45">Permanently erase everything, this cannot be undone</p>
          </div>
          <Button size="sm" variant="danger" icon={Trash2} onClick={() => setConfirmDelete(true)}>
            Delete
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={deleteAllData}
        title="Delete everything?"
        description="All transactions, categories, budgets, and settings will be permanently deleted from this device."
        confirmLabel="Delete Everything"
      />
    </Card>
  );
}

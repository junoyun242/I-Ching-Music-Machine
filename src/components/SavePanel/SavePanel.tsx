import { useRef, useState } from 'react';
import { Group, TextInput, UnstyledButton } from '@mantine/core';
import type { CastingResult } from '../../logic/types';
import type { SavedResult } from '../../logic/storage';
import {
  saveResult,
  deleteSave,
  loadSaves,
  exportSaves,
  importSaves,
} from '../../logic/storage';
import classes from './SavePanel.module.css';

interface SavePanelProps {
  currentResult: CastingResult | null;
  onLoad: (result: CastingResult) => void;
}

export const SavePanel = ({ currentResult, onLoad }: SavePanelProps) => {
  const [saves, setSaves] = useState<SavedResult[]>(loadSaves);
  const [saveName, setSaveName] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (!currentResult || !saveName.trim()) return;
    saveResult(saveName.trim(), currentResult);
    setSaves(loadSaves());
    setSaveName('');
  };

  const handleDelete = (id: string) => {
    deleteSave(id);
    setSaves(loadSaves());
  };

  const handleExport = () => {
    const json = exportSaves(saves);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `i-ching-saves-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const merged = importSaves(reader.result as string);
        setSaves(merged);
      } catch {
        alert('Invalid file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className={classes.wrapper}>
      <UnstyledButton
        className={classes.toggleBtn}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '▾ SAVED' : '▸ SAVED'} ({saves.length})
      </UnstyledButton>

      {isOpen && (
        <div className={classes.panel}>
          {currentResult && (
            <Group gap="xs" className={classes.saveRow}>
              <TextInput
                placeholder="Name this result..."
                value={saveName}
                onChange={(e) => setSaveName(e.currentTarget.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                classNames={{
                  input: classes.nameInput,
                }}
                size="xs"
                style={{ flex: 1 }}
              />
              <UnstyledButton
                className={classes.actionBtn}
                onClick={handleSave}
                disabled={!saveName.trim()}
              >
                SAVE
              </UnstyledButton>
            </Group>
          )}

          <Group gap="xs" mb="sm">
            <UnstyledButton className={classes.ioBtn} onClick={handleExport} disabled={saves.length === 0}>
              EXPORT
            </UnstyledButton>
            <UnstyledButton className={classes.ioBtn} onClick={() => fileInputRef.current?.click()}>
              IMPORT
            </UnstyledButton>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </Group>

          {saves.length === 0 ? (
            <div className={classes.empty}>No saved results yet.</div>
          ) : (
            <div className={classes.list}>
              {saves.map((save) => (
                <div key={save.id} className={classes.saveItem}>
                  <div className={classes.saveInfo}>
                    <div className={classes.saveName}>{save.name}</div>
                    <div className={classes.saveDate}>{formatDate(save.savedAt)}</div>
                    <div className={classes.saveMeta}>
                      {save.result.mode} · {save.result.melody.map((n) => n.displayPitch).join(' ')}
                    </div>
                  </div>
                  <Group gap={4}>
                    <UnstyledButton
                      className={classes.loadBtn}
                      onClick={() => onLoad(save.result)}
                    >
                      LOAD
                    </UnstyledButton>
                    <UnstyledButton
                      className={classes.deleteBtn}
                      onClick={() => handleDelete(save.id)}
                    >
                      ×
                    </UnstyledButton>
                  </Group>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

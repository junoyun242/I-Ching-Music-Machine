import type { CastingResult } from './types';

export interface SavedResult {
  id: string;
  name: string;
  result: CastingResult;
  savedAt: string;
}

const STORAGE_KEY = 'i-ching-machine-saves';

const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const loadSaves = (): SavedResult[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveResult = (name: string, result: CastingResult): SavedResult => {
  const saves = loadSaves();
  const entry: SavedResult = {
    id: generateId(),
    name,
    result,
    savedAt: new Date().toISOString(),
  };
  saves.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
  return entry;
};

export const deleteSave = (id: string): void => {
  const saves = loadSaves().filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
};

export const renameSave = (id: string, newName: string): void => {
  const saves = loadSaves().map((s) =>
    s.id === id ? { ...s, name: newName } : s,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
};

export const exportSaves = (saves: SavedResult[]): string =>
  JSON.stringify(saves, null, 2);

export const importSaves = (json: string): SavedResult[] => {
  const parsed = JSON.parse(json);
  if (!Array.isArray(parsed)) throw new Error('Invalid format');
  // Validate basic structure
  for (const item of parsed) {
    if (!item.id || !item.name || !item.result) {
      throw new Error('Invalid save format');
    }
  }
  // Merge with existing saves (skip duplicates by id)
  const existing = loadSaves();
  const existingIds = new Set(existing.map((s) => s.id));
  const newSaves = parsed.filter((s: SavedResult) => !existingIds.has(s.id));
  const merged = [...newSaves, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  return merged;
};

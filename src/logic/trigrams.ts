import type { TrigramInfo } from './types';

const TRIGRAM_DATA: Record<string, TrigramInfo> = {
  '111': { binary: '111', index: 1, name: 'Qian', symbol: '☰' },
  '110': { binary: '110', index: 2, name: 'Dui', symbol: '☱' },
  '101': { binary: '101', index: 3, name: 'Li', symbol: '☲' },
  '100': { binary: '100', index: 4, name: 'Zhen', symbol: '☳' },
  '011': { binary: '011', index: 5, name: 'Xun', symbol: '☴' },
  '010': { binary: '010', index: 6, name: 'Kan', symbol: '☵' },
  '001': { binary: '001', index: 7, name: 'Gen', symbol: '☶' },
  '000': { binary: '000', index: 8, name: 'Kun', symbol: '☷' },
};

export const lookupTrigram = (bits: [0 | 1, 0 | 1, 0 | 1]): TrigramInfo => {
  const key = bits.join('');
  return TRIGRAM_DATA[key];
};

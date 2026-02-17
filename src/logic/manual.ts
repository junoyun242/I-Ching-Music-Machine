import type { Hexagram, Line, ManualLineInput } from './types';
import { buildHexagram } from './hexagram';

export const buildManualHexagram = (
  inputs: [ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput],
): Hexagram => {
  const lines = inputs.map((input) => ({
    value: (input.isMoving
      ? (input.binary === 1 ? 9 : 6)
      : (input.binary === 1 ? 7 : 8)) as Line['value'],
    binary: input.binary,
    isMoving: input.isMoving,
  })) as [Line, Line, Line, Line, Line, Line];

  return buildHexagram(lines);
};

export const createEmptyManualLines = (): [ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput] => [
  { binary: 1, isMoving: false },
  { binary: 1, isMoving: false },
  { binary: 1, isMoving: false },
  { binary: 1, isMoving: false },
  { binary: 1, isMoving: false },
  { binary: 1, isMoving: false },
];

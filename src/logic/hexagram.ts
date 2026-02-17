import type { Hexagram, Line } from './types';
import { lookupTrigram } from './trigrams';

export const buildHexagram = (lines: [Line, Line, Line, Line, Line, Line]): Hexagram => {
  const lowerBits: [0 | 1, 0 | 1, 0 | 1] = [lines[0].binary, lines[1].binary, lines[2].binary];
  const upperBits: [0 | 1, 0 | 1, 0 | 1] = [lines[3].binary, lines[4].binary, lines[5].binary];

  return {
    lines,
    lowerTrigram: lookupTrigram(lowerBits),
    upperTrigram: lookupTrigram(upperBits),
  };
};

export const transformHexagram = (hexagram: Hexagram): Hexagram => {
  const newLines = hexagram.lines.map((line) => ({
    ...line,
    binary: line.isMoving ? ((line.binary === 0 ? 1 : 0) as 0 | 1) : line.binary,
    isMoving: false,
  })) as [Line, Line, Line, Line, Line, Line];

  return buildHexagram(newLines);
};

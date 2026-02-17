import type { Accidental, Hexagram } from './types';

// 임시표: **마주보는** 트라이그램이 전부 동효일 때 발동
// → 마주보는 괘의 양효수로 #/b 결정
export const getAccidental = (
  hexagram: Hexagram,
  position: 'upper' | 'lower',
): Accidental => {
  // 마주보는 트라이그램의 효를 가져옴
  const oppositeLines = position === 'upper'
    ? hexagram.lines.slice(0, 3)
    : hexagram.lines.slice(3, 6);

  const allMoving = oppositeLines.every((line) => line.isMoving);
  if (!allMoving) return '';

  const yangCount = oppositeLines.reduce((sum, line) => sum + line.binary, 0);
  return yangCount >= 2 ? '#' : 'b';
};

export const applyAccidental = (pitchName: string, accidental: Accidental): string => {
  if (accidental === '') return pitchName;
  return `${pitchName}${accidental}`;
};

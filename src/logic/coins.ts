import type { CoinFace, Line, LineValue } from './types';

export const tossCoin = (): CoinFace =>
  Math.random() < 0.5 ? 2 : 3;

export const tossThreeCoins = (): LineValue =>
  (tossCoin() + tossCoin() + tossCoin()) as LineValue;

export const lineFromValue = (value: LineValue): Line => ({
  value,
  binary: (value === 7 || value === 9) ? 1 : 0,
  isMoving: value === 6 || value === 9,
});

export const generateSixLines = (): [Line, Line, Line, Line, Line, Line] =>
  Array.from({ length: 6 }, () => lineFromValue(tossThreeCoins())) as [Line, Line, Line, Line, Line, Line];

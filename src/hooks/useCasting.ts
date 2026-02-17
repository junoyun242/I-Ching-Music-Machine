import { useCallback, useState } from 'react';
import type { CastMode, CastingResult, HexagramPair, ManualLineInput, NoteName, ScaleName } from '../logic/types';
import { castIChing, castIChingSeparate, makeHexagramPair } from '../logic/cast';
import { buildManualHexagram } from '../logic/manual';
import { transformHexagram } from '../logic/hexagram';

export const useCasting = () => {
  const [tonic, setTonic] = useState<NoteName>('C');
  const [scale, setScale] = useState<ScaleName>('Major');
  const [result, setResult] = useState<CastingResult | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mode, setMode] = useState<CastMode>('separate');
  const [manualMode, setManualMode] = useState(false);

  const castCombined = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setResult(castIChing(tonic, scale));
      setIsAnimating(false);
    }, 1500);
  }, [tonic, scale]);

  const castSeparateAll = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setResult(castIChingSeparate(tonic, scale));
      setIsAnimating(false);
    }, 1500);
  }, [tonic, scale]);

  const castSeparateOne = useCallback((target: 'melody' | 'rhythm' | 'chords') => {
    setIsAnimating(true);
    setTimeout(() => {
      const existing = result?.mode === 'separate' ? result.hexagrams : {};
      const newPair = makeHexagramPair();
      const updated = { ...existing, [target]: newPair };
      setResult(castIChingSeparate(tonic, scale, updated));
      setIsAnimating(false);
    }, 1500);
  }, [tonic, scale, result]);

  const castManual = useCallback((
    lines: [ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput, ManualLineInput],
    target?: 'melody' | 'rhythm' | 'chords',
  ) => {
    const hex = buildManualHexagram(lines);
    const transformed = transformHexagram(hex);
    const movingLineCount = lines.filter((l) => l.isMoving).length;
    const pair: HexagramPair = { main: hex, transformed, movingLineCount };

    if (mode === 'combined' || !target) {
      const r = castIChing(tonic, scale);
      setResult({ ...r, hexagrams: { combined: pair }, mode: 'combined' });
    } else {
      const existing = result?.mode === 'separate' ? result.hexagrams : {};
      const updated = { ...existing, [target]: pair };
      setResult(castIChingSeparate(tonic, scale, updated));
    }
  }, [tonic, scale, mode, result]);

  const cast = useCallback(() => {
    if (mode === 'combined') {
      castCombined();
    } else {
      castSeparateAll();
    }
  }, [mode, castCombined, castSeparateAll]);

  return {
    tonic, setTonic,
    scale, setScale,
    result, setResult, isAnimating,
    mode, setMode,
    manualMode, setManualMode,
    cast,
    castSeparateOne,
    castManual,
  };
};

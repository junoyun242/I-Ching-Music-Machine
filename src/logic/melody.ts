import type { Hexagram, MelodyNote, NoteName, ScaleName } from './types';
import { getScaleNotes } from './scales';
import { applyAccidental, getAccidental } from './accidentals';

export const TRIGRAM_DURATIONS: Record<number, string> = {
  1: 'Whole',
  2: 'Half',
  3: 'Dotted Quarter',
  4: 'Quarter',
  5: 'Eighth',
  6: 'Sixteenth',
  7: 'Quarter + Quarter Rest',
  8: 'Thirty-second',
};

export const DURATION_SYMBOLS: Record<string, string> = {
  'Whole': '𝅝',
  'Half': '𝅗𝅥',
  'Dotted Quarter': '♩.',
  'Quarter': '♩',
  'Eighth': '♪',
  'Sixteenth': '♬',
  'Quarter + Quarter Rest': '♩𝄾',
  'Thirty-second': '𝅘𝅥𝅯',
};

const makeNote = (
  trigramIndex: number,
  duration: string,
  accidental: '' | '#' | 'b',
  scaleNotes: string[],
  source: string,
): MelodyNote => {
  const pitchName = scaleNotes[trigramIndex - 1];
  return {
    scaleDegree: trigramIndex,
    pitchName,
    accidental,
    displayPitch: applyAccidental(pitchName, accidental),
    duration,
    durationSymbol: DURATION_SYMBOLS[duration],
    source,
  };
};

export const generateMelody = (
  main: Hexagram,
  transformed: Hexagram,
  tonic: NoteName,
  scale: ScaleName,
): MelodyNote[] => {
  const scaleNotes = getScaleNotes(tonic, scale);

  const entries = [
    { hex: main, pos: 'upper' as const, source: 'Main Upper' },
    { hex: main, pos: 'lower' as const, source: 'Main Lower' },
    { hex: transformed, pos: 'upper' as const, source: 'Trans. Upper' },
    { hex: transformed, pos: 'lower' as const, source: 'Trans. Lower' },
  ];

  return entries.map(({ hex, pos, source }) => {
    const trigram = pos === 'upper' ? hex.upperTrigram : hex.lowerTrigram;
    const accidental = getAccidental(hex, pos);
    const duration = TRIGRAM_DURATIONS[trigram.index];
    return makeNote(trigram.index, duration, accidental, scaleNotes, source);
  });
};

export const generateMelodySeparate = (
  melodyHex: Hexagram,
  melodyTransformed: Hexagram,
  rhythmHex: Hexagram,
  rhythmTransformed: Hexagram,
  tonic: NoteName,
  scale: ScaleName,
): MelodyNote[] => {
  const scaleNotes = getScaleNotes(tonic, scale);

  const pitchEntries = [
    { hex: melodyHex, pos: 'upper' as const, source: 'Main Upper' },
    { hex: melodyHex, pos: 'lower' as const, source: 'Main Lower' },
    { hex: melodyTransformed, pos: 'upper' as const, source: 'Trans. Upper' },
    { hex: melodyTransformed, pos: 'lower' as const, source: 'Trans. Lower' },
  ];

  const rhythmTrigrams = [
    rhythmHex.upperTrigram,
    rhythmHex.lowerTrigram,
    rhythmTransformed.upperTrigram,
    rhythmTransformed.lowerTrigram,
  ];

  return pitchEntries.map(({ hex, pos, source }, i) => {
    const pitchTrigram = pos === 'upper' ? hex.upperTrigram : hex.lowerTrigram;
    const accidental = getAccidental(hex, pos);
    const duration = TRIGRAM_DURATIONS[rhythmTrigrams[i].index];
    return makeNote(pitchTrigram.index, duration, accidental, scaleNotes, source);
  });
};

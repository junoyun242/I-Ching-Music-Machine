import type { Chord, Hexagram, NoteName, ScaleName } from './types';
import { getScaleNotes } from './scales';
import { applyAccidental, getAccidental } from './accidentals';

// 트라이그램별 동효수 → extension
const getExtensionFromTrigram = (movingInTrigram: number): Chord['extension'] => {
  if (movingInTrigram === 0) return 'Triad';
  if (movingInTrigram === 1) return '7';
  if (movingInTrigram === 2) return '9';
  return '13'; // 3개
};

// 각 음계의 다이아토닉 quality (도수 1~8)
const DIATONIC_QUALITIES: Record<ScaleName, Chord['quality'][]> = {
  'Major':          ['Major', 'Minor', 'Minor', 'Major', 'Major', 'Minor', 'Minor', 'Major'],
  'Natural Minor':  ['Minor', 'Minor', 'Major', 'Minor', 'Minor', 'Major', 'Major', 'Minor'],
  'Dorian':         ['Minor', 'Minor', 'Major', 'Major', 'Minor', 'Minor', 'Major', 'Minor'],
  'Phrygian':       ['Minor', 'Major', 'Major', 'Minor', 'Minor', 'Major', 'Minor', 'Minor'],
  'Lydian':         ['Major', 'Major', 'Minor', 'Minor', 'Major', 'Minor', 'Major', 'Major'],
  'Mixolydian':     ['Major', 'Minor', 'Minor', 'Major', 'Minor', 'Major', 'Major', 'Major'],
  'Harmonic Minor': ['Minor', 'Minor', 'Major', 'Minor', 'Major', 'Major', 'Minor', 'Minor'],
  'Melodic Minor':  ['Minor', 'Minor', 'Major', 'Major', 'Major', 'Minor', 'Minor', 'Minor'],
};

const getQualityFromYang = (trigramBinary: string): Chord['quality'] => {
  const yangCount = trigramBinary.split('').reduce((sum, bit) => sum + Number(bit), 0);
  return yangCount >= 2 ? 'Major' : 'Minor';
};

const getQuality = (
  hexagram: Hexagram,
  position: 'upper' | 'lower',
  scale: ScaleName,
): Chord['quality'] => {
  const trigram = position === 'upper' ? hexagram.upperTrigram : hexagram.lowerTrigram;
  const trigramLines = position === 'upper'
    ? hexagram.lines.slice(3, 6)
    : hexagram.lines.slice(0, 3);

  const movingInTrigram = trigramLines.filter((l) => l.isMoving).length;

  // 동효 3개 → quality override (양효 기반) — 드문 일탈
  // 동효 0, 1, 2개 → 다이아토닉
  if (movingInTrigram === 3) {
    return getQualityFromYang(trigram.binary);
  }

  const diatonic = DIATONIC_QUALITIES[scale];
  return diatonic[trigram.index - 1];
};

const formatChordLabel = (displayRoot: string, quality: Chord['quality'], extension: Chord['extension']): string => {
  const q = quality === 'Minor' ? 'min' : 'maj';
  if (extension === 'Triad') return `${displayRoot}${quality === 'Minor' ? 'min' : ''}`;
  return `${displayRoot}${q}${extension}`;
};

const countTrigramMoving = (hexagram: Hexagram, position: 'upper' | 'lower'): number => {
  const trigramLines = position === 'upper'
    ? hexagram.lines.slice(3, 6)
    : hexagram.lines.slice(0, 3);
  return trigramLines.filter((l) => l.isMoving).length;
};

const makeChord = (
  hexagram: Hexagram,
  position: 'upper' | 'lower',
  trigramMovingCount: number,
  scaleNotes: string[],
  scale: ScaleName,
  source: string,
): Chord => {
  const trigram = position === 'upper' ? hexagram.upperTrigram : hexagram.lowerTrigram;
  const root = scaleNotes[trigram.index - 1];
  const accidental = getAccidental(hexagram, position);
  const displayRoot = applyAccidental(root, accidental);
  const quality = getQuality(hexagram, position, scale);
  const extension = getExtensionFromTrigram(trigramMovingCount);

  return {
    root,
    accidental,
    displayRoot,
    quality,
    extension,
    label: formatChordLabel(displayRoot, quality, extension),
    source,
  };
};

export const generateChords = (
  main: Hexagram,
  transformed: Hexagram,
  _movingLineCount: number,
  tonic: NoteName,
  scale: ScaleName,
): [Chord, Chord, Chord, Chord] => {
  const scaleNotes = getScaleNotes(tonic, scale);

  // 본괘 트라이그램별 동효수
  const mainUpperMoving = countTrigramMoving(main, 'upper');
  const mainLowerMoving = countTrigramMoving(main, 'lower');

  return [
    makeChord(main, 'upper', mainUpperMoving, scaleNotes, scale, 'Main Upper'),
    makeChord(main, 'lower', mainLowerMoving, scaleNotes, scale, 'Main Lower'),
    // 변괘는 본괘의 대응 트라이그램 동효수를 상속
    makeChord(transformed, 'upper', mainUpperMoving, scaleNotes, scale, 'Trans. Upper'),
    makeChord(transformed, 'lower', mainLowerMoving, scaleNotes, scale, 'Trans. Lower'),
  ];
};

export const generateChordsSeparate = (
  chordHex: Hexagram,
  chordTransformed: Hexagram,
  tonic: NoteName,
  scale: ScaleName,
): [Chord, Chord, Chord, Chord] => {
  const scaleNotes = getScaleNotes(tonic, scale);

  const upperMoving = countTrigramMoving(chordHex, 'upper');
  const lowerMoving = countTrigramMoving(chordHex, 'lower');

  return [
    makeChord(chordHex, 'upper', upperMoving, scaleNotes, scale, 'Main Upper'),
    makeChord(chordHex, 'lower', lowerMoving, scaleNotes, scale, 'Main Lower'),
    makeChord(chordTransformed, 'upper', upperMoving, scaleNotes, scale, 'Trans. Upper'),
    makeChord(chordTransformed, 'lower', lowerMoving, scaleNotes, scale, 'Trans. Lower'),
  ];
};

import type { CastingResult, HexagramPair, NoteName, ScaleName } from './types';
import { generateSixLines } from './coins';
import { buildHexagram, transformHexagram } from './hexagram';
import { generateMelody, generateMelodySeparate } from './melody';
import { generateChords, generateChordsSeparate } from './chords';

const makeHexagramPair = (): HexagramPair => {
  const lines = generateSixLines();
  const main = buildHexagram(lines);
  const transformed = transformHexagram(main);
  const movingLineCount = lines.filter((l) => l.isMoving).length;
  return { main, transformed, movingLineCount };
};

export const castIChing = (tonic: NoteName, scale: ScaleName): CastingResult => {
  const pair = makeHexagramPair();
  const melody = generateMelody(pair.main, pair.transformed, tonic, scale);
  const chords = generateChords(pair.main, pair.transformed, pair.movingLineCount, tonic, scale);

  return {
    melody,
    chords,
    hexagrams: { combined: pair },
    mode: 'combined',
  };
};

export const castIChingSeparate = (
  tonic: NoteName,
  scale: ScaleName,
  existing?: {
    melody?: HexagramPair;
    rhythm?: HexagramPair;
    chords?: HexagramPair;
  },
): CastingResult => {
  const melodyPair = existing?.melody ?? makeHexagramPair();
  const rhythmPair = existing?.rhythm ?? makeHexagramPair();
  const chordPair = existing?.chords ?? makeHexagramPair();

  const melody = generateMelodySeparate(
    melodyPair.main, melodyPair.transformed,
    rhythmPair.main, rhythmPair.transformed,
    tonic, scale,
  );
  const chords = generateChordsSeparate(chordPair.main, chordPair.transformed, tonic, scale);

  return {
    melody,
    chords,
    hexagrams: { melody: melodyPair, rhythm: rhythmPair, chords: chordPair },
    mode: 'separate',
  };
};

export { makeHexagramPair };

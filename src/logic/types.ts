export type CoinFace = 2 | 3;

export type LineValue = 6 | 7 | 8 | 9;

export interface Line {
  value: LineValue;
  binary: 0 | 1;
  isMoving: boolean;
}

export interface TrigramInfo {
  binary: string;
  index: number;
  name: string;
  symbol: string;
}

export interface Hexagram {
  lines: [Line, Line, Line, Line, Line, Line];
  lowerTrigram: TrigramInfo;
  upperTrigram: TrigramInfo;
}

export type Accidental = '#' | 'b' | '';

export interface MelodyNote {
  scaleDegree: number;
  pitchName: string;
  accidental: Accidental;
  displayPitch: string;
  duration: string;
  durationSymbol: string;
  source: string;
}

export interface Chord {
  root: string;
  accidental: Accidental;
  displayRoot: string;
  quality: 'Major' | 'Minor';
  extension: 'Triad' | '7' | '9' | '11' | '13';
  label: string;
  source: string;
}

export interface HexagramPair {
  main: Hexagram;
  transformed: Hexagram;
  movingLineCount: number;
}

export interface CastingResult {
  melody: MelodyNote[];
  chords: Chord[];
  hexagrams: {
    combined?: HexagramPair;
    melody?: HexagramPair;
    rhythm?: HexagramPair;
    chords?: HexagramPair;
  };
  mode: CastMode;
}

export type CastMode = 'combined' | 'separate';

export interface ManualLineInput {
  binary: 0 | 1;
  isMoving: boolean;
}

export type NoteName =
  | 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F'
  | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export type ScaleName =
  | 'Major'
  | 'Natural Minor'
  | 'Dorian'
  | 'Phrygian'
  | 'Lydian'
  | 'Mixolydian'
  | 'Harmonic Minor'
  | 'Melodic Minor';

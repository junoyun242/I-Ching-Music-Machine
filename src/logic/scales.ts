import type { NoteName, ScaleName } from './types';

const ALL_NOTES: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const SCALE_INTERVALS: Record<ScaleName, number[]> = {
  'Major':          [0, 2, 4, 5, 7, 9, 11, 12],
  'Natural Minor':  [0, 2, 3, 5, 7, 8, 10, 12],
  'Dorian':         [0, 2, 3, 5, 7, 9, 10, 12],
  'Phrygian':       [0, 1, 3, 5, 7, 8, 10, 12],
  'Lydian':         [0, 2, 4, 6, 7, 9, 11, 12],
  'Mixolydian':     [0, 2, 4, 5, 7, 9, 10, 12],
  'Harmonic Minor': [0, 2, 3, 5, 7, 8, 11, 12],
  'Melodic Minor':  [0, 2, 3, 5, 7, 9, 11, 12],
};

export const getScaleNotes = (tonic: NoteName, scale: ScaleName): string[] => {
  const tonicIndex = ALL_NOTES.indexOf(tonic);
  const intervals = SCALE_INTERVALS[scale];

  return intervals.map((interval) => {
    const noteIndex = (tonicIndex + interval) % 12;
    return ALL_NOTES[noteIndex];
  });
};

export const SCALE_NAMES: ScaleName[] = Object.keys(SCALE_INTERVALS) as ScaleName[];
export const NOTE_NAMES: NoteName[] = [...ALL_NOTES];

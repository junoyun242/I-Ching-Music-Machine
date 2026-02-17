import { useCallback, useRef, useState } from 'react';
import * as Tone from 'tone';
import type { Chord, MelodyNote } from '../logic/types';

const DURATION_TO_SECONDS: Record<string, number> = {
  'Whole': 2,
  'Half': 1,
  'Dotted Quarter': 0.75,
  'Quarter': 0.5,
  'Eighth': 0.25,
  'Sixteenth': 0.125,
  'Quarter + Quarter Rest': 0.5,
  'Thirty-second': 0.0625,
};

const REST_AFTER: Record<string, number> = {
  'Quarter + Quarter Rest': 0.5,
};

const noteToToneNote = (pitchName: string, octave: number = 4): string => {
  const cleaned = pitchName.replace('b', 'b').replace('#', '#');
  return `${cleaned}${octave}`;
};

const CHORD_INTERVALS: Record<string, Record<Chord['extension'], number[]>> = {
  Major: {
    Triad: [0, 4, 7],
    '7': [0, 4, 7, 11],
    '9': [0, 4, 7, 11, 14],
    '11': [0, 4, 7, 11, 14, 17],
    '13': [0, 4, 7, 11, 14, 17, 21],
  },
  Minor: {
    Triad: [0, 3, 7],
    '7': [0, 3, 7, 10],
    '9': [0, 3, 7, 10, 14],
    '11': [0, 3, 7, 10, 14, 17],
    '13': [0, 3, 7, 10, 14, 17, 21],
  },
};

const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const semitonesToNote = (rootNote: string, semitones: number): string => {
  const rootClean = rootNote.replace('b', '').replace('#', '');
  let rootIdx = ALL_NOTES.indexOf(rootClean);
  if (rootIdx === -1) rootIdx = 0;

  if (rootNote.includes('#')) rootIdx = (rootIdx + 1) % 12;
  if (rootNote.includes('b')) rootIdx = (rootIdx - 1 + 12) % 12;

  const totalSemitones = rootIdx + semitones;
  const noteIdx = totalSemitones % 12;
  const octave = 3 + Math.floor(totalSemitones / 12);
  return `${ALL_NOTES[noteIdx]}${octave}`;
};

export const useAudio = () => {
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const [isPlayingMelody, setIsPlayingMelody] = useState(false);
  const [isPlayingChords, setIsPlayingChords] = useState(false);

  const getSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.02, decay: 0.3, sustain: 0.4, release: 0.8 },
      }).toDestination();
      synthRef.current.volume.value = -8;
    }
    return synthRef.current;
  }, []);

  const playMelody = useCallback(async (melody: MelodyNote[]) => {
    await Tone.start();
    setIsPlayingMelody(true);
    const synth = getSynth();
    const now = Tone.now();

    let time = now;
    melody.forEach((note) => {
      const duration = DURATION_TO_SECONDS[note.duration] ?? 0.5;
      const toneNote = noteToToneNote(note.displayPitch);
      synth.triggerAttackRelease(toneNote, duration, time);
      time += duration + (REST_AFTER[note.duration] ?? 0.05);
    });

    const totalDuration = time - now;
    setTimeout(() => setIsPlayingMelody(false), totalDuration * 1000);
  }, [getSynth]);

  const playChords = useCallback(async (chords: Chord[]) => {
    await Tone.start();
    setIsPlayingChords(true);
    const synth = getSynth();
    const now = Tone.now();

    let time = now;
    chords.forEach((chord) => {
      const intervals = CHORD_INTERVALS[chord.quality]?.[chord.extension] ?? [0, 4, 7];
      const notes = intervals.map((semitone) => semitonesToNote(chord.displayRoot, semitone));
      synth.triggerAttackRelease(notes, 1.2, time);
      time += 1.5;
    });

    const totalDuration = time - now;
    setTimeout(() => setIsPlayingChords(false), totalDuration * 1000);
  }, [getSynth]);

  return { playMelody, playChords, isPlayingMelody, isPlayingChords };
};

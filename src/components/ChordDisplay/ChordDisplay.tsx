import { UnstyledButton } from '@mantine/core';
import type { Chord } from '../../logic/types';
import classes from './ChordDisplay.module.css';

interface ChordDisplayProps {
  chords: Chord[];
  onPlay?: () => void;
  isPlaying?: boolean;
}

export const ChordDisplay = ({ chords, onPlay, isPlaying }: ChordDisplayProps) => (
  <div className={classes.wrapper}>
    <div className={classes.header}>
      <div className={classes.sectionLabel}>CHORDS</div>
      {onPlay && (
        <UnstyledButton
          className={`${classes.playBtn} ${isPlaying ? classes.playing : ''}`}
          onClick={onPlay}
          disabled={isPlaying}
        >
          {isPlaying ? '■ STOP' : '▶ PLAY'}
        </UnstyledButton>
      )}
    </div>
    <div className={classes.chords}>
      {chords.map((chord, i) => (
        <div key={i} className={classes.chordCard} style={{ animationDelay: `${i * 0.1}s` }}>
          <div className={classes.source}>{chord.source}</div>
          <div className={classes.chordName}>{chord.label}</div>
          <div className={classes.details}>
            <span className={classes.detailTag}>{chord.quality}</span>
            <span className={classes.detailTag}>{chord.extension}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

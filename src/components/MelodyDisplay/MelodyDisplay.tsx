import { UnstyledButton } from '@mantine/core';
import type { MelodyNote } from '../../logic/types';
import classes from './MelodyDisplay.module.css';

interface MelodyDisplayProps {
  melody: MelodyNote[];
  onPlay?: () => void;
  isPlaying?: boolean;
}

export const MelodyDisplay = ({ melody, onPlay, isPlaying }: MelodyDisplayProps) => (
  <div className={classes.wrapper}>
    <div className={classes.header}>
      <div className={classes.sectionLabel}>MELODY</div>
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
    <div className={classes.notes}>
      {melody.map((note, i) => (
        <div key={i} className={classes.noteCard} style={{ animationDelay: `${i * 0.1}s` }}>
          <div className={classes.source}>{note.source}</div>
          <div className={classes.pitch}>{note.displayPitch}</div>
          <div className={classes.degree}>degree {note.scaleDegree}</div>
          <div className={classes.durationRow}>
            <span className={classes.durationSymbol}>{note.durationSymbol}</span>
            <span className={classes.duration}>{note.duration}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

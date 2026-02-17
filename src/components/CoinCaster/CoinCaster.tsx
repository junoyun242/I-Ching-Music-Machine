import { Group, UnstyledButton } from '@mantine/core';
import type { CastMode } from '../../logic/types';
import classes from './CoinCaster.module.css';

interface CoinCasterProps {
  onCast: () => void;
  onCastSeparateOne?: (target: 'melody' | 'rhythm' | 'chords') => void;
  isAnimating: boolean;
  mode: CastMode;
}

const SmallCastButton = ({ label, onClick, disabled }: { label: string; onClick: () => void; disabled: boolean }) => (
  <UnstyledButton className={classes.smallButton} onClick={onClick} disabled={disabled}>
    <span className={classes.smallLabel}>{label}</span>
  </UnstyledButton>
);

export const CoinCaster = ({ onCast, onCastSeparateOne, isAnimating, mode }: CoinCasterProps) => (
  <div className={classes.wrapper}>
    <UnstyledButton
      className={`${classes.button} ${isAnimating ? classes.animating : ''}`}
      onClick={onCast}
      disabled={isAnimating}
    >
      {isAnimating ? (
        <div className={classes.coins}>
          <span className={classes.coin}>☰</span>
          <span className={classes.coin} style={{ animationDelay: '0.1s' }}>☷</span>
          <span className={classes.coin} style={{ animationDelay: '0.2s' }}>☲</span>
        </div>
      ) : (
        <div className={classes.castText}>
          <span className={classes.castIcon}>⚊</span>
          <span>{mode === 'separate' ? 'ALL' : 'CAST'}</span>
        </div>
      )}
    </UnstyledButton>

    {mode === 'separate' && onCastSeparateOne && (
      <Group gap="xs" justify="center" mt="sm">
        <SmallCastButton label="MELODY" onClick={() => onCastSeparateOne('melody')} disabled={isAnimating} />
        <SmallCastButton label="RHYTHM" onClick={() => onCastSeparateOne('rhythm')} disabled={isAnimating} />
        <SmallCastButton label="CHORDS" onClick={() => onCastSeparateOne('chords')} disabled={isAnimating} />
      </Group>
    )}

    <div className={classes.subtext}>
      {isAnimating ? 'CONSULTING THE ORACLE...' : mode === 'separate' ? 'CAST ALL OR INDIVIDUALLY' : 'THROW THE COINS'}
    </div>
  </div>
);

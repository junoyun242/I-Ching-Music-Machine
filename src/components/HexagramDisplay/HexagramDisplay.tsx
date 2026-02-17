import type { HexagramPair } from '../../logic/types';
import classes from './HexagramDisplay.module.css';

interface HexagramPairDisplayProps {
  pair: HexagramPair;
  label?: string;
}

const HexagramLine = ({ binary, isMoving }: { binary: 0 | 1; isMoving: boolean }) => (
  <div className={`${classes.line} ${isMoving ? classes.movingLine : ''}`}>
    <div className={classes.lineContent}>
      {binary === 1 ? (
        <div className={classes.yangLine} />
      ) : (
        <div className={classes.yinLine}>
          <div className={classes.yinSegment} />
          <div className={classes.yinGap} />
          <div className={classes.yinSegment} />
        </div>
      )}
    </div>
    {isMoving && <span className={classes.movingDot}>●</span>}
  </div>
);

const SingleHexagram = ({ pair, isMain }: { pair: HexagramPair; isMain: boolean }) => {
  const hexagram = isMain ? pair.main : pair.transformed;
  const label = isMain ? 'MAIN' : 'TRANSFORMED';

  return (
    <div className={classes.hexagram}>
      <div className={classes.hexLabel}>{label}</div>
      <div className={classes.lines}>
        {[...hexagram.lines].reverse().map((line, i) => (
          <HexagramLine key={i} binary={line.binary} isMoving={line.isMoving} />
        ))}
      </div>
      <div className={classes.trigrams}>
        <div className={classes.trigramInfo}>
          <span className={classes.trigramSymbol}>{hexagram.upperTrigram.symbol}</span>
          <span className={classes.trigramName}>{hexagram.upperTrigram.name}</span>
        </div>
        <div className={classes.trigramDivider} />
        <div className={classes.trigramInfo}>
          <span className={classes.trigramSymbol}>{hexagram.lowerTrigram.symbol}</span>
          <span className={classes.trigramName}>{hexagram.lowerTrigram.name}</span>
        </div>
      </div>
    </div>
  );
};

export const HexagramPairDisplay = ({ pair, label }: HexagramPairDisplayProps) => (
  <div className={classes.pairWrapper}>
    {label && <div className={classes.pairLabel}>{label}</div>}
    <div className={classes.pairContent}>
      <SingleHexagram pair={pair} isMain={true} />
      <div className={classes.arrow}>→</div>
      <SingleHexagram pair={pair} isMain={false} />
    </div>
  </div>
);

interface HexagramDisplayProps {
  hexagrams: {
    combined?: HexagramPair;
    melody?: HexagramPair;
    rhythm?: HexagramPair;
    chords?: HexagramPair;
  };
  mode: 'combined' | 'separate';
}

export const HexagramDisplay = ({ hexagrams, mode }: HexagramDisplayProps) => (
  <div className={classes.wrapper}>
    {mode === 'combined' && hexagrams.combined && (
      <HexagramPairDisplay pair={hexagrams.combined} />
    )}
    {mode === 'separate' && (
      <>
        {hexagrams.melody && <HexagramPairDisplay pair={hexagrams.melody} label="MELODY HEXAGRAM" />}
        {hexagrams.rhythm && <HexagramPairDisplay pair={hexagrams.rhythm} label="RHYTHM HEXAGRAM" />}
        {hexagrams.chords && <HexagramPairDisplay pair={hexagrams.chords} label="CHORD HEXAGRAM" />}
      </>
    )}
  </div>
);

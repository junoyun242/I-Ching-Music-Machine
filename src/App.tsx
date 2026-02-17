import { useState } from 'react';
import { Group } from '@mantine/core';
import { useCasting } from './hooks/useCasting';
import { useAudio } from './hooks/useAudio';
import type { CastingResult } from './logic/types';
import { InputPanel } from './components/InputPanel/InputPanel';
import { CoinCaster } from './components/CoinCaster/CoinCaster';
import { HexagramDisplay } from './components/HexagramDisplay/HexagramDisplay';
import { MelodyDisplay } from './components/MelodyDisplay/MelodyDisplay';
import { ChordDisplay } from './components/ChordDisplay/ChordDisplay';
import { ManualInput } from './components/ManualInput/ManualInput';
import { SavePanel } from './components/SavePanel/SavePanel';
import { LogicPage } from './components/LogicPage/LogicPage';
import classes from './App.module.css';

const App = () => {
  const {
    tonic, setTonic, scale, setScale,
    result, setResult, isAnimating, mode, setMode,
    manualMode, setManualMode,
    cast, castSeparateOne, castManual,
  } = useCasting();

  const { playMelody, playChords, isPlayingMelody, isPlayingChords } = useAudio();
  const [page, setPage] = useState<'main' | 'logic'>('main');

  const handleLoadSave = (saved: CastingResult) => {
    setResult(saved);
    setMode(saved.mode);
  };

  const resultKey = result
    ? JSON.stringify(result.hexagrams)
    : '';

  if (page === 'logic') {
    return (
      <div className={classes.container}>
        <header className={classes.header}>
          <div className={classes.bolt}>⚡</div>
          <h1 className={classes.title}>I CHING MACHINE</h1>
          <p className={classes.subtitle}>STOCHASTIC COMPOSITION ENGINE</p>
        </header>
        <LogicPage onBack={() => setPage('main')} />
        <footer className={classes.footer}>
          OBLIQUE STRATEGIES FOR THE COSMIC MIND
        </footer>
      </div>
    );
  }

  return (
    <div className={classes.container}>
      <header className={classes.header}>
        <div className={classes.bolt}>⚡</div>
        <h1 className={classes.title}>I CHING MACHINE</h1>
        <p className={classes.subtitle}>STOCHASTIC COMPOSITION ENGINE</p>
      </header>

      <nav className={classes.nav}>
        <button className={classes.navBtn} onClick={() => setPage('logic')}>
          HOW IT WORKS
        </button>
      </nav>

      <InputPanel
        tonic={tonic}
        scale={scale}
        mode={mode}
        manualMode={manualMode}
        onTonicChange={setTonic}
        onScaleChange={setScale}
        onModeChange={setMode}
        onManualToggle={setManualMode}
      />

      {manualMode ? (
        <div className={classes.manualSection}>
          {mode === 'combined' ? (
            <ManualInput
              onGenerate={(lines) => castManual(lines)}
              label="MANUAL HEXAGRAM"
            />
          ) : (
            <Group gap="md" justify="center" wrap="wrap">
              <ManualInput
                onGenerate={(lines) => castManual(lines, 'melody')}
                label="MELODY"
              />
              <ManualInput
                onGenerate={(lines) => castManual(lines, 'rhythm')}
                label="RHYTHM"
              />
              <ManualInput
                onGenerate={(lines) => castManual(lines, 'chords')}
                label="CHORDS"
              />
            </Group>
          )}
        </div>
      ) : (
        <CoinCaster
          onCast={cast}
          onCastSeparateOne={castSeparateOne}
          isAnimating={isAnimating}
          mode={mode}
        />
      )}

      {result && !isAnimating && (
        <div className={classes.results} key={resultKey}>
          <HexagramDisplay
            hexagrams={result.hexagrams}
            mode={result.mode}
          />

          <div className={classes.divider} />

          <MelodyDisplay
            melody={result.melody}
            onPlay={() => playMelody(result.melody)}
            isPlaying={isPlayingMelody}
          />

          <div className={classes.divider} />

          <ChordDisplay
            chords={result.chords}
            onPlay={() => playChords(result.chords)}
            isPlaying={isPlayingChords}
          />
        </div>
      )}

      <SavePanel currentResult={result} onLoad={handleLoadSave} />

      <footer className={classes.footer}>
        OBLIQUE STRATEGIES FOR THE COSMIC MIND
      </footer>
    </div>
  );
};

export default App;

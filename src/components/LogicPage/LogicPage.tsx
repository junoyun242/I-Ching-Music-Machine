import { UnstyledButton } from '@mantine/core';
import classes from './LogicPage.module.css';

interface LogicPageProps {
  onBack: () => void;
}

export const LogicPage = ({ onBack }: LogicPageProps) => (
  <div className={classes.wrapper}>
    <UnstyledButton className={classes.backBtn} onClick={onBack}>
      ← BACK
    </UnstyledButton>

    <h2 className={classes.pageTitle}>HOW IT WORKS</h2>
    <p className={classes.pageSubtitle}>The logic behind the I Ching Machine</p>

    <section className={classes.section}>
      <h3 className={classes.heading}>Overview</h3>
      <div className={classes.flow}>
        <span>User Input (Key + Scale)</span>
        <span className={classes.arrow}>→</span>
        <span>Coin Casting</span>
        <span className={classes.arrow}>→</span>
        <span>6 Lines (爻)</span>
        <span className={classes.arrow}>→</span>
        <span>Main + Transformed Hexagram</span>
        <span className={classes.arrow}>→</span>
        <span>4 Trigrams</span>
        <span className={classes.arrow}>→</span>
        <span>Melody · Rhythm · Chords</span>
      </div>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Step 1 — Coin Toss → Lines</h3>
      <p className={classes.text}>
        Three coins are tossed. Heads = 3, Tails = 2. The sum determines the line type:
      </p>
      <table className={classes.table}>
        <thead>
          <tr><th>Sum</th><th>Line Type</th><th>Binary</th><th>Moving?</th></tr>
        </thead>
        <tbody>
          <tr><td>6</td><td>Old Yin (老陰)</td><td>0 (yin)</td><td>Yes</td></tr>
          <tr><td>7</td><td>Young Yang (少陽)</td><td>1 (yang)</td><td>No</td></tr>
          <tr><td>8</td><td>Young Yin (少陰)</td><td>0 (yin)</td><td>No</td></tr>
          <tr><td>9</td><td>Old Yang (老陽)</td><td>1 (yang)</td><td>Yes</td></tr>
        </tbody>
      </table>
      <p className={classes.text}>
        Lines with sums 6 or 9 are <em>moving lines</em> — they transform in the next step.
        This is repeated 6 times, stacking lines bottom to top.
      </p>
      <pre className={classes.diagram}>{`Line 6 (top)    ← lines[5]
Line 5          ← lines[4]
Line 4          ← lines[3]  ─── Upper Trigram
─────────────
Line 3          ← lines[2]
Line 2          ← lines[1]
Line 1 (bottom) ← lines[0]  ─── Lower Trigram`}</pre>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Step 2 — Trigrams (3 Lines → 8 Symbols)</h3>
      <p className={classes.text}>
        Each group of 3 lines forms a trigram. The binary pattern (bottom→top) maps to one of 8 trigrams:
      </p>
      <table className={classes.table}>
        <thead>
          <tr><th>Binary</th><th>Index</th><th>Name</th><th>Symbol</th></tr>
        </thead>
        <tbody>
          <tr><td>111</td><td>1</td><td>Qian (Heaven)</td><td>☰</td></tr>
          <tr><td>110</td><td>2</td><td>Dui (Lake)</td><td>☱</td></tr>
          <tr><td>101</td><td>3</td><td>Li (Fire)</td><td>☲</td></tr>
          <tr><td>100</td><td>4</td><td>Zhen (Thunder)</td><td>☳</td></tr>
          <tr><td>011</td><td>5</td><td>Xun (Wind)</td><td>☴</td></tr>
          <tr><td>010</td><td>6</td><td>Kan (Water)</td><td>☵</td></tr>
          <tr><td>001</td><td>7</td><td>Gen (Mountain)</td><td>☶</td></tr>
          <tr><td>000</td><td>8</td><td>Kun (Earth)</td><td>☷</td></tr>
        </tbody>
      </table>
      <p className={classes.text}>
        <strong>The trigram index = scale degree</strong>, directly mapping to musical pitch.
      </p>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Step 3 — Main → Transformed Hexagram</h3>
      <p className={classes.text}>
        Moving lines flip to create the transformed hexagram:
        moving yang (1) → yin (0), moving yin (0) → yang (1).
        Non-moving lines stay the same.
      </p>
      <pre className={classes.diagram}>{`Main:        1(mov) 0    1    0(mov) 1    1
Transformed: 0      0    1    1      1    1`}</pre>
      <p className={classes.text}>
        This gives us <strong>4 trigrams total</strong>: Main Upper, Main Lower, Transformed Upper, Transformed Lower — producing 4 notes and 4 chords.
      </p>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Step 4 — Melody (4 Notes)</h3>
      <p className={classes.text}>
        Each trigram produces one note. Trigram index → scale degree → pitch name.
      </p>
      <pre className={classes.diagram}>{`Example in C Major:
  Qian (1) → C    Dui (2) → D    Li (3) → E     Zhen (4) → F
  Xun  (5) → G    Kan (6) → A    Gen (7) → B    Kun  (8) → C'`}</pre>

      <h4 className={classes.subheading}>Rhythm</h4>
      <p className={classes.text}>Trigram index also determines note duration:</p>
      <table className={classes.table}>
        <thead>
          <tr><th>Index</th><th>Duration</th><th>Symbol</th></tr>
        </thead>
        <tbody>
          <tr><td>1 (Qian)</td><td>Whole</td><td>𝅝</td></tr>
          <tr><td>2 (Dui)</td><td>Half</td><td>𝅗𝅥</td></tr>
          <tr><td>3 (Li)</td><td>Dotted Quarter</td><td>♩.</td></tr>
          <tr><td>4 (Zhen)</td><td>Quarter</td><td>♩</td></tr>
          <tr><td>5 (Xun)</td><td>Eighth</td><td>♪</td></tr>
          <tr><td>6 (Kan)</td><td>Sixteenth</td><td>♬</td></tr>
          <tr><td>7 (Gen)</td><td>Quarter + Rest</td><td>♩𝄾</td></tr>
          <tr><td>8 (Kun)</td><td>Thirty-second</td><td>𝅘𝅥𝅯</td></tr>
        </tbody>
      </table>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Step 5 — Chords (4 Chords)</h3>
      <p className={classes.text}>
        Each trigram also generates a chord. The root note is determined the same way as melody pitch.
        Three independent properties shape each chord:
      </p>

      <h4 className={classes.subheading}>(A) Extension — Own Trigram Moving Count</h4>
      <table className={classes.table}>
        <thead>
          <tr><th>Moving Lines</th><th>Chord Type</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>Triad</td></tr>
          <tr><td>1</td><td>7th</td></tr>
          <tr><td>2</td><td>9th</td></tr>
          <tr><td>3</td><td>13th</td></tr>
        </tbody>
      </table>
      <p className={classes.text}>
        Transformed hexagram chords inherit the moving count from their corresponding main hexagram trigram.
      </p>

      <h4 className={classes.subheading}>(B) Quality — Diatonic by Default, Override When All 3 Moving</h4>
      <p className={classes.text}>
        By default, chords follow diatonic quality (e.g. in C Major: C=Maj, Dm, Em, F=Maj, G=Maj, Am, Bm).
      </p>
      <p className={classes.text}>
        <strong>Override:</strong> When all 3 lines in the <em>own</em> trigram are moving, quality is determined by yang count instead:
        2–3 yang → Major, 0–1 yang → Minor.
      </p>

      <h4 className={classes.subheading}>(C) Accidental — Opposite Trigram All 3 Moving</h4>
      <p className={classes.text}>
        When all 3 lines of the <em>opposite</em> trigram (upper ↔ lower) are moving:
      </p>
      <table className={classes.table}>
        <thead>
          <tr><th>Opposite Yang Count</th><th>Result</th></tr>
        </thead>
        <tbody>
          <tr><td>2–3 (majority yang)</td><td># (sharp)</td></tr>
          <tr><td>0–1 (majority yin)</td><td>b (flat)</td></tr>
        </tbody>
      </table>
      <p className={classes.text}>
        This applies to both melody pitch and chord root.
      </p>

      <h4 className={classes.subheading}>Independence</h4>
      <table className={classes.table}>
        <thead>
          <tr><th>Property</th><th>Determined By</th><th>Condition</th></tr>
        </thead>
        <tbody>
          <tr><td>Extension</td><td>Own trigram</td><td>Moving count (0–3)</td></tr>
          <tr><td>Quality</td><td>Own trigram</td><td>All 3 moving → yang-based</td></tr>
          <tr><td>Accidental</td><td>Opposite trigram</td><td>All 3 moving → #/b</td></tr>
        </tbody>
      </table>
      <p className={classes.text}>
        Since Quality and Accidental look at <em>different</em> trigrams, they are fully independent — both can trigger simultaneously (~1/64 chance).
      </p>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Modes</h3>
      <h4 className={classes.subheading}>Combined Mode</h4>
      <p className={classes.text}>
        One hexagram cast determines melody, rhythm, and chords together. Each trigram defines both pitch+duration and chord root simultaneously.
      </p>
      <h4 className={classes.subheading}>Separate Mode</h4>
      <p className={classes.text}>
        Three independent hexagrams are cast — one each for melody (pitch), rhythm (duration), and chords.
        Each can be cast individually or all at once.
      </p>
    </section>

    <section className={classes.section}>
      <h3 className={classes.heading}>Example Walkthrough</h3>
      <pre className={classes.diagram}>{`Key: C Major | Coins: [9, 7, 8, 6, 7, 9]

Lines:  [yang·mov, yang, yin, yin·mov, yang, yang·mov]
Binary: [1,        1,    0,   0,       1,    1       ]

Main Hexagram:
  Upper: 0,1,1 → Xun (Wind, index 5)
  Lower: 1,1,0 → Dui (Lake, index 2)
  Moving lines: 3 total

Transformed Hexagram (flip moving):
  Upper: 1,0,0 → Zhen (Thunder, index 4)
  Lower: 0,0,1 → Gen (Mountain, index 7)

Melody:
  1. Main Upper  (Xun/5) → G, Eighth    ♪
  2. Main Lower  (Dui/2) → D, Half      𝅗𝅥
  3. Trans Upper (Zhen/4) → F, Quarter   ♩
  4. Trans Lower (Gen/7)  → B, Qtr+Rest ♩𝄾

Chords (all trigrams have moving count from main):
  1. Gmin9   2. Dmaj9   3. Fmin   4. Bmin`}</pre>
    </section>
  </div>
);

'use client';

import SplitFlapText from '@/components/reactbits/SplitFlapText';

/** Табло на заправке: цены перекидываются по буквам. Для скринридера — обычный список. */
export default function Board({ words, glyphs }: { words: string[]; glyphs: string }) {
  return (
    <div>
      <ul className="sr-only">{words.map((w) => <li key={w}>{w}</li>)}</ul>
      <div aria-hidden="true">
        <SplitFlapText words={words} charset={glyphs} padTo={14} tileColor="#35264f" textColor="#ffd43b" fontSize="clamp(22px, 2.3vw, 32px)" gap={3} tileRadius={5} cycleDelay={3200} flipsPerChar={6} />
      </div>
    </div>
  );
}

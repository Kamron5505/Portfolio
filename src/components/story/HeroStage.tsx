'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { WorldName } from '@/components/world/worlds';
import { useStage } from '@/components/world/useStage';
import type { Story } from '@/lib/story';

const DriveCanvas = dynamic(() => import('@/components/world/DriveCanvas'), { ssr: false });

const WORLDS: WorldName[] = ['city', 'gas', 'desert', 'roof'];
const DRY: WorldName[] = ['desert', 'roof'];
const WIDE: [number, number] = [0.2, 0.1];
const TALL: [number, number] = [0, -0.06];

/** Реплики героев: слова загораются по одному, как субтитры в роликах. */
function Talk({ lines }: { lines: string[] }) {
  const [step, setStep] = useState({ line: 0, word: 0 });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      // Две пустые доли после последнего слова — пауза между репликами.
      setStep((s) => (s.word < lines[s.line].split(' ').length + 1 ? { ...s, word: s.word + 1 } : { line: (s.line + 1) % lines.length, word: 0 }));
    }, 430);
    return () => window.clearInterval(id);
  }, [lines]);
  return (
    <p aria-hidden="true" className="subtitle whitespace-nowrap text-center">
      {lines[step.line].split(' ').map((w, i) => (
        <span key={i} className={i === step.word ? (step.line % 2 ? 'live live-blue' : 'live') : ''}>{w}</span>
      ))}
    </p>
  );
}

export default function HeroStage({ hero, children }: { hero: Story['hero']; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { visible, live, tier } = useStage(root);
  const [world, setWorld] = useState(0);
  const [ready, setReady] = useState<number | null>(null);
  const [typed, setTyped] = useState(hero.worlds[0].prompt);
  const [tall, setTall] = useState(false);
  const typing = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setTall(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      window.clearInterval(typing.current);
    };
  }, []);

  const go = (i: number) => {
    if (i === world) return;
    setWorld(i);
    setReady(null);
    window.clearInterval(typing.current);
    const text = hero.worlds[i].prompt;
    if (!live) return setTyped(text);
    let n = 0;
    typing.current = window.setInterval(() => {
      setTyped(text.slice(0, ++n));
      if (n >= text.length) window.clearInterval(typing.current);
    }, 24);
  };

  const name = WORLDS[world];

  return (
    <div ref={root} className="relative isolate overflow-hidden bg-[#1a0d22] lg:min-h-[max(740px,100svh)]">
      <div className="absolute inset-x-0 top-0 h-[600px] lg:h-full">
        <Image key={name} src={`/world/${name}.webp`} alt="" fill priority={world === 0} sizes="100vw" className="object-cover object-[70%_50%] max-lg:object-center" />
        {live && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready === world ? 'opacity-100' : 'opacity-0'}`}>
            <DriveCanvas world={name} tier={tier} active={visible} shift={tall ? TALL : WIDE} onReady={() => setReady(world)} />
          </div>
        )}
        <div className="hero-shade pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-[84px] -translate-x-1/2 text-[20px] lg:left-[70%] lg:top-[13%] lg:text-[clamp(22px,2.1vw,32px)]">
          <Talk lines={hero.talk} />
        </div>
        <div className="car pointer-events-none absolute left-1/2 top-[150px] w-[min(400px,96vw)] -translate-x-1/2 lg:left-[70%] lg:top-auto lg:bottom-[-3%] lg:w-[min(48vw,80svh,760px)]">
          <Image key={DRY.includes(name) ? 'day' : 'night'} src={DRY.includes(name) ? '/world/car-day.webp' : '/world/car-night.webp'} alt={hero.carAlt} width={900} height={900} priority sizes="(max-width: 1023px) 400px, 760px" className="car-ride h-auto w-full" />
        </div>
      </div>

      <div className="wrap relative flex flex-col justify-center gap-6 pb-14 pt-[566px] lg:min-h-[max(740px,100svh)] lg:pb-10 lg:pt-20">
        {children}
        <div className="paper mt-1 w-full max-w-[540px] rounded-[20px] border-[3px] border-[#14101c] p-4">
          <p aria-live="polite" className="min-h-[1.6em] font-semibold text-ink">{typed}</p>
          <div role="group" aria-label={hero.worldsLabel} className="mt-2.5 flex flex-wrap gap-2">
            {hero.worlds.map((w, i) => (
              <button key={w.name} type="button" aria-pressed={i === world} onClick={() => go(i)} className="pick">
                {w.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

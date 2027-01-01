'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { useStage } from '@/components/world/useStage';
import type { Billboard } from '@/components/world/worlds';

gsap.registerPlugin(ScrollTrigger);

const DriveCanvas = dynamic(() => import('@/components/world/DriveCanvas'), { ssr: false });
const SHIFT: [number, number] = [0, 0.13];

export type RoadStop = { name: string; href: string; cover: string; description: string };

// Билборды стоят через 24 м; камера пятится и останавливается в 16 м от каждого.
const GAP = 24;
const STOP = 4;

export default function RoadStage({ stops, open, hint, heading }: { stops: RoadStop[]; open: string; hint: string; heading: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { tier, near, visible, live } = useStage(root);
  const last = (stops.length - 1) * GAP + STOP;
  const position = useRef(last);
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(0);
  const boards = useMemo<Billboard[]>(() => stops.map((s, index) => ({ image: s.cover, index })), [stops]);

  useEffect(() => {
    if (!live || !root.current) return;
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        position.current = (1 - self.progress) * last;
        const slot = Math.round((position.current - STOP) / GAP + 0.2);
        setCurrent(Math.min(stops.length - 1, Math.max(0, stops.length - 1 - slot)));
      },
    });
    // Секция стала выше после определения устройства: остальные триггеры сдвинулись.
    ScrollTrigger.refresh();
    return () => st.kill();
  }, [live, last, stops.length]);

  const stop = stops[current];

  return (
    <div ref={root} className="relative" style={live ? { height: `${100 + stops.length * 55}svh` } : undefined}>
      <div className={`overflow-hidden ${live ? 'sticky top-0 h-svh' : 'relative h-[min(60vw,860px)] min-h-[520px]'}`}>
        <Image src="/world/road.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_62%]" />
        {live && near && (
          <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <DriveCanvas
              world="desert"
              tier={tier}
              active={visible}
              shift={SHIFT}
              position={position}
              boards={boards}
              onBoard={(i) => window.open(stops[i].href, '_blank', 'noopener,noreferrer')}
              onReady={() => setReady(true)}
            />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 top-[88px] px-5 text-center lg:top-[96px]">{heading}</div>
        <div className="car pointer-events-none absolute bottom-[150px] left-1/2 w-[min(46vw,25svh,240px)] -translate-x-1/2 sm:bottom-[112px] sm:w-[min(26vw,34svh,340px)]">
          <Image src="/world/car-day.webp" alt="" width={900} height={900} sizes="340px" className={`h-auto w-full ${live ? 'car-ride' : ''}`} />
        </div>
        {live && (
          <div className="absolute inset-x-4 bottom-4 sm:bottom-6">
            <div className="paper mx-auto flex max-w-[720px] flex-col gap-3 rounded-[20px] border-[3px] border-[#14101c] p-4 pr-16 sm:flex-row sm:pr-4 sm:items-center sm:gap-5">
              <div className="min-w-0 flex-1">
                <p className="display-type text-xl leading-tight text-ink">{stop.name}</p>
                <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted sm:line-clamp-1">{current === 0 ? hint : stop.description}</p>
              </div>
              <a href={stop.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm shrink-0 self-start sm:self-auto">
                {open} <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

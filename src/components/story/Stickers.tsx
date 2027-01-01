'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useStage } from '@/components/world/useStage';

const StickerPeel = dynamic(() => import('@/components/reactbits/StickerPeel'), { ssr: false });

const STICKERS = [
  // Координаты — смещение от центра блока.
  { src: '/world/sticker-claude.svg', x: -85, y: -125, rotate: -10 },
  { src: '/world/sticker-telegram.svg', x: 85, y: 5, rotate: 8 },
  { src: '/world/sticker-react.svg', x: -70, y: 125, rotate: 6 },
];

/** Наклейки можно отклеивать и таскать мышью. Украшение: те же названия есть в списке рядом. */
export default function Stickers() {
  const root = useRef<HTMLDivElement>(null);
  const { tier, near } = useStage(root);
  return (
    <div ref={root} aria-hidden="true" className="relative hidden h-[440px] w-[380px] xl:block">
      {tier === 'high' && near && STICKERS.map((s) => (
        <StickerPeel key={s.src} imageSrc={s.src} width={165} rotate={s.rotate} initialPosition={{ x: s.x, y: s.y }} />
      ))}
    </div>
  );
}

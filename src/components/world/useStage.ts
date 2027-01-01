'use client';

import { useEffect, useState, type RefObject } from 'react';
import { detectQualityTier, type QualityTier } from '@/lib/device-tier';

/** Класс устройства и видимость секции: вне экрана и в фоне сцена стоит на паузе. */
export function useStage(ref: RefObject<HTMLElement | null>) {
  const [tier, setTier] = useState<QualityTier>('off');
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTier(detectQualityTier());
    const el = ref.current;
    if (!el) return;
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    const early = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '900px' });
    io.observe(el);
    early.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      early.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [ref]);

  return { tier, near, visible, live: tier !== 'off' };
}

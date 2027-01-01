import Image from 'next/image';
import type { ReactNode } from 'react';

// Сцена из ролика на половину экрана, текст — на второй. На телефоне сцена сверху.
export default function Scene({ id, image, alt, side = 'left', focus = '50% 62%', className = 'bg-[#150d0a]', children }: {
  id: string;
  image: string;
  alt: string;
  side?: 'left' | 'right';
  focus?: string;
  className?: string;
  children: ReactNode;
}) {
  const right = side === 'right';
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <div className={`scene-pic relative h-[460px] lg:absolute lg:inset-y-0 lg:h-auto lg:w-[52%] ${right ? 'scene-pic-right lg:right-0' : 'lg:left-0'}`}>
        <Image src={image} alt={alt} fill sizes="(max-width: 1023px) 100vw, 52vw" className="object-cover" style={{ objectPosition: focus }} />
      </div>
      <div className="wrap relative grid grid-cols-1 items-center pb-16 lg:min-h-[760px] lg:grid-cols-2 lg:gap-18 lg:py-24">
        <div className={`grid gap-6 text-[17px] leading-relaxed sm:text-lg ${right ? '' : 'lg:col-start-2'}`}>{children}</div>
      </div>
    </section>
  );
}

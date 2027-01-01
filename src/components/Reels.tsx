import Image from 'next/image';
import { FaInstagram, FaPlay } from 'react-icons/fa6';
import type { SocialItem } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { getReels } from '@/lib/reels';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import Marked from './story/Marked';

export default async function Reels({ story, socials, locale }: { story: Story; socials: SocialItem[]; locale: Locale }) {
  const instagram = socials.find((s) => s.icon === 'instagram');
  const reels = await getReels();
  if (!instagram || reels.length === 0) return null;
  const few = reels.length < 4;
  return (
    <section id="reels" className="bg-accent-2 py-20 lg:py-24">
      <div className={`wrap grid grid-cols-1 gap-10 ${few ? 'items-center lg:grid-cols-[1fr_1.1fr]' : ''}`}>
        <Reveal className={few ? 'grid justify-items-start gap-7' : 'flex flex-wrap items-end justify-between gap-6'}>
          <h2 className="section-title"><Marked text={story.reels.title} /></h2>
          <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <FaInstagram size={24} aria-hidden="true" /> {instagram.handle}
          </a>
        </Reveal>
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:gap-5 sm:px-0">
          {reels.map((r) => (
            <li key={r.image} className="w-[62vw] max-w-[270px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:flex-1 sm:basis-[200px]">
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="relative block overflow-hidden rounded-[20px] border-4 border-night">
                  <Image src={r.image} alt="" width={480} height={853} sizes="(max-width: 640px) 62vw, 290px" className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                  <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-[#fffaf0] text-night">
                    <FaPlay size={16} aria-hidden="true" className="ml-0.5" />
                  </span>
                </span>
                <span className="mt-3 block font-semibold leading-snug">{r.title[locale]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

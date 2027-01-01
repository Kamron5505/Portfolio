import type { IconType } from 'react-icons';
import { FaGlobe, FaRobot, FaTelegram } from 'react-icons/fa6';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import Marked from './story/Marked';
import Scene from './story/Scene';

const ICONS: IconType[] = [FaRobot, FaTelegram, FaGlobe];

export default function Services({ story }: { story: Story }) {
  return (
    <Scene id="services" image="/world/robot.webp" alt={story.services.alt} side="right" focus="50% 66%">
      <Reveal><h2 className="section-title"><Marked text={story.services.title} /></h2></Reveal>
      <ul className="divide-y-2 divide-line border-y-2 border-line">
        {story.services.items.map((s, i) => {
          const Icon = ICONS[i];
          return (
            <Reveal as="li" key={s.title} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 py-5 sm:grid-cols-[auto_1fr_auto]">
              <Icon size={30} aria-hidden="true" className="row-span-3 mt-1 text-accent sm:row-span-2" />
              <h3 className="display-type text-xl sm:text-2xl">{s.title}</h3>
              <p className="display-type text-xl text-accent sm:text-2xl">{s.price}</p>
              <p className="text-base text-muted sm:col-span-2 sm:col-start-2">{s.text}</p>
            </Reveal>
          );
        })}
      </ul>
    </Scene>
  );
}

import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import type { ProjectItem } from '@/lib/content';
import type { Story } from '@/lib/story';
import Marked from './story/Marked';
import RoadStage from './story/RoadStage';

// Шесть проектов стоят билбордами, полный список под дорогой — обычный HTML:
// он работает без 3D, с клавиатуры и виден поисковикам.
const ON_ROAD = 6;

export default function Projects({ story, projects }: { story: Story; projects: ProjectItem[] }) {
  const stops = projects.filter((p) => p.cover).slice(0, ON_ROAD).map((p) => ({ name: p.name, href: p.href, cover: p.cover!, description: p.description }));
  return (
    <section id="projects" className="bg-[#2b1a14]">
      <RoadStage
        stops={stops}
        open={story.projects.open}
        hint={story.projects.hint}
        heading={<h2 className="section-title outlined"><Marked text={story.projects.title} /></h2>}
      />
      <div className="wrap py-16 lg:py-20">
        <h3 className="display-type text-2xl sm:text-3xl">{story.projects.more}</h3>
        <ul className="mt-6 grid gap-x-14 lg:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="border-b-2 border-line">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[104px_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[132px_1fr_auto] sm:gap-5">
                {p.cover && <Image src={p.cover} alt="" width={264} height={165} className="aspect-[16/10] w-full rounded-[10px] border-[3px] border-accent-2 object-cover" />}
                <span className="min-w-0">
                  <span className="display-type block text-lg leading-tight transition-colors group-hover:text-accent sm:text-xl">{p.name}</span>
                  <span className="mt-1 line-clamp-2 block text-[15px] leading-snug text-muted">{p.description}</span>
                </span>
                <FiArrowUpRight size={22} aria-hidden="true" className="text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from 'next/image';
import type { IconType } from 'react-icons';
import { RiOpenaiFill } from 'react-icons/ri';
import {
  SiClaude,
  SiDeepseek,
  SiGooglegemini,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTelegram,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import HermesIcon from './HermesIcon';
import type { SkillGroupItem } from '@/lib/content';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import Marked from './story/Marked';
import Stickers from './story/Stickers';

// Фирменные знаки из Simple Icons и Remix Icon с официальными цветами.
const ITEM_ICONS: Record<string, [IconType, string]> = {
  Claude: [SiClaude, '#d97757'],
  'Claude Code': [SiClaude, '#d97757'],
  'OpenAI Codex': [RiOpenaiFill, '#14101c'],
  GPT: [RiOpenaiFill, '#14101c'],
  Gemini: [SiGooglegemini, '#5b6ee1'],
  DeepSeek: [SiDeepseek, '#4d6bfe'],
  Ollama: [SiOllama, '#14101c'],
  'Hermes Agent': [HermesIcon as IconType, '#6b4fd0'],
  'Telegram Bot API': [SiTelegram, '#1c93d1'],
  'Node.js': [SiNodedotjs, '#3f8a35'],
  Python: [SiPython, '#3776ab'],
  PostgreSQL: [SiPostgresql, '#4169e1'],
  React: [SiReact, '#0c8fb5'],
  'Next.js': [SiNextdotjs, '#14101c'],
  TypeScript: [SiTypescript, '#3178c6'],
  'Tailwind CSS': [SiTailwindcss, '#0891b2'],
  Vercel: [SiVercel, '#14101c'],
};

export default function Skills({ story, skills }: { story: Story; skills: SkillGroupItem[] }) {
  return (
    <section id="skills" className="relative isolate overflow-hidden py-20 lg:py-28">
      <Image src="/world/roof.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_40%]" />
      <div className="absolute inset-0 -z-10 bg-[#2a1030]/70" />
      <div className="wrap grid grid-cols-1 items-center gap-10 xl:grid-cols-[1fr_380px]">
        <div>
          <Reveal><h2 className="section-title"><Marked text={story.skills.title} tone="blue" /></h2></Reveal>
          <div className="mt-10 grid gap-8">
            {skills.map((group) => (
              <Reveal key={group.id}>
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const [Icon, color] = ITEM_ICONS[item] ?? [];
                    return (
                      <li key={item} className="inline-flex min-h-12 items-center gap-2.5 rounded-[14px] border-[3px] border-night bg-[#fffaf0] px-3.5 font-semibold text-night">
                        {Icon && <Icon size={24} color={color} aria-hidden="true" />}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <Stickers />
      </div>
    </section>
  );
}

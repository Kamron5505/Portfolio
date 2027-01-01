import { FaTelegram } from 'react-icons/fa6';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import Marked from './story/Marked';
import Scene from './story/Scene';

export default function ChatDemo({ story }: { story: Story }) {
  const { chat } = story;
  return (
    <Scene id="agent" image="/world/chat.webp" alt={chat.alt} focus="50% 55%">
      <Reveal><h2 className="section-title"><Marked text={chat.title} /></h2></Reveal>
      <Reveal className="paper grid max-w-[480px] gap-2.5 rounded-[26px] border-[3px] border-[#14101c] bg-[#e3eef7]! p-4 text-base leading-snug">
        {chat.lines.map((line, i) => (
          <p key={line} className={`max-w-[86%] rounded-2xl px-4 py-2.5 ${i % 2 ? 'justify-self-start bg-white' : 'justify-self-end bg-[#ffd99c]'}`}>{line}</p>
        ))}
        <p className="flex items-center gap-3 rounded-2xl bg-[#14713f] px-4 py-3 font-semibold text-white">
          <FaTelegram size={24} aria-hidden="true" className="shrink-0" /> {chat.done}
        </p>
        <p className="px-1 text-sm text-muted">{chat.note}</p>
      </Reveal>
    </Scene>
  );
}

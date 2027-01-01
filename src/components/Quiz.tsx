import Image from 'next/image';
import type { UiText } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import type { Story } from '@/lib/story';
import QuizCard from './QuizCard';
import Reveal from './Reveal';
import Board from './story/Board';
import Marked from './story/Marked';

// Ночная заправка: слева квиз-агент, справа табло с ценами.
export default function Quiz({ ui, locale, story }: { ui: UiText; locale: Locale; story: Story }) {
  return (
    <section id="quiz" className="relative isolate overflow-hidden py-20 lg:py-28">
      <Image src="/world/quiz.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-[30%_50%]" />
      <div className="absolute inset-0 -z-10 bg-[#150a2a]/55" />
      <div className="wrap grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:gap-14">
        <Reveal className="xl:col-start-2 xl:row-start-1">
          <h2 className="section-title"><Marked text={story.quiz.title} /></h2>
          <p className="mt-5 max-w-xl text-lg text-ink">{ui.quiz.title}</p>
          <div className="mt-8 w-fit max-w-full rounded-2xl border-[3px] border-night bg-[#0d0818] p-3 sm:p-4"><Board words={story.quiz.board} glyphs={story.glyphs} /></div>
        </Reveal>
        <Reveal className="xl:col-start-1 xl:row-start-1">
          <QuizCard text={ui.quiz} locale={locale} contactHref="#contact" />
        </Reveal>
      </div>
    </section>
  );
}

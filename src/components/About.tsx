import type { UiText } from '@/lib/content';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import Marked from './story/Marked';
import Scene from './story/Scene';

export default function About({ ui, story }: { ui: UiText; story: Story }) {
  return (
    <Scene id="about" image="/world/me.webp" alt={story.about.alt}>
      <Reveal><h2 className="section-title"><Marked text={story.about.title} tone="blue" /></h2></Reveal>
      <Reveal className="grid gap-4 text-muted">
        {/* Второй абзац повторяет заголовок, поэтому здесь его нет. */}
        {ui.about.paragraphs.filter((_, i) => i !== 1).map((p) => <p key={p}>{p}</p>)}
      </Reveal>
    </Scene>
  );
}

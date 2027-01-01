import type { SiteInfo, SocialItem, UiText } from '@/lib/content';
import type { Story } from '@/lib/story';
import SocialLinks from './SocialLinks';
import HeroStage from './story/HeroStage';
import Marked from './story/Marked';
import SocialIcon from './SocialIcon';

export default function Hero({ site, ui, socials, story }: { site: SiteInfo; ui: UiText; socials: SocialItem[]; story: Story }) {
  const telegram = socials.find((s) => s.icon === 'telegram');
  return (
    <section id="top" aria-label={site.name}>
      <HeroStage hero={story.hero}>
        <h1 className="display-type max-w-[10.5em] text-[clamp(2.1rem,4.4vw,4rem)] leading-[1.1] text-ink">
          <span className="sr-only">{site.name}. </span>
          <Marked text={story.hero.title} />
        </h1>
        <p className="max-w-[30em] text-lg text-ink">{story.hero.lead}</p>
        <div className="flex flex-wrap gap-3">
          <a href={telegram?.url ?? '#contact'} target="_blank" rel="noopener noreferrer" className="btn">
            <SocialIcon name="telegram" size={21} /> {ui.contact.writeTelegram}
          </a>
          <a href="#projects" className="btn btn-light">{ui.hero.viewWork}</a>
        </div>
        <SocialLinks socials={socials} />
      </HeroStage>
    </section>
  );
}

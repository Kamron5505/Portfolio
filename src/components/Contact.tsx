import { FiDownload, FiMail } from 'react-icons/fi';
import type { SiteInfo, SocialItem, UiText } from '@/lib/content';
import type { Story } from '@/lib/story';
import Reveal from './Reveal';
import SocialIcon from './SocialIcon';
import SocialLinks from './SocialLinks';
import Marked from './story/Marked';
import Scene from './story/Scene';

export default function Contact({ site, ui, socials, story }: { site: SiteInfo; ui: UiText; socials: SocialItem[]; story: Story }) {
  const telegram = socials.find((s) => s.icon === 'telegram');
  return (
    <Scene id="contact" image="/world/snow.webp" alt={story.contact.alt} side="right" focus="50% 68%" className="bg-[#0c2c86]">
      <Reveal><h2 className="section-title"><Marked text={story.contact.title} /></h2></Reveal>
      <Reveal className="grid gap-3 text-ink">
        <p>{story.contact.lead}</p>
        <p>{ui.contact.blurb}</p>
      </Reveal>
      <Reveal className="flex flex-wrap gap-3">
        {telegram && (
          <a href={telegram.url} target="_blank" rel="noopener noreferrer" className="btn">
            <SocialIcon name="telegram" size={21} /> {ui.contact.writeTelegram}
          </a>
        )}
        {site.cv && (
          <a href={site.cv} download className="btn btn-light">
            <FiDownload size={19} aria-hidden="true" /> {ui.contact.downloadCv}
          </a>
        )}
      </Reveal>
      <Reveal className="grid gap-5">
        <SocialLinks socials={socials} labels />
        <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 justify-self-start py-2 font-semibold underline underline-offset-4 hover:text-accent">
          <FiMail size={20} aria-hidden="true" /> {site.email}
        </a>
      </Reveal>
    </Scene>
  );
}

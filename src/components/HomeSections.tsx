import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import ChatDemo from '@/components/ChatDemo';
import Reels from '@/components/Reels';
import Quiz from '@/components/Quiz';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getContent } from '@/lib/content';
import { getFaq } from '@/lib/faq';
import type { Locale } from '@/lib/i18n';
import { getStory } from '@/lib/story';
import { buildHomeSchemas } from '@/lib/schema';

const ORDER = ['#about', '#services', '#projects', '#skills', '#quiz', '#contact'];

// Контент читается из базы ровно один раз за рендер страницы и передаётся
// секциям пропсами — так секции остаются презентационными, а запрос не
// дублируется в каждой из них.
export default async function HomeSections({ locale }: { locale: Locale }) {
  const { site, ui, socials, projects, skills } = await getContent(locale);
  const story = getStory(locale);
  // Меню идёт в том же порядке, что и секции на странице.
  const nav = ORDER.map((href) => ui.nav.find((n) => n.href === href)).filter((n) => n !== undefined);

  return (
    <>
      <Navbar locale={locale} nav={nav} cta={ui.hero.getInTouch} install={ui.install} />
      <main id="main">
        {buildHomeSchemas(site, ui, locale).map((schema, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
        <Hero site={site} ui={ui} socials={socials} story={story} />
        <About ui={ui} story={story} />
        <Services story={story} />
        <Projects story={story} projects={projects} />
        <ChatDemo story={story} />
        <Reels story={story} socials={socials} locale={locale} />
        <Skills story={story} skills={skills} />
        <Quiz ui={ui} locale={locale} story={story} />
        <Faq faq={getFaq(locale)} />
        <Contact site={site} ui={ui} socials={socials} story={story} />
      </main>
      <Footer site={site} ui={ui} locale={locale} />
    </>
  );
}

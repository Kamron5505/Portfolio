import { FiArrowUpRight, FiMail, FiSend } from 'react-icons/fi';
import { getAnswerPages, pageLinks, PAGE_WORK, pagePath, type PageSlug } from '@/lib/answer-pages';
import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { buildPageSchemas } from '@/lib/schema';
import Faq from './Faq';
import Footer from './Footer';
import Navbar from './Navbar';
import Slide from './Slide';

const heading = 'display-type text-2xl leading-tight text-ink sm:text-3xl';
const button =
  'inline-flex items-center gap-2 rounded-full border border-accent/60 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors';
const primary = `${button} bg-accent text-bg hover:bg-ink`;
const secondary = `${button} text-accent hover:bg-accent hover:text-bg`;
const textLink = 'text-accent underline underline-offset-4 hover:text-ink';

export default async function AnswerPageView({ locale, slug }: { locale: Locale; slug: PageSlug }) {
  const { site, ui, socials, projects } = await getContent(locale);
  const text = getAnswerPages(locale);
  const page = text.pages[slug];
  const work = PAGE_WORK[slug];
  const home = locale === 'en' ? '/' : `/${locale}`;
  const nav = ui.nav.map((n) => ({ ...n, href: `${home}${n.href}` }));
  const telegram = socials.find((s) => s.icon === 'telegram')!;

  const contacts = (
    <div className="flex flex-wrap gap-3">
      <a href={telegram.url} target="_blank" rel="noopener noreferrer" className={primary}>
        <FiSend aria-hidden="true" /> {text.telegram}
      </a>
      <a href={`mailto:${site.email}`} className={secondary}>
        <FiMail aria-hidden="true" /> {text.email}
      </a>
      <a href={`${home}#quiz`} className={secondary}>
        {text.quiz}
      </a>
    </div>
  );

  return (
    <>
      <Navbar locale={locale} nav={nav} cta={ui.hero.getInTouch} install={ui.install} path={`/${slug}`} />
      <main id="main">
        {buildPageSchemas(site, locale, slug).map((schema, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}

        <div id="top">
          <Slide id="answer" variant="cover">
            <div className="max-w-3xl pb-16 pt-24 sm:pb-20 sm:pt-32">
              <nav aria-label={text.breadcrumbLabel} className="text-xs text-muted">
                <a href={home} className={textLink}>
                  {text.home}
                </a>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
                <span aria-current="page">{page.label}</span>
              </nav>
              <h1 className="section-title mt-6 text-balance break-words">{page.h1}</h1>
              <p className="mt-6 text-base leading-relaxed text-ink sm:text-lg">{page.lead}</p>
              <div className="mt-8">{contacts}</div>
            </div>
          </Slide>
        </div>

        <Slide id="details" variant="left">
          <div className="max-w-3xl space-y-12 py-16 sm:py-20">
            {page.blocks.map((block) => (
              <div key={block.q}>
                <h2 className={heading}>{block.q}</h2>
                {block.p.map((p) => (
                  <p key={p} className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {p}
                  </p>
                ))}
                {block.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-base">
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {block.links && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-base">
                    {block.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} className={textLink}>
                          {link.label}
                        </a>
                        : {link.note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Slide>

        <Slide id="work">
          <div className="py-16 sm:py-20">
            <h2 className={heading}>{page.work.title}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{page.work.note}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {work.projects.map((name) => {
                const project = projects.find((p) => p.name === name)!;
                return (
                  <li key={name} className="card p-5 hover:border-accent/50">
                    <h3 className="display-type text-xl text-ink">
                      <a href={project.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-accent">
                        {project.name} <FiArrowUpRight aria-hidden="true" className="text-accent" />
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                    <p className="mt-3 text-xs text-muted">{project.meta}</p>
                  </li>
                );
              })}
            </ul>
            <h2 className={`${heading} mt-12`}>{page.toolsTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {work.tools.map((tool) => (
                <li key={tool} className="chip">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </Slide>

        <Faq faq={page.faq} />

        <Slide id="contact" variant="left">
          <div className="py-16 sm:py-20">
            <h2 className={heading}>{page.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{page.cta.text}</p>
            <div className="mt-8">{contacts}</div>

            <h2 className={`${heading} mt-14`}>{text.related}</h2>
            <ul className="mt-5 space-y-3 text-sm sm:text-base">
              {pageLinks(locale)
                .filter((l) => l.href !== pagePath(locale, slug))
                .map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={textLink}>
                      {l.label}
                    </a>
                  </li>
                ))}
              <li>
                <a href={home} className={textLink}>
                  {text.home}: {site.name}
                </a>
              </li>
            </ul>
          </div>
        </Slide>
      </main>
      <Footer site={site} ui={ui} locale={locale} />
    </>
  );
}

import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { PRIVACY, PRIVACY_PATH, PRIVACY_UPDATED } from '@/lib/privacy';
import Footer from './Footer';
import Navbar from './Navbar';

export default async function PrivacyView({ locale }: { locale: Locale }) {
  const { site, ui } = await getContent(locale);
  const copy = PRIVACY[locale];
  const home = locale === 'en' ? '/' : `/${locale}`;
  const nav = ui.nav.map((n) => ({ ...n, href: `${home}${n.href}` }));

  return (
    <>
      <Navbar locale={locale} nav={nav} cta={ui.hero.getInTouch} install={ui.install} path={PRIVACY_PATH} />
      <main id="main">
        <div id="top" className="wrap">
          <div className="max-w-3xl pb-16 pt-28 sm:pb-20 sm:pt-36">
            <nav aria-label={copy.crumb} className="text-xs text-muted">
              <a href={home} className="text-accent underline underline-offset-4 hover:text-ink">
                {copy.home}
              </a>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span aria-current="page">{copy.label}</span>
            </nav>
            <h1 className="section-title mt-6 text-balance break-words max-sm:!text-[7.5vw]">{copy.label}</h1>
            <p className="mt-6 text-base leading-relaxed text-ink sm:text-lg">{copy.lead}</p>
            {copy.sections.map((s) => (
              <section key={s.h} className="mt-12">
                <h2 className="display-type text-2xl leading-tight text-ink sm:text-3xl">{s.h}</h2>
                {s.p && <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{s.p}</p>}
                {s.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-base">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="mt-12 text-xs text-muted">
              {copy.updated}: <time dateTime={PRIVACY_UPDATED}>{PRIVACY_UPDATED}</time>
            </p>
          </div>
        </div>
      </main>
      <Footer site={site} ui={ui} locale={locale} />
    </>
  );
}

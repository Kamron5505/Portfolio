import type { SiteInfo, SocialItem, UiText } from './content';
import { SKILLS } from './data';
import { getAnswerPages, pageUrl, PAGE_UPDATED, type PageSlug } from './answer-pages';
import { getFaq } from './faq';
import { PRICES } from './prices';
import { localeUrl, LOCALES, type Locale } from './i18n';

// ─────────────────────────────────────────────────────────────────────────────
// JSON-LD сайта. Все URL строятся от site.url (уже нормализованного в
// content.ts), поэтому canonical, hreflang и структурированные данные всегда
// указывают на один и тот же домен.
//
// Схемы связаны через @id: Person ← WebSite.publisher, ProfilePage.mainEntity,
// BreadcrumbList.itemListElement. Так Google видит один граф, а не три
// независимых объекта.
// ─────────────────────────────────────────────────────────────────────────────

// The job as search engines and AI assistants should state it: the same words as on the page.
const JOB = 'AI Agent Developer';

/** Абсолютный URL из пути в public/ или готовой внешней ссылки. */
const absolute = (site: SiteInfo, src: string) =>
  /^https?:\/\//i.test(src) ? src : `${site.url}${src.startsWith('/') ? '' : '/'}${src}`;

// Каноническая сущность Person для Google. Сайт — авторитетный «дом» этой
// сущности: sameAs связывает все профили воедино. Сама сущность не зависит от
// языка, поэтому одинакова на всех локалях.
function personSchema(site: SiteInfo, socials: SocialItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#person`,
    name: site.name,
    // Кириллическое написание — чтобы Яндекс и кириллический поиск сводили
    // запросы к той же сущности.
    alternateName: ['Камрон Фазилов', site.name],
    givenName: site.firstName,
    familyName: site.lastName,
    url: site.url,
    mainEntityOfPage: { '@id': `${site.url}/#website` },
    image: site.avatar
      ? {
          '@type': 'ImageObject',
          url: absolute(site, site.avatar),
          caption: `${site.name} — ${site.role}`,
        }
      : undefined,
    jobTitle: [JOB, 'Telegram Bot Developer', 'Web Developer'],
    worksFor: { '@type': 'Organization', '@id': 'https://www.ceo-ai.uz/#org', name: 'CEO AI', url: 'https://www.ceo-ai.uz/' },
    description: `${site.name} — ${JOB} based in ${site.location}. Builds AI agents, Telegram bots and websites for business.`,
    email: `mailto:${site.email}`,
    knowsAbout: ['AI agents', 'Business process automation', 'Telegram bots', 'Web development', ...SKILLS.flatMap((g) => g.items)],
    knowsLanguage: ['uz', 'ru', 'en'],
    nationality: { '@type': 'Country', name: 'Uzbekistan' },
    homeLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
    },
    workLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: JOB,
      occupationLocation: { '@type': 'City', name: 'Tashkent' },
      skills: SKILLS.flatMap((g) => g.items).join(', '),
    },
    // Резюме, привязанное к сущности, — поисковики индексируют PDF под именем.
    // site.cv пуст, пока файла нет в public/, поэтому битой ссылки не будет.
    subjectOf: site.cv
      ? {
          '@type': 'CreativeWork',
          name: `${site.name} — CV / Resume`,
          url: absolute(site, site.cv),
          encodingFormat: 'application/pdf',
        }
      : undefined,
    sameAs: socials.map((s) => s.url),
  };
}

function websiteSchema(site: SiteInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: `${site.name} — Portfolio`,
    description: `${site.name} — ${site.role} and ${site.subRole} based in ${site.location}.`,
    inLanguage: [...LOCALES],
    publisher: { '@id': `${site.url}/#person` },
    author: { '@id': `${site.url}/#person` },
    copyrightHolder: { '@id': `${site.url}/#person` },
    // SearchAction здесь намеренно нет: поиска по сайту не существует, а
    // разметка, ведущая на несуществующий обработчик, — невалидные данные.
  };
}

// Рекомендованная Google разметка для персональных страниц — по одной на локаль,
// каждая со своим языком, но все указывают на одну и ту же сущность Person.
function profilePageSchema(site: SiteInfo, ui: UiText, locale: Locale) {
  const url = localeUrl(locale, site.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#profilepage`,
    url,
    name: ui.meta.title,
    description: ui.meta.description,
    inLanguage: locale,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#person` },
    mainEntity: { '@id': `${site.url}/#person` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    primaryImageOfPage: site.avatar ? { '@type': 'ImageObject', url: absolute(site, site.avatar) } : undefined,
    dateCreated: site.createdAt,
    dateModified: site.updatedAt,
  };
}

// Хлебные крошки. Сайт одностраничный, поэтому цепочка короткая: на английском
// это одна «Home», на остальных языках — Home → язык. Этого достаточно, чтобы
// Google показал путь в выдаче вместо голого URL.
function breadcrumbSchema(site: SiteInfo, ui: UiText, locale: Locale) {
  const items = [{ name: 'Home', item: site.url }];
  if (locale !== 'en') {
    items.push({ name: ui.meta.title, item: localeUrl(locale, site.url) });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${localeUrl(locale, site.url)}#breadcrumb`,
    itemListElement: items.map((entry, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

// The same questions and answers that the FAQ section shows on this page.
function faqSchema(site: SiteInfo, locale: Locale) {
  const url = localeUrl(locale, site.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: locale,
    about: { '@id': `${site.url}/#person` },
    mainEntity: getFaq(locale).items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

// Person and WebSite go on every page (RootDocument).
export function buildSiteSchemas(site: SiteInfo, socials: SocialItem[]) {
  return [personSchema(site, socials), websiteSchema(site)];
}

// These describe the home page only.
export function buildHomeSchemas(site: SiteInfo, ui: UiText, locale: Locale) {
  return [profilePageSchema(site, ui, locale), breadcrumbSchema(site, ui, locale), faqSchema(site, locale)];
}

// Starting prices on the price pages, as «from» (minPrice) offers.
const PAGE_OFFERS: Partial<Record<PageSlug, (keyof typeof PRICES)[]>> = {
  'telegram-bot-price-tashkent': ['bot', 'botFull', 'agent'],
  'website-price-tashkent': ['landing', 'site'],
};

export function buildPageSchemas(site: SiteInfo, locale: Locale, slug: PageSlug) {
  const text = getAnswerPages(locale);
  const page = text.pages[slug];
  const url = pageUrl(locale, slug);
  const person = { '@id': `${site.url}/#person` };

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.service.name,
      serviceType: page.service.type,
      description: page.service.description,
      url,
      provider: person,
      areaServed: [
        { '@type': 'City', name: 'Tashkent' },
        { '@type': 'Country', name: 'Uzbekistan' },
      ],
      ...(PAGE_OFFERS[slug] && {
        offers: PAGE_OFFERS[slug].map((key) => ({
          '@type': 'Offer',
          url,
          priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(PRICES[key].slice(1)), priceCurrency: 'USD' },
        })),
      }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: text.home, item: localeUrl(locale, site.url) },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: locale,
      isPartOf: { '@id': `${site.url}/#website` },
      about: person,
      mainEntity: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: PAGE_UPDATED,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: locale,
      about: person,
      mainEntity: page.faq.items.map((i) => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a },
      })),
    },
  ];
}

import type { MetadataRoute } from 'next';
import { PAGE_SLUGS, PAGE_UPDATED, pageUrl } from '@/lib/answer-pages';
import { getContent } from '@/lib/content';
import { LOCALES } from '@/lib/i18n';
import { PRIVACY_UPDATED, privacyUrl } from '@/lib/privacy';

// Публичных страниц у сайта ровно три — по одной на язык. Всё остальное
// (/admin, /api, /offline) в карту не попадает намеренно: это либо закрытые,
// либо служебные маршруты.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site } = await getContent('en');

  // Дата берётся из профиля, а не Date.now(): «дата изменения», которая
  // обновляется на каждый обход, обесценивает поле для краулера.
  const lastModified = new Date(site.updatedAt || Date.now());

  // hreflang-альтернативы для всех языковых версий главной. x-default ведёт
  // на английский корень — тот же набор, что и в метаданных страниц.
  // Адреса без хвостового слэша — та же форма, что в canonical и hreflang на
  // самих страницах (см. i18n.localeUrl). Разнобой создал бы для робота два
  // варианта одного URL.
  const languages = {
    en: site.url,
    uz: `${site.url}/uz`,
    ru: `${site.url}/ru`,
    'x-default': site.url,
  };

  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: `${site.url}/uz`, lastModified, changeFrequency: 'monthly', priority: 0.9, alternates: { languages } },
    { url: `${site.url}/ru`, lastModified, changeFrequency: 'monthly', priority: 0.9, alternates: { languages } },
  ];

  for (const slug of PAGE_SLUGS) {
    const alternates = {
      languages: {
        en: pageUrl('en', slug),
        uz: pageUrl('uz', slug),
        ru: pageUrl('ru', slug),
        'x-default': pageUrl('en', slug),
      },
    };
    for (const locale of LOCALES) {
      pages.push({
        url: pageUrl(locale, slug),
        lastModified: new Date(PAGE_UPDATED),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates,
      });
    }
  }

  pages.push(
    ...LOCALES.map((l) => ({
      url: privacyUrl(l),
      lastModified: new Date(PRIVACY_UPDATED),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
      alternates: { languages: { en: privacyUrl('en'), uz: privacyUrl('uz'), ru: privacyUrl('ru'), 'x-default': privacyUrl('en') } },
    })),
  );

  // PDF резюме — индексируемый контент: Google показывает PDF по имени.
  // site.cv уже проверен в content.ts: если файла нет, поле пустое и записи
  // в карте не будет, чтобы не отправлять робота на 404.
  if (site.cv) {
    pages.push({
      url: site.cv.startsWith('http') ? site.cv : `${site.url}${site.cv}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.6,
    });
  }

  return pages;
}

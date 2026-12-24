import type { Metadata, ResolvingMetadata } from 'next';
import { getAnswerPages, pageUrl, type PageSlug } from './answer-pages';
import { SITE } from './data';
import { getDict, type Locale } from './i18n';
import { PRIVACY, privacyUrl } from './privacy';

// Metadata of an answer page. Next merges metadata shallowly, so everything the
// home page layout sets per URL (canonical, hreflang, OG, Twitter) is set again.
export async function buildPageMetadata(locale: Locale, slug: PageSlug, parent: ResolvingMetadata): Promise<Metadata> {
  const { title, description } = getAnswerPages(locale).pages[slug];
  const url = pageUrl(locale, slug);
  // The share image of the parent segment: its address carries a build hash.
  const images = (await parent).openGraph?.images ?? [];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: pageUrl('en', slug),
        uz: pageUrl('uz', slug),
        ru: pageUrl('ru', slug),
        'x-default': pageUrl('en', slug),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title,
      description,
      locale: getDict(locale).meta.ogLocale,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    other: { 'twitter:url': url },
  };
}

export async function buildPrivacyMetadata(locale: Locale, parent: ResolvingMetadata): Promise<Metadata> {
  const { title, description } = PRIVACY[locale];
  const url = privacyUrl(locale);
  // The share image of the parent segment: its address carries a build hash.
  const images = (await parent).openGraph?.images ?? [];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: privacyUrl('en'),
        uz: privacyUrl('uz'),
        ru: privacyUrl('ru'),
        'x-default': privacyUrl('en'),
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title,
      description,
      locale: getDict(locale).meta.ogLocale,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    other: { 'twitter:url': url },
  };
}

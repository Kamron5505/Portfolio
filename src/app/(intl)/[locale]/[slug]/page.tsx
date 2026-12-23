import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import AnswerPageView from '@/components/AnswerPageView';
import { isPageSlug, PAGE_SLUGS } from '@/lib/answer-pages';
import { isLocale } from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/page-metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGE_SLUGS.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isPageSlug(slug)) notFound();
  return buildPageMetadata(locale, slug, parent);
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isPageSlug(slug)) notFound();
  return <AnswerPageView locale={locale} slug={slug} />;
}

import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import PrivacyView from '@/components/PrivacyView';
import { isLocale } from '@/lib/i18n';
import { buildPrivacyMetadata } from '@/lib/page-metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildPrivacyMetadata(locale, parent);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PrivacyView locale={locale} />;
}

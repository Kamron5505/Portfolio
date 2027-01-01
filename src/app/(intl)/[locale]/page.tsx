import { notFound } from 'next/navigation';
import HomeSections from '@/components/HomeSections';
import { isLocale } from '@/lib/i18n';

// Раз в час: подхватываем ссылки вышедших роликов (см. lib/reels.ts).
export const revalidate = 3600;

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomeSections locale={locale} />;
}

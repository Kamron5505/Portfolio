import HomeSections from '@/components/HomeSections';

// Раз в час: подхватываем ссылки вышедших роликов (см. lib/reels.ts).
export const revalidate = 3600;

export default function HomePage() {
  return <HomeSections locale="en" />;
}
